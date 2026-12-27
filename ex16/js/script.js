const STORAGE_KEY = 'cse122_ex16_todos';

const DEFAULT_TASKS = [
    { id: 1, title: 'Đọc chương HTML5 cơ bản', done: true },
    { id: 2, title: 'Làm bài tập CSS Grid', done: false },
    { id: 3, title: 'Quay video OBS nộp bài', done: false }
];

const formEl = document.querySelector('#todo-form');
const inputEl = document.querySelector('#task-input');
const errorEl = document.querySelector('#form-error');
const listEl = document.querySelector('#todo-list');
const counterEl = document.querySelector('#task-counter');

let tasks = loadTasks();

function loadTasks() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return DEFAULT_TASKS.map((t) => ({ ...t }));
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
    } catch {
        // Bỏ qua nếu trình duyệt chặn localStorage
    }
    return DEFAULT_TASKS.map((t) => ({ ...t }));
}

function saveTasks() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
        // Bỏ qua nếu trình duyệt chặn localStorage
    }
}

function showError(message) {
    errorEl.textContent = message;
    errorEl.hidden = false;
}

function clearError() {
    errorEl.textContent = '';
    errorEl.hidden = true;
}

function updateCounter() {
    const remaining = tasks.filter((task) => !task.done).length;
    counterEl.textContent = `Còn ${remaining} việc chưa hoàn thành`; }  function createTaskItem(task) { const li = document.createElement('li'); li.className = task.done ? 'todo-item done' : 'todo-item';  const toggleBtn = document.createElement('button'); toggleBtn.type = 'button'; toggleBtn.className = 'todo-toggle'; toggleBtn.setAttribute('aria-pressed', String(task.done)); toggleBtn.addEventListener('click', () => toggleTask(task.id));  const checkBox = document.createElement('span'); checkBox.className = 'check-box'; checkBox.setAttribute('aria-hidden', 'true');  const titleSpan = document.createElement('span'); titleSpan.className = 'task-text'; titleSpan.textContent = task.title;  toggleBtn.append(checkBox, titleSpan);  const deleteBtn = document.createElement('button'); deleteBtn.type = 'button'; deleteBtn.className = 'btn-delete'; deleteBtn.textContent = 'Xoá'; deleteBtn.setAttribute('aria-label', `Xoá việc: ${task.title}`);
    deleteBtn.addEventListener('click', () => deleteTask(task.id));

    li.append(toggleBtn, deleteBtn);
    return li;
}

function renderTasks() {
    listEl.textContent = '';

    if (tasks.length === 0) {
        const emptyLi = document.createElement('li');
        emptyLi.className = 'empty-state';
        emptyLi.textContent = 'Chưa có công việc nào. Hãy thêm việc mới!';
        listEl.appendChild(emptyLi);
    } else {
        const fragment = document.createDocumentFragment();
        tasks.forEach((task) => {
            fragment.appendChild(createTaskItem(task));
        });
        listEl.appendChild(fragment);
    }

    updateCounter();
}

function addTask(title) {
    tasks.push({
        id: Date.now(),
        title,
        done: false
    });
    saveTasks();
    renderTasks();
}

function toggleTask(id) {
    tasks = tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
    );
    saveTasks();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter((task) => task.id !== id);
    saveTasks();
    renderTasks();
}

inputEl.addEventListener('input', clearError);

formEl.addEventListener('submit', (event) => {
    event.preventDefault();
    const title = inputEl.value.trim();

    if (!title) {
        showError('Vui lòng nhập tên công việc trước khi thêm.');
        inputEl.focus();
        return;
    }

    clearError();
    addTask(title);
    inputEl.value = '';
    inputEl.focus();
});

renderTasks();
