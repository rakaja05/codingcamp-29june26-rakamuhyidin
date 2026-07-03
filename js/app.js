/* ==============================================
   Life Dashboard — app.js
   Vanilla JavaScript, No Frameworks
   ============================================== */

// -----------------------------------------------
// 1. CLOCK & GREETING
// -----------------------------------------------

const clockEl = document.getElementById('clock');
const dateEl = document.getElementById('dateDisplay');
const greetingEl = document.getElementById('greeting');

/**
 * Returns greeting string based on current hour.
 */
function getGreeting(hour) {
  if (hour >= 5 && hour < 12) return 'Good Morning';
  if (hour >= 12 && hour < 17) return 'Good Afternoon';
  if (hour >= 17 && hour < 21) return 'Good Evening';
  return 'Good Night';
}

/**
 * Updates clock, date, and greeting every second.
 */
function updateClock() {
  const now = new Date();

  // Clock — HH:MM:SS
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  clockEl.textContent = `${hh}:${mm}:${ss}`;

  // Date — e.g. "Friday, July 3, 2026"
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  dateEl.textContent = now.toLocaleDateString('en-US', options);

  // Greeting with optional custom name
  const name = localStorage.getItem('userName') || '';
  const base = getGreeting(now.getHours());
  greetingEl.textContent = name ? `${base}, ${name}!` : `${base}!`;
}

setInterval(updateClock, 1000);
updateClock(); // run immediately


// -----------------------------------------------
// 2. CUSTOM NAME (Challenge)
// -----------------------------------------------

const displayNameEl = document.getElementById('displayName');
const editNameBtn = document.getElementById('editNameBtn');
const nameForm = document.getElementById('nameForm');
const nameInput = document.getElementById('nameInput');
const saveNameBtn = document.getElementById('saveNameBtn');
const cancelNameBtn = document.getElementById('cancelNameBtn');

/**
 * Renders the saved name below the greeting.
 */
function renderName() {
  const name = localStorage.getItem('userName') || '';
  if (name) {
    displayNameEl.textContent = `Halo, ${name} 👋`;
  } else {
    displayNameEl.textContent = 'Tambah nama kamu ✏️';
  }
}

editNameBtn.addEventListener('click', () => {
  nameForm.classList.remove('hidden');
  nameInput.value = localStorage.getItem('userName') || '';
  nameInput.focus();
});

saveNameBtn.addEventListener('click', () => {
  const name = nameInput.value.trim();
  if (name) {
    localStorage.setItem('userName', name);
  } else {
    localStorage.removeItem('userName');
  }
  nameForm.classList.add('hidden');
  renderName();
  updateClock(); // refresh greeting instantly
});

cancelNameBtn.addEventListener('click', () => {
  nameForm.classList.add('hidden');
});

// Save name on Enter key
nameInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') saveNameBtn.click();
  if (e.key === 'Escape') cancelNameBtn.click();
});

renderName();


// -----------------------------------------------
// 3. LIGHT / DARK MODE (Challenge)
// -----------------------------------------------

const themeBtn = document.getElementById('themeBtn');
const htmlEl = document.documentElement;

/**
 * Applies theme and updates button label.
 */
function applyTheme(theme) {
  htmlEl.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  themeBtn.textContent = theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
}

themeBtn.addEventListener('click', () => {
  const current = htmlEl.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'light';
applyTheme(savedTheme);


// -----------------------------------------------
// 4. FOCUS TIMER
// -----------------------------------------------

const timerDisplay = document.getElementById('timerDisplay');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');

const TIMER_DURATION = 25 * 60; // 25 minutes in seconds
let timerSeconds = TIMER_DURATION;
let timerInterval = null;
let timerRunning = false;

/**
 * Formats seconds into MM:SS string.
 */
function formatTime(secs) {
  const m = String(Math.floor(secs / 60)).padStart(2, '0');
  const s = String(secs % 60).padStart(2, '0');
  return `${m}:${s}`;
}

/**
 * Updates the timer display element.
 */
function renderTimer() {
  timerDisplay.textContent = formatTime(timerSeconds);
}

startBtn.addEventListener('click', () => {
  if (timerRunning) return;
  timerRunning = true;

  timerInterval = setInterval(() => {
    if (timerSeconds <= 0) {
      clearInterval(timerInterval);
      timerRunning = false;
      timerDisplay.textContent = '00:00';
      alert('⏰ Focus session selesai! Saatnya istirahat.');
      return;
    }
    timerSeconds--;
    renderTimer();
  }, 1000);
});

stopBtn.addEventListener('click', () => {
  clearInterval(timerInterval);
  timerRunning = false;
});

resetBtn.addEventListener('click', () => {
  clearInterval(timerInterval);
  timerRunning = false;
  timerSeconds = TIMER_DURATION;
  renderTimer();
});

renderTimer();


// -----------------------------------------------
// 5. TO-DO LIST
// -----------------------------------------------

const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskListEl = document.getElementById('taskList');
const duplicateMsg = document.getElementById('duplicateMsg');

/**
 * Loads tasks array from LocalStorage.
 * @returns {Array<{id: string, text: string, done: boolean}>}
 */
function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem('tasks')) || [];
  } catch {
    return [];
  }
}

/**
 * Saves tasks array to LocalStorage.
 * @param {Array} tasks
 */
function saveTasks(tasks) {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

/**
 * Generates a simple unique ID.
 */
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

/**
 * Renders the full task list to the DOM.
 */
function renderTasks() {
  const tasks = loadTasks();
  taskListEl.innerHTML = '';

  tasks.forEach((task) => {
    const li = document.createElement('li');
    li.className = 'task-item';
    li.dataset.id = task.id;

    // Checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;
    checkbox.setAttribute('aria-label', `Mark "${task.text}" as done`);
    checkbox.addEventListener('change', () => toggleTask(task.id));

    // Task text span
    const textSpan = document.createElement('span');
    textSpan.className = 'task-text' + (task.done ? ' done' : '');
    textSpan.textContent = task.text;

    // Actions container
    const actions = document.createElement('div');
    actions.className = 'task-actions';

    // Edit button
    const editBtn = document.createElement('button');
    editBtn.className = 'btn btn-secondary';
    editBtn.style.padding = '0.3rem 0.6rem';
    editBtn.style.fontSize = '0.78rem';
    editBtn.textContent = '✏️';
    editBtn.setAttribute('aria-label', `Edit task "${task.text}"`);
    editBtn.addEventListener('click', () => startEditTask(task.id, li, textSpan));

    // Delete button
    const delBtn = document.createElement('button');
    delBtn.className = 'btn btn-danger';
    delBtn.textContent = 'Delete';
    delBtn.setAttribute('aria-label', `Delete task "${task.text}"`);
    delBtn.addEventListener('click', () => deleteTask(task.id));

    actions.appendChild(editBtn);
    actions.appendChild(delBtn);

    li.appendChild(checkbox);
    li.appendChild(textSpan);
    li.appendChild(actions);
    taskListEl.appendChild(li);
  });
}

/**
 * Adds a new task. Challenge: prevents duplicate (case-insensitive).
 */
function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  const tasks = loadTasks();

  // --- CHALLENGE: Prevent duplicate tasks ---
  const isDuplicate = tasks.some(
    (t) => t.text.toLowerCase() === text.toLowerCase()
  );

  if (isDuplicate) {
    duplicateMsg.classList.remove('hidden');
    taskInput.focus();
    taskInput.select();
    // Hide warning after 2.5 seconds
    setTimeout(() => duplicateMsg.classList.add('hidden'), 2500);
    return;
  }

  duplicateMsg.classList.add('hidden');

  const newTask = { id: generateId(), text, done: false };
  tasks.push(newTask);
  saveTasks(tasks);
  taskInput.value = '';
  renderTasks();
}

/**
 * Toggles done state for a task.
 * @param {string} id
 */
function toggleTask(id) {
  const tasks = loadTasks();
  const idx = tasks.findIndex((t) => t.id === id);
  if (idx !== -1) {
    tasks[idx].done = !tasks[idx].done;
    saveTasks(tasks);
    renderTasks();
  }
}

/**
 * Starts inline editing for a task.
 * @param {string} id
 * @param {HTMLElement} li
 * @param {HTMLElement} textSpan
 */
function startEditTask(id, li, textSpan) {
  const tasks = loadTasks();
  const task = tasks.find((t) => t.id === id);
  if (!task) return;

  // Replace text span with input
  const editInput = document.createElement('input');
  editInput.type = 'text';
  editInput.className = 'task-edit-input';
  editInput.value = task.text;
  editInput.maxLength = 100;

  li.replaceChild(editInput, textSpan);
  editInput.focus();
  editInput.select();

  // Save edit buttons
  const saveEdit = document.createElement('button');
  saveEdit.className = 'btn btn-primary';
  saveEdit.style.padding = '0.3rem 0.6rem';
  saveEdit.style.fontSize = '0.78rem';
  saveEdit.textContent = '💾';
  saveEdit.setAttribute('aria-label', 'Save edit');

  const actionsDiv = li.querySelector('.task-actions');
  actionsDiv.prepend(saveEdit);

  const commitEdit = () => {
    const newText = editInput.value.trim();
    if (!newText) {
      editInput.focus();
      return;
    }

    // Prevent duplicate on edit (excluding itself)
    const otherTasks = tasks.filter((t) => t.id !== id);
    const isDuplicate = otherTasks.some(
      (t) => t.text.toLowerCase() === newText.toLowerCase()
    );

    if (isDuplicate) {
      editInput.style.borderColor = '#e74c3c';
      editInput.title = 'Tugas ini sudah ada!';
      editInput.focus();
      return;
    }

    const allTasks = loadTasks();
    const i = allTasks.findIndex((t) => t.id === id);
    if (i !== -1) {
      allTasks[i].text = newText;
      saveTasks(allTasks);
    }
    renderTasks();
  };

  saveEdit.addEventListener('click', commitEdit);
  editInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') commitEdit();
    if (e.key === 'Escape') renderTasks(); // cancel
  });
}

/**
 * Deletes a task by id.
 * @param {string} id
 */
function deleteTask(id) {
  const tasks = loadTasks().filter((t) => t.id !== id);
  saveTasks(tasks);
  renderTasks();
}

// Event listeners for adding tasks
addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

renderTasks();


// -----------------------------------------------
// 6. QUICK LINKS
// -----------------------------------------------

const linkNameInput = document.getElementById('linkName');
const linkUrlInput = document.getElementById('linkUrl');
const addLinkBtn = document.getElementById('addLinkBtn');
const linkListEl = document.getElementById('linkList');

/**
 * Loads links array from LocalStorage.
 * @returns {Array<{id: string, name: string, url: string}>}
 */
function loadLinks() {
  try {
    return JSON.parse(localStorage.getItem('quickLinks')) || [];
  } catch {
    return [];
  }
}

/**
 * Saves links array to LocalStorage.
 * @param {Array} links
 */
function saveLinks(links) {
  localStorage.setItem('quickLinks', JSON.stringify(links));
}

/**
 * Renders quick links to the DOM.
 */
function renderLinks() {
  const links = loadLinks();
  linkListEl.innerHTML = '';

  links.forEach((link) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'link-item';

    const a = document.createElement('a');
    a.href = link.url;
    a.textContent = link.name;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';

    const delBtn = document.createElement('button');
    delBtn.className = 'link-delete';
    delBtn.textContent = '✕';
    delBtn.setAttribute('aria-label', `Remove link ${link.name}`);
    delBtn.addEventListener('click', () => deleteLink(link.id));

    wrapper.appendChild(a);
    wrapper.appendChild(delBtn);
    linkListEl.appendChild(wrapper);
  });
}

/**
 * Adds a new quick link.
 */
function addLink() {
  const name = linkNameInput.value.trim();
  let url = linkUrlInput.value.trim();

  if (!name || !url) return;

  // Prepend https:// if missing
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    url = 'https://' + url;
  }

  const links = loadLinks();
  links.push({ id: generateId(), name, url });
  saveLinks(links);

  linkNameInput.value = '';
  linkUrlInput.value = '';
  renderLinks();
}

/**
 * Deletes a quick link by id.
 * @param {string} id
 */
function deleteLink(id) {
  const links = loadLinks().filter((l) => l.id !== id);
  saveLinks(links);
  renderLinks();
}

addLinkBtn.addEventListener('click', addLink);
linkUrlInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addLink();
});

renderLinks();
