const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

addBtn.addEventListener('click', addTask);

function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === '') return;

  const li = document.createElement('li');
  li.className = 'task-item';

  li.innerHTML = `
    <span class="task-text">${taskText}</span>
    <div class="task-buttons">
      <button class="complete">&#10003;</button>
      <button class="delete">&#10005;</button>
    </div>
  `;

  taskList.appendChild(li);
  taskInput.value = '';

  li.querySelector('.complete').addEventListener('click', () => {
    li.classList.toggle('completed');
  });

  li.querySelector('.delete').addEventListener('click', () => {
    li.remove();
  });
}
