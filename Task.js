class Task {
    constructor(id, title, description, priority, dueDate, completed = false) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.priority = priority;
        this.dueDate = dueDate;
        this.completed = completed;
    }
}

export default Task;