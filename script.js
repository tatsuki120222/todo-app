const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("todoList");

// 保存されているToDoを読み込む
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// 初期表示
todos.forEach(todo => {
  addTodo(todo.text, todo.completed);
});

addBtn.addEventListener("click", () => {
  if (input.value === "") return;

  const todo = {
    text: input.value,
    completed: false
  };

  todos.push(todo);
  saveTodos();
  addTodo(todo.text, todo.completed);

  input.value = "";
});

function addTodo(text, completed) {
  const li = document.createElement("li");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = completed;

  const span = document.createElement("span");
  span.textContent = text;
  if (completed) span.classList.add("completed");

  checkbox.addEventListener("change", () => {
    span.classList.toggle("completed");
    updateTodos();
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "削除";
  deleteBtn.addEventListener("click", () => {
    li.remove();
    updateTodos();
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);
  list.appendChild(li);
}

function updateTodos() {
  todos = [];
  document.querySelectorAll("#todoList li").forEach(li => {
    const text = li.querySelector("span").textContent;
    const completed = li.querySelector("input").checked;
    todos.push({ text, completed });
  });
  saveTodos();
}

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}
