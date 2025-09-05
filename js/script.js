let todoList = [];

function validateInput() {
  const todoInput = document.getElementById('todo-input').value.trim();
  const todoDateInput = document.getElementById('todo-date-input').value;

  if (todoInput === '' || todoDateInput === '') {
    alert('Please fill in both the task and due date.');
  } else {
    addTodo(todoInput, todoDateInput);
    document.getElementById('todo-input').value = '';
    document.getElementById('todo-date-input').value = '';
  }
}

function addTodo(task, dueDate) {
  todoList.push({ task, dueDate, completed: false });
  renderTodoList(todoList);
}

function deleteAllTodo() {
  todoList = [];
  renderTodoList(todoList);
}

function filterTodo() {
  const keyword = document.getElementById('todo-input').value.trim().toLowerCase();
  const date = document.getElementById('todo-date-input').value;

  const filtered = todoList.filter(item => {
    const matchTask = keyword === '' || item.task.toLowerCase().includes(keyword);
    const matchDate = date === '' || item.dueDate === date;
    return matchTask && matchDate;
  });

  renderTodoList(filtered);
}

function renderTodoList(list = todoList) {
  const todoListContainer = document.getElementById('todo-list');
  todoListContainer.innerHTML = '';

  if (list.length === 0) {
    todoListContainer.innerHTML = `
      <tr><td colspan="4" class="empty">No task found</td></tr>`;
    return;
  }

  list.forEach((item, index) => {
    todoListContainer.innerHTML += `
      <tr>
        <td>${item.task}</td>
        <td>${item.dueDate}</td>
        <td>${item.completed ? 'Done' : 'Pending'}</td>
        <td>
          <button onclick="toggleStatus(${index})">Toggle</button>
          <button onclick="deleteTodo(${index})">Delete</button>
        </td>
      </tr>`;
  });
}

function toggleStatus(index) {
  todoList[index].completed = !todoList[index].completed;
  renderTodoList(todoList);
}

function deleteTodo(index) {
  todoList.splice(index, 1);
  renderTodoList(todoList);
}
