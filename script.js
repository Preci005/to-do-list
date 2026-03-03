// Select Elements
const form = document.querySelector(".input-area");
const input = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const emptyImage = document.getElementById("empty-image");
const scoreMessage = document.getElementById("score-message");

// Load tasks when page loads
document.addEventListener("DOMContentLoaded", () => {
    loadTasks();
    updateScoreMessage();
});

// Add Task
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const taskText = input.value.trim();
    if (taskText === "") return;

    addTask(taskText);
    saveTask(taskText);

    input.value = "";
    toggleEmptyState();
    updateScoreMessage();
});

// Create Task Element
function addTask(taskText, completed = false) {
    const li = document.createElement("li");

    li.innerHTML = `
        <span class="task-text">${taskText}</span>
        <div class="task-actions">
            <i class="fa-solid fa-check complete-btn"></i>
            <i class="fa-solid fa-trash delete-btn"></i>
        </div>
    `;

    if (completed) {
        li.classList.add("completed");
    }

    taskList.appendChild(li);
    toggleEmptyState();
    updateScoreMessage();
}

// Handle Click Events (Delete & Complete)
taskList.addEventListener("click", function (e) {
    const li = e.target.closest("li");
    if (!li) return;

    if (e.target.classList.contains("delete-btn")) {
        li.remove();
        updateLocalStorage();
        toggleEmptyState();
        updateScoreMessage();
    }

    if (e.target.classList.contains("complete-btn")) {
        li.classList.toggle("completed");
        updateLocalStorage();
        updateScoreMessage();
    }
});

// Save Task to LocalStorage
function saveTask(taskText) {
    let tasks = getTasks();
    tasks.push({ text: taskText, completed: false });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Get Tasks from LocalStorage
function getTasks() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
}

// Load Tasks from LocalStorage
function loadTasks() {
    const tasks = getTasks();
    tasks.forEach(task => addTask(task.text, task.completed));
    toggleEmptyState();
    updateScoreMessage();
}

// Update LocalStorage after delete or complete
function updateLocalStorage() {
    const tasks = [];
    document.querySelectorAll("#task-list li").forEach(li => {
        tasks.push({
            text: li.querySelector(".task-text").textContent,
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Show/Hide Empty Image
function toggleEmptyState() {
    if (taskList.children.length === 0) {
        emptyImage.style.display = "block";
    } else {
        emptyImage.style.display = "none";
    }
}

// Update Score Message
function updateScoreMessage() {
    const tasks = document.querySelectorAll("#task-list li");
    const total = tasks.length;
    const completed = document.querySelectorAll("#task-list li.completed").length;

    if (total === 0) {
        scoreMessage.textContent = "No tasks yet. Add some!";
        return;
    }

    let message = `You completed ${completed} out of ${total} tasks. `;
    const percent = (completed / total) * 100;

    if (percent === 100) {
        message += "🎉 Excellent! All tasks done!";
    } else if (percent >= 50) {
        message += "👍 Good job! Keep going!";
    } else if (percent > 0) {
        message += "💪 You are on your way!";
    } else {
        message += "😅 Let's start completing tasks!";
    }

    scoreMessage.textContent = message;
}