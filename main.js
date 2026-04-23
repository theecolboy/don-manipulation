const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const itemsLeft = document.getElementById("items-left");
const filters = document.querySelectorAll(".filter");
const clearCompletedBtn = document.getElementById("clear-completed");
const taskSummary = document.getElementById("task-summary");

let todos = [];
let currentFilter = "all";

function createTodoElement(todo) {
    const li = document.createElement("li");
    li.dataset.id = todo.id;

    if (todo.completed) {
        li.classList.add("completed");
    }

    li.innerHTML = `
        <button class="todo-toggle" type="button" aria-label="Toggle task completion">
            <span class="todo-check"></span>
        </button>
        <span class="todo-text">${todo.text}</span>
        <button class="delete-btn" type="button" aria-label="Delete task">Delete</button>
    `;

    return li;
}

function renderTodos() {
    todoList.innerHTML = "";

    let filteredTodos = todos;

    if (currentFilter === "active") {
        filteredTodos = todos.filter(t => !t.completed);
    } else if (currentFilter === "completed") {
        filteredTodos = todos.filter(t => t.completed);
    }

    if (filteredTodos.length === 0) {
        const emptyState = document.createElement("li");
        emptyState.className = "empty-state";
        emptyState.textContent =
            currentFilter === "completed"
                ? "No completed tasks yet."
                : currentFilter === "active"
                    ? "No active tasks right now."
                    : "No tasks yet. Add one to get started.";
        todoList.appendChild(emptyState);
    }

    filteredTodos.forEach(todo => {
        const li = createTodoElement(todo);
        todoList.appendChild(li);
    });

    updateStats();
}

function addTodo(text) {
    const newTodo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    todos.push(newTodo);
    renderTodos();
}

function toggleTodo(id) {
    todos = todos.map(todo =>
        todo.id == id ? { ...todo, completed: !todo.completed } : todo
    );
    renderTodos();
}

function deleteTodo(id) {
    todos = todos.filter(todo => todo.id != id);
    renderTodos();
}

function updateStats() {
    const remaining = todos.filter(t => !t.completed).length;
    const completed = todos.filter(t => t.completed).length;

    itemsLeft.textContent = `${remaining} item${remaining === 1 ? "" : "s"} left`;

    if (todos.length === 0) {
        taskSummary.textContent = "No tasks yet";
    } else {
        taskSummary.textContent = `${completed} completed of ${todos.length}`;
    }
}

function filterTodos(filter) {
    currentFilter = filter;

    filters.forEach(btn => btn.classList.remove("active"));
    document.querySelector(`[data-filter="${filter}"]`).classList.add("active");

    renderTodos();
}

clearCompletedBtn.addEventListener("click", () => {
    todos = todos.filter(t => !t.completed);
    renderTodos();
});

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const text = input.value.trim();
    if (text === "") return;

    addTodo(text);
    input.value = "";
});

todoList.addEventListener("click", function (event) {
    const li = event.target.closest("li");
    if (!li || li.classList.contains("empty-state")) return;

    const id = li.dataset.id;

    if (event.target.classList.contains("delete-btn")) {
        deleteTodo(id);
    } else if (event.target.closest(".todo-toggle") || event.target.classList.contains("todo-text")) {
        toggleTodo(id);
    }
});

filters.forEach(button => {
    button.addEventListener("click", () => {
        filterTodos(button.dataset.filter);
    });
});

renderTodos();
