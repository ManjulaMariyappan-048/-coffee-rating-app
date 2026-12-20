
import os
import json
import sqlite3
from contextlib import closing
from pathlib import Path

from flask import Flask, jsonify

HERE = Path(__file__).parent
DB_PATH = HERE / "coffee.db"
COFFEES_PATH = HERE.parent / "coffees.json"

app = Flask(__name__)


def get_db():
    conn = sqlite3.connect(DB_PATH, timeout=10)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    with closing(get_db()) as conn, conn:
        conn.executescript(
            (HERE / "schema.sql").read_text(encoding="utf-8")
        )


def get_coffee_details():
    with open(COFFEES_PATH, encoding="utf-8") as file:
        coffees = json.load(file)

    return {coffee["name"]: coffee for coffee in coffees}


def format_item(row):
    item = dict(row)
    details = get_coffee_details().get(item["name"], {})

    item["description"] = details.get("description", "")
    item["icon"] = details.get("icon", "")

    return item


@app.get("/")
def home():
    return app.send_static_file("index.html")


@app.get("/items")
def list_items():
    with closing(get_db()) as conn:
        rows = conn.execute(
            """
            SELECT id, name, votes
            FROM items
            ORDER BY votes DESC, name ASC
            """
        ).fetchall()

        items = [format_item(row) for row in rows]

    return jsonify(items), 200


@app.post("/items/<int:item_id>/vote")
def vote(item_id):
    with closing(get_db()) as conn, conn:
        cursor = conn.execute(
            """
            UPDATE items
            SET votes = votes + 1
            WHERE id = ?
            """,
            (item_id,)
        )

        if cursor.rowcount == 0:
            return jsonify({"error": "Coffee item not found"}), 404

        row = conn.execute(
            """
            SELECT id, name, votes
            FROM items
            WHERE id = ?
            """,
            (item_id,)
        ).fetchone()

        item = format_item(row)

    return jsonify(item), 200


init_db()

if __name__ == "__main__":
    app.run(debug=True, port=int(os.environ.get("PORT", "5000")))

