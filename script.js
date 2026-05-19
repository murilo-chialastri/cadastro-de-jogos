// ─── GLOBAL STATE ───────────────────────────────────────────
var games = [
  "The Legend of Zelda: Breath of the Wild",
  "Red Dead Redemption 2",
  "Hollow Knight"
];

var VALID_USER = "aluno";
var VALID_PASS = "fiap2025";

// ─── UTILITY FUNCTIONS ───────────────────────────────────────

function showElement(id) {
  document.getElementById(id).classList.remove("hidden");
}

function hideElement(id) {
  document.getElementById(id).classList.add("hidden");
}

function showError(elementId, message) {
  var el = document.getElementById(elementId);
  el.textContent = message;
  el.classList.remove("hidden");
  // Re-trigger animation by cloning
  el.style.animation = "none";
  el.offsetHeight; // reflow
  el.style.animation = "";
}

function hideError(elementId) {
  document.getElementById(elementId).classList.add("hidden");
}

// ─── LOGIN FUNCTIONS ─────────────────────────────────────────

function handleLogin() {
  var username = document.getElementById("username").value.trim();
  var password = document.getElementById("password").value.trim();

  if (username === "" || password === "") {
    showError("login-error", "⚠ All fields are required. Please fill in your credentials.");
    return;
  }

  if (username === VALID_USER && password === VALID_PASS) {
    hideError("login-error");
    hideElement("login-screen");
    showElement("list-screen");
    renderList();
  } else {
    showError("login-error", "✖ Invalid username or password. Try again.");
    document.getElementById("password").value = "";
  }
}

function handleLogout() {
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
  hideError("login-error");
  hideElement("list-screen");
  showElement("login-screen");
}

// ─── RENDER FUNCTION ─────────────────────────────────────────

function renderList() {
  var list = document.getElementById("game-list");
  var badge = document.getElementById("count-badge");

  badge.textContent = games.length;
  list.innerHTML = "";

  if (games.length === 0) {
    list.innerHTML =
      '<li class="empty-state">' +
        '<span class="empty-icon">👾</span>' +
        "<p>No games yet. Add your first favorite!</p>" +
      "</li>";
    return;
  }

  for (var i = 0; i < games.length; i++) {
    list.appendChild(createGameItem(i));
  }
}

function createGameItem(index) {
  var li = document.createElement("li");
  li.className = "game-item";

  var rank = document.createElement("span");
  rank.className = "item-rank";
  rank.textContent = "#" + (index + 1);

  var name = document.createElement("span");
  name.className = "item-name";
  name.textContent = games[index];

  var actions = document.createElement("div");
  actions.className = "item-actions";

  var editBtn = document.createElement("button");
  editBtn.className = "btn-edit";
  editBtn.textContent = "✎ Edit";
  editBtn.onclick = makeEditHandler(index);

  var deleteBtn = document.createElement("button");
  deleteBtn.className = "btn-delete";
  deleteBtn.textContent = "✖ Delete";
  deleteBtn.onclick = makeDeleteHandler(index);

  actions.appendChild(editBtn);
  actions.appendChild(deleteBtn);

  li.appendChild(rank);
  li.appendChild(name);
  li.appendChild(actions);

  return li;
}

// Using maker functions to capture index correctly in loops
function makeEditHandler(index) {
  return function() {
    handleEdit(index);
  };
}

function makeDeleteHandler(index) {
  return function() {
    handleDelete(index);
  };
}

// ─── CRUD FUNCTIONS ──────────────────────────────────────────

function getNewGameInput() {
  return document.getElementById("new-game").value.trim();
}

function clearNewGameInput() {
  document.getElementById("new-game").value = "";
}

function handleAddToEnd() {
  var value = getNewGameInput();

  if (value === "") {
    showError("add-error", "⚠ Game title cannot be empty.");
    document.getElementById("new-game").focus();
    return;
  }

  hideError("add-error");
  games.push(value);
  clearNewGameInput();
  renderList();
}

function handleAddToStart() {
  var value = getNewGameInput();

  if (value === "") {
    showError("add-error", "⚠ Game title cannot be empty.");
    document.getElementById("new-game").focus();
    return;
  }

  hideError("add-error");
  games.unshift(value);
  clearNewGameInput();
  renderList();
}

function handleEdit(index) {
  var current = games[index];
  var newValue = prompt("Edit game title:", current);

  // Cancelled or empty → keep original
  if (newValue === null || newValue.trim() === "") {
    return;
  }

  games[index] = newValue.trim();
  renderList();
}

function handleDelete(index) {
  games.splice(index, 1);
  renderList();
}

// ─── KEYBOARD SUPPORT ────────────────────────────────────────

function setupKeyboardListeners() {
  document.getElementById("password").addEventListener("keydown", function(e) {
    if (e.key === "Enter") handleLogin();
  });

  document.getElementById("username").addEventListener("keydown", function(e) {
    if (e.key === "Enter") document.getElementById("password").focus();
  });

  document.getElementById("new-game").addEventListener("keydown", function(e) {
    if (e.key === "Enter") handleAddToEnd();
  });
}

// ─── INIT ────────────────────────────────────────────────────

setupKeyboardListeners();
