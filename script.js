let todos = [];

function displayTodos() {
  const todoList = document.getElementById("todoList");
  todoList.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.isCompleted;
    checkbox.addEventListener("change", () => toggleCompleteTodo(todo.id));

    const span = document.createElement("span");
    span.textContent = todo.title;
    if (todo.isCompleted) {
      span.style.textDecoration = "line-through";
      span.style.color = "gray";
    }

    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.classList.add("remove-btn");
    removeButton.addEventListener("click", () => removeTodo(todo.id));

    li.appendChild(span);
    li.appendChild(checkbox);
    li.appendChild(removeButton);

    todoList.appendChild(li);
  });
}

function addTodo() {
  const input = document.getElementById("todoInput");
  const newTodo = input.value.trim();

  if (newTodo === "") {
    alert("Please enter a todo!");
    return;
  }

  todos.push({
    id: Date.now(),
    title: newTodo,
    isCompleted: false
  });

  displayTodos();
  input.value = "";
}

function toggleCompleteTodo(id) {
  const todo = todos.find(item => item.id === id);
  if (todo) {
    todo.isCompleted = !todo.isCompleted;
  }
  displayTodos();
}

function removeTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  displayTodos();
}

const addBtn = document.getElementById("addBtn");
const inputField = document.getElementById("todoInput");

addBtn.addEventListener("click", addTodo);
inputField.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addTodo();
});


