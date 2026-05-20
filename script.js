// ── Global State ──────────────────────────────────────────────────────────────

const VALID_USER = 'aluno';
const VALID_PASS = 'fiap2025';

let games = ['The Legend of Zelda: Breath of the Wild', 'Red Dead Redemption 2', 'Hollow Knight'];

// ── DOM References ─────────────────────────────────────────────────────────────

const loginScreen  = document.getElementById('login-screen');
const listScreen   = document.getElementById('list-screen');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const loginBtn     = document.getElementById('login-btn');
const loginError   = document.getElementById('login-error');
const logoutBtn    = document.getElementById('logout-btn');
const gameInput    = document.getElementById('game-input');
const addStartBtn  = document.getElementById('add-start-btn');
const addEndBtn    = document.getElementById('add-end-btn');
const addError     = document.getElementById('add-error');
const gameList     = document.getElementById('game-list');
const countBadge   = document.getElementById('count-badge');

// ── Utility Functions ──────────────────────────────────────────────────────────

const showError = (element, message) => {
  element.textContent = message;
  element.classList.remove('hidden');
};

const hideError = (element) => {
  element.textContent = '';
  element.classList.add('hidden');
};

// ── Auth Functions ─────────────────────────────────────────────────────────────

const handleLogin = () => {
  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();

  if (!username || !password) {
    showError(loginError, 'Please fill in both fields.');
    return;
  }

  if (username === VALID_USER && password === VALID_PASS) {
    hideError(loginError);
    loginScreen.classList.add('hidden');
    listScreen.classList.remove('hidden');
    renderList();
  } else {
    showError(loginError, 'Invalid username or password.');
    passwordInput.value = '';
  }
};

const handleLogout = () => {
  listScreen.classList.add('hidden');
  loginScreen.classList.remove('hidden');
  usernameInput.value = '';
  passwordInput.value = '';
  hideError(loginError);
};

// ── List Render Function ───────────────────────────────────────────────────────

const renderList = () => {
  gameList.innerHTML = '';
  countBadge.textContent = games.length;

  if (games.length === 0) {
    gameList.innerHTML = `<p class="empty-state">No games yet. Add one above!</p>`;
    return;
  }

  games.forEach((game, index) => {
    const li = document.createElement('li');
    li.className = 'game-item';
    li.innerHTML = `
      <span class="item-index">${index + 1}</span>
      <span class="item-name">${escapeHtml(game)}</span>
      <div class="item-actions">
        <button class="btn-edit"   data-index="${index}">Edit</button>
        <button class="btn-delete" data-index="${index}">Delete</button>
      </div>
    `;
    gameList.appendChild(li);
  });
};

// Prevent XSS when inserting user text into innerHTML
const escapeHtml = (str) => {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(str));
  return div.innerHTML;
};

// ── CRUD Functions ─────────────────────────────────────────────────────────────

const addGame = (position) => {
  const value = gameInput.value.trim();

  if (!value) {
    showError(addError, 'Game name cannot be empty.');
    gameInput.focus();
    return;
  }

  hideError(addError);

  if (position === 'start') {
    games.unshift(value);
  } else {
    games.push(value);
  }

  gameInput.value = '';
  gameInput.focus();
  renderList();
};

const editGame = (index) => {
  const current = games[index];
  const newValue = prompt(`Edit game at position ${index + 1}:`, current);

  if (newValue === null || newValue.trim() === '') {
    return; // cancelled or empty → keep original
  }

  games[index] = newValue.trim();
  renderList();
};

const deleteGame = (index) => {
  games.splice(index, 1);
  renderList();
};

// ── Event Delegation for List Buttons ─────────────────────────────────────────

const handleListClick = (event) => {
  const editBtn   = event.target.closest('.btn-edit');
  const deleteBtn = event.target.closest('.btn-delete');

  if (editBtn) {
    const index = parseInt(editBtn.dataset.index, 10);
    editGame(index);
  }

  if (deleteBtn) {
    const index = parseInt(deleteBtn.dataset.index, 10);
    deleteGame(index);
  }
};

// ── Event Listeners ────────────────────────────────────────────────────────────

const initEventListeners = () => {
  loginBtn.addEventListener('click', handleLogin);

  usernameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') passwordInput.focus();
  });

  passwordInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleLogin();
  });

  logoutBtn.addEventListener('click', handleLogout);

  addStartBtn.addEventListener('click', () => addGame('start'));
  addEndBtn.addEventListener('click',   () => addGame('end'));

  gameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addGame('end');
  });

  gameInput.addEventListener('input', () => {
    if (gameInput.value.trim()) hideError(addError);
  });

  gameList.addEventListener('click', handleListClick);
};

// ── Init ───────────────────────────────────────────────────────────────────────

initEventListeners();
