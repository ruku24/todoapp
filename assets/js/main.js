const todoInput = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");
const modal = document.getElementById("todo-view-modal");
const modalText = document.getElementById("todo-details");
const closeModal = document.querySelector(".close");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Save todos to localStorage
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// Display all todos
function displayTodos() {
  todoList.innerHTML = "";
  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.className = todo.completed ? "completed" : "";

    li.innerHTML = `
      <span>${todo.text}</span>
      <div class="todo-actions">
        <button class="complete-btn" onclick="toggleComplete(${index})">✔</button>
        <button class="edit-btn" onclick="editTodo(${index})">✎</button>
        <button class="view-btn" onclick="viewTodo(${index})">👁</button>
        <button class="delete-btn" onclick="deleteTodo(${index})">🗑</button>
      </div>
    `;
    todoList.appendChild(li);
  });
}

// Add new todo
addBtn.addEventListener("click", () => {
  const text = todoInput.value.trim();
  if (text === "") return alert("Please enter a todo!");

  todos.push({ text, completed: false });
  todoInput.value = "";
  saveTodos();
  displayTodos();
});

// Toggle completed
function toggleComplete(index) {
  todos[index].completed = !todos[index].completed;
  saveTodos();
  displayTodos();
}

// Delete todo
function deleteTodo(index) {
  todos.splice(index, 1);
  saveTodos();
  displayTodos();
}

// Edit todo
function editTodo(index) {
  const newText = prompt("Edit your todo:", todos[index].text);
  if (newText !== null && newText.trim() !== "") {
    todos[index].text = newText.trim();
    saveTodos();
    displayTodos();
  }
}

// View single todo (modal)
function viewTodo(index) {
  modal.style.display = "block";
  modalText.textContent = todos[index].text + 
    (todos[index].completed ? " (Completed)" : " (Pending)");
}

closeModal.onclick = () => (modal.style.display = "none");
window.onclick = (e) => {
  if (e.target === modal) modal.style.display = "none";
};

// Initialize display
displayTodos();
