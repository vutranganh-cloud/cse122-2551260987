const STORAGE_KEY = 'cse122_ex16_todos';

const DEFAULT_TASKS = [
  { id: 'task-1', title: 'Đọc chương HTML5 cơ bản', done: true },
  { id: 'task-2', title: 'Làm bài tập CSS Grid', done: false },
  { id: 'task-3', title: 'Quay video OBS nộp bài', done: false },
];

const form = document.getElementById('todo-form');
const taskInput = document.getElementById('task-input');
const errorMsg = document.getElementById('error-msg');
const taskList = document.getElementById('task-list');
const taskCounter = document.getElementById('task-counter');

let fallbackIdCounter = 1;

function generateTaskId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  fallbackIdCounter += 1;
  return `task-${Date.now()}-${fallbackIdCounter}`;
}

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_TASKS.map((item) => ({ ...item }));
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_TASKS.map((item) => ({ ...item }));
  } catch {
    return DEFAULT_TASKS.map((item) => ({ ...item }));
  }
}

function saveTasks(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }
}

let tasks = loadTasks();

function updateCounter() {
  const remaining = tasks.filter((item) => !item.done).length;
  taskCounter.textContent = `Còn ${remaining} việc chưa hoàn thành`;
}

function toggleTask(taskId) {
  tasks = tasks.map((item) =>
    item.id === taskId ? { ...item, done: !item.done } : item
  );
  saveTasks(tasks);
  renderTasks();
}

function deleteTask(taskId) {
  tasks = tasks.filter((item) => item.id !== taskId);
  saveTasks(tasks);
  renderTasks();
}

function createTaskItem(task) {
  const li = document.createElement('li');
  li.className = task.done ? 'task-item done' : 'task-item';

  const toggleGroup = document.createElement('div');
  toggleGroup.className = 'task-toggle';
  toggleGroup.addEventListener('click', () => {
    toggleTask(task.id);
  });

  const checkbox = document.createElement('button');
  checkbox.type = 'button';
  checkbox.className = 'o-kiem';
  checkbox.setAttribute('aria-pressed', String(task.done));
  checkbox.setAttribute(
    'aria-label',
    task.done ? `Bỏ đánh dấu hoàn thành: ${task.title}` : `Đánh dấu hoàn thành: ${task.title}`
  );
  checkbox.addEventListener('click', (event) => {
    event.stopPropagation();
    toggleTask(task.id);
  });

  const titleSpan = document.createElement('span');
  titleSpan.className = 'ten-viec';
  titleSpan.textContent = task.title;

  toggleGroup.append(checkbox, titleSpan);

  const deleteBtn = document.createElement('button');
  deleteBtn.type = 'button';
  deleteBtn.className = 'nut-xoa';
  deleteBtn.textContent = 'Xoá';
  deleteBtn.setAttribute('aria-label', `Xoá công việc: ${task.title}`);
  deleteBtn.addEventListener('click', () => {
    deleteTask(task.id);
  });

  li.append(toggleGroup, deleteBtn);
  return li;
}

function renderTasks() {
  const fragment = document.createDocumentFragment();
  tasks.forEach((task) => {
    fragment.appendChild(createTaskItem(task));
  });
  taskList.replaceChildren(fragment);
  updateCounter();
}

taskInput.addEventListener('input', () => {
  errorMsg.textContent = '';
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = taskInput.value.trim();

  if (!title) {
    errorMsg.textContent = 'Vui lòng nhập tên công việc trước khi thêm.';
    taskInput.focus();
    return;
  }

  tasks.push({
    id: generateTaskId(),
    title,
    done: false,
  });

  taskInput.value = '';
  errorMsg.textContent = '';
  saveTasks(tasks);
  renderTasks();
  taskInput.focus();
});

renderTasks();
