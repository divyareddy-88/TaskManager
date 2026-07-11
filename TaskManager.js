import Task from "./Task.js";

class TaskManager {

    constructor() {
        this.tasks = [];
    }

    addTask(title, description, priority, dueDate) {

        const task = new Task(
            Date.now(),
            title,
            description,
            priority,
            dueDate,
            false
        );

        this.tasks.push(task);
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
    }

    completeTask(id) {
        const task = this.tasks.find(task => task.id === id);

        if (task) {
            task.completed = !task.completed;
        }
    }

    search(keyword) {
        return this.tasks.filter(task =>
            task.title.toLowerCase().includes(keyword.toLowerCase())
        );
    }

    getCompletedTasks() {
        return this.tasks.filter(task => task.completed);
    }

    getPendingTasks() {
        return this.tasks.filter(task => !task.completed);
    }

    getHighPriorityTasks() {
        return this.tasks.filter(task => task.priority === "High");
    }
}

export default TaskManager;