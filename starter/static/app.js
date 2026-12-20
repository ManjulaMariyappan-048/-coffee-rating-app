async function api(method, url, body) {
  const options = { method, headers: {} };

  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }

  try {
    const res = await fetch(url, options);
    const data = await res.json().catch(() => null);

    return { ok: res.ok, status: res.status, data };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      data: { error: "Cannot reach the server. Is it running?" }
    };
  }
}

function errorText(data) {
  if (data && typeof data.error === "string") {
    return data.error;
  }

  return "Something went wrong. Please try again.";
}

const list = document.getElementById("items");
const message = document.getElementById("message");

let items = [];

function render() {
  const sorted = [...items].sort(
    (a, b) => b.votes - a.votes || a.name.localeCompare(b.name)
  );

  list.replaceChildren();

  for (const [index, item] of sorted.entries()) {
    const li = document.createElement("li");

    if (index === 0 && item.votes > 0) {
      li.classList.add("leader");
    }

    const icon = document.createElement("img");
    icon.src = item.icon;
    icon.alt = item.name;
    icon.width = 48;
    icon.height = 48;

    const details = document.createElement("div");
    details.className = "details";

    const name = document.createElement("span");
    name.className = "name";
    name.textContent = item.name;

    const description = document.createElement("small");
    description.textContent = item.description;

    details.append(name, description);

    const votes = document.createElement("span");
    votes.className = "votes";
    votes.textContent = `${item.votes} votes`;

    const button = document.createElement("button");
    button.textContent = "Vote";
    button.addEventListener("click", () => vote(item.id));

    li.append(icon, details, votes, button);
    list.appendChild(li);
  }
}

async function loadItems() {
  message.textContent = "";

  const result = await api("GET", "/items");

  if (result.ok) {
    items = result.data;
    render();
  } else {
    message.textContent = errorText(result.data);
  }
}

async function vote(id) {
  const result = await api("POST", `/items/${id}/vote`);

  if (result.ok) {
    items = items.map(item =>
      item.id === id ? result.data : item
    );

    render();
  } else {
    message.textContent = errorText(result.data);
  }
}

loadItems();

