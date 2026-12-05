
const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const counter = document.getElementById("counter");
const clearBtn = document.getElementById("clearBtn");

let tasks = [];
let currentFilter = "all";

// Load saved tasks
function loadTasks() {
    try {
        tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    } catch (error) {
        tasks = [];
    }
}

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function renderTasks() {
    taskList.replaceChildren();

    let filteredTasks = tasks.filter(function(task) {
        if (currentFilter === "active") return !task.done;
        if (currentFilter === "done") return task.done;
        return true;
    });

    filteredTasks.forEach(function(task) {
        const li = document.createElement("li");
        const checkbox = document.createElement("input");
        const span = document.createElement("span");
        const deleteBtn = document.createElement("button");

        checkbox.type = "checkbox";
        checkbox.checked = task.done;

        span.textContent = task.text;

        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete";

        if (task.done) {
            li.classList.add("completed");
        }

        checkbox.addEventListener("change", function() {
            task.done = checkbox.checked;
            saveTasks();
            renderTasks();
        });

        deleteBtn.addEventListener("click", function() {
            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            saveTasks();
            renderTasks();
        });

        li.append(checkbox, span, deleteBtn);
        taskList.appendChild(li);
    });

    let remaining = tasks.filter(function(task) {
        return !task.done;
    }).length;

    counter.textContent = remaining + " tasks remaining";
}

// Add new task
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const text = input.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: text,
        done: false
    });

    input.value = "";

    saveTasks();
    renderTasks();
});

// Filter buttons
document.querySelectorAll("[data-filter]").forEach(function(button) {
    button.addEventListener("click", function() {
        currentFilter = button.dataset.filter;
        renderTasks();
    });
});

// Clear completed tasks
clearBtn.addEventListener("click", function() {
    tasks = tasks.filter(function(task) {
        return !task.done;
    });

    saveTasks();
    renderTasks();
});

// Start the app
loadTasks();
renderTasks();


   
