
// Get HTML elements
let input = document.getElementById("task-input");
let addButton = document.getElementById("add-button");
let taskList = document.getElementById("task-list");
let taskCount = document.getElementById("task-count");

// Load saved tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Display tasks
function displayTasks() {
    taskList.innerHTML = "";

    let remaining = 0;

    tasks.forEach(function(task, index) {
        let li = document.createElement("li");
        let span = document.createElement("span");
        let deleteButton = document.createElement("button");

        span.textContent = task.name;
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";

        if (task.done) {
            span.className = "completed";
        } else {
            remaining++;
        }

        span.addEventListener("click", function() {
            tasks[index].done = !tasks[index].done;
            saveTasks();
        });

        deleteButton.addEventListener("click", function() {
            tasks.splice(index, 1);
            saveTasks();
        });

        li.appendChild(span);
        li.appendChild(deleteButton);
        taskList.appendChild(li);
    });

    taskCount.textContent = "Tasks remaining: " + remaining;
}

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

// Add a task
function addTask() {
    let taskName = input.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        name: taskName,
        done: false
    });

    input.value = "";
    saveTasks();
}

// Add button
addButton.addEventListener("click", addTask);

// Enter key
input.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Show saved tasks
displayTasks();
