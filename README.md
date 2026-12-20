# Coffee Rating App

Coffee Rating is a simple web application that allows users to vote for their favourite coffee. It displays six coffee options with icons, descriptions, and live vote counts, helping users see which coffee is the most popular.

![Coffee Rating Screenshot](screenshot.png)

## Built With

- Python
- Flask
- SQLite
- HTML
- CSS
- JavaScript (Fetch API)

## Features

- Displays six different coffee options.
- Allows users to vote for their favourite coffee.
- Updates vote counts using the Flask API.
- Automatically sorts coffees based on vote counts.
- Highlights the leading coffee.
- Stores votes permanently using SQLite.
- Handles invalid coffee IDs with a 404 response.
- Supports concurrent voting using atomic SQL updates.

## Run Locally

**Requirements:** Python 3.10 or newer.

Open a terminal in the main project folder.

### Windows (PowerShell)

```powershell
cd starter
python -m venv .venv
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python app.py
```

### macOS / Linux

```bash
cd starter
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python app.py
```

Open the application in your browser:

http://127.0.0.1:5000

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/items` | Retrieves all coffee items with vote counts. |
| POST | `/items/<id>/vote` | Adds one vote to a coffee item. Returns 404 if the item does not exist. |

## Testing

The application was tested using the provided `check_votes.py` script.

**Main functional tests:**
- GET `/items` returns a list of coffee items.
- POST vote updates the saved vote count.
- 100 simultaneous votes are handled successfully.
- Invalid coffee IDs return HTTP 404.

**Result: 7 passed, 0 failed.**

**Database persistence test:**
- Verified that votes remain saved after restarting the Flask server.

**Result: 2 passed, 0 failed.**

## Project Structure

```text
virtualworks-full-stack-development-task-3/
│
├── starter/
│   ├── app.py
│   ├── schema.sql
│   ├── requirements.txt
│   ├── .gitignore
│   └── static/
│       ├── index.html
│       ├── app.js
│       ├── style.css
│       └── icons/
│
├── coffees.json
├── check_votes.py
├── atomic_updates.md
├── lost_update.png
├── README.md
└── screenshot.png
```

## What I Learned

- Building REST API endpoints using Flask.
- Connecting a Python application to an SQLite database.
- Implementing atomic SQL updates to prevent lost votes.
- Using JavaScript Fetch API to communicate with the backend.
- Handling HTTP status codes and API responses.
- Testing concurrent requests and database persistence.
- Organizing and documenting a full-stack web application.

## Credits

Coffee icons and starter project files were provided as part of the VirtualWorks Full Stack Development Internship task.