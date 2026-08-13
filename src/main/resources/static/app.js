const taskForm = document.getElementById("createTask");
const taskTable = document.getElementById("task-table");
const taskId = document.getElementById("task-id");
const resetButton = document.getElementById("reset-button");

async function loadTasks() {
    const response = await fetch("/api/tasks");
    if (!response.ok) {
        console.log("Failed to load tasks");
        return;
    }
    const tasks = await response.json();
    displayTasks(tasks);
}

function displayTasks(tasks) {
    taskTable.innerHTML = "";
    tasks.forEach(task => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${task.id}</td>
            <td>${task.title}</td>
            <td>${task.description}</td>
            <td>${task.status}</td>
            <td>
                <button onclick="editTask(${task.id})">Edit</button>
                <button onclick="deleteTask(${task.id})">Delete</button>
            </td>
        `;
        taskTable.appendChild(row);
    });
}

taskForm.addEventListener("submit", async function(event) {
    event.preventDefault();
    const title = document.getElementById("name").value;
    const description = document.getElementById("description").value;
    const status = document.getElementById("status").value;

    const task = {
        title: title,
        description: description,
        status: status
    };
    if (taskId.value) {
        const response = await fetch(`/api/task/${taskId.value}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(task)
        });
        if (response.ok) {
            alert("Task updated successfully");
            resetForm();
            loadTasks();
        } else {
            alert("Failed to update task");
        }
    } else {
        const response = await fetch("/api/task", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(task)
        });
        if (response.ok) {
            resetForm();
            loadTasks();
        } else {
            alert("Failed to add task");
        }
    }
});

async function editTask(id) {
    const response = await fetch(`/api/task/${id}`);
    if (!response.ok) {
        alert("Task not found");
        return;
    }
    const task = await response.json();
    taskId.value = task.id;
    document.getElementById("name").value = task.title;
    document.getElementById("description").value =task.description;
    document.getElementById("status").value =task.status;
    document.getElementById("submit-button").textContent ="Update Task";
}

async function deleteTask(id) {
    const confirmDelete =
        confirm("Are you sure you want to delete this task?");
    if (!confirmDelete) {
        return;
    }
    const response =
        await fetch(`/api/task/${id}`, {
            method: "DELETE"
        });
    if (response.ok) {
        alert("Task deleted successfully");
        loadTasks();
    } else {
        alert("Failed to delete task");
    }
}

function resetForm() {
    taskForm.reset();
    taskId.value = "";
    document.getElementById("submit-button").textContent ="Add Task";
}

resetButton.addEventListener("click", resetForm);
loadTasks();