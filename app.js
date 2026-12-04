const form = document.getElementById('task-form');
const taskList = document.getElementById('task-list');
const filterBtns = document.querySelectorAll('.filter-btn');

let tasks = JSON.parse(localStorage.getItem('pet_care_tasks')) || [];
let currentFilter = 'all';

document.getElementById('task-date').valueAsDate = new Date();

function saveTasks() {
  localStorage.setItem('pet_care_tasks', JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = '';

  const filtered = tasks.filter(task => {
    if (currentFilter === 'pending') return !task.completed;
    if (currentFilter === 'completed') return task.completed;
    return true;
  });

  if (filtered.length === 0) {
    taskList.innerHTML = '<li class="task-meta">No care tasks found for this view.</li>';
    return;
  }

  filtered.forEach(task => {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'done' : ''}`;

    li.innerHTML = `
      <div>
        <div class="task-title"><strong>${task.pet}</strong> — ${task.title}</div>
        <div class="task-meta">
          <span class="badge">${task.freq}</span>
          <span>Due: ${task.date}</span>
        </div>
      </div>
      <div class="actions">
        <button onclick="toggleTask(${task.id})">${task.completed ? 'Undo' : 'Done'}</button>
        <button onclick="deleteTask(${task.id})">Delete</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

form.addEventListener('submit', e => {
  e.preventDefault();

  const newTask = {
    id: Date.now(),
    pet: document.getElementById('pet-name').value.trim(),
    title: document.getElementById('task-title').value.trim(),
    freq: document.getElementById('task-freq').value,
    date: document.getElementById('task-date').value,
    completed: false
  };

  tasks.unshift(newTask);
  saveTasks();
  renderTasks();
  document.getElementById('task-title').value = '';
});

window.toggleTask = function(id) {
  tasks = tasks.map(t => (t.id === id ? { ...t, completed: !t.completed } : t));
  saveTasks();
  renderTasks();
};

window.deleteTask = function(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  renderTasks();
};

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

renderTasks();
