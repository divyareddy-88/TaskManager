import TaskManager from "./classes/TaskManager.js";
import { saveTasks, loadTasks } from "./modules/storage.js";
import { updateStats } from "./modules/ui.js";

const manager = new TaskManager();

manager.tasks = loadTasks();

const taskList = document.getElementById("taskList");

function render(tasks = manager.tasks) {

    taskList.innerHTML = "";

    tasks.forEach(task => {

        const li = document.createElement("li");
        li.className = "task";

        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML = `
        <div class="task-left">
            <h3>${task.title}</h3>
            <p>${task.description}</p>
            <span class="${task.priority.toLowerCase()} priority">${task.priority}</span>
            <span class="date">${task.dueDate}</span>
        </div>

        <div class="task-right">
            <button class="completeBtn">✔</button>
            <button class="editBtn">✏</button>
            <button class="deleteBtn">🗑</button>
        </div>
        `;

        // Complete
        li.querySelector(".completeBtn").onclick = () => {
            manager.completeTask(task.id);
            saveTasks(manager.tasks);
            render();
        };

        // Delete
        li.querySelector(".deleteBtn").onclick = () => {
            manager.deleteTask(task.id);
            saveTasks(manager.tasks);
            render();
        };

        taskList.appendChild(li);
    });

    updateStats(manager.tasks);
}

document.getElementById("addTaskBtn").onclick = () => {

    const title = document.getElementById("taskName").value;
    const description = document.getElementById("taskDescription").value;
    const priority = document.getElementById("priority").value;
    const dueDate = document.getElementById("dueDate").value;

    if(title.trim() === ""){
        alert("Enter Task Name");
        return;
    }

    manager.addTask(title, description, priority, dueDate);

    saveTasks(manager.tasks);

    render();

    document.getElementById("taskName").value="";
    document.getElementById("taskDescription").value="";
    document.getElementById("dueDate").value="";
};

render();
render();

// Dark Mode

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀ Light Mode";
    } else {
        themeBtn.textContent = "🌙 Dark Mode";
    }

});