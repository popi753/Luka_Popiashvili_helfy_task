const { Router } = require("express");
const taskRouter = Router();

const { validateTask } = require("../middleware/task.middleware.js");

const db = [
    { id: 1, title: "Buy groceries", description: "Milk, eggs, bread, and vegetables", completed: false, createdAt: new Date(), priority: "high" },
    { id: 2, title: "Read a book", description: "Finish reading the current novel", completed: true, createdAt: new Date(), priority: "low" },
    { id: 3, title: "Exercise", description: "30 minutes of cardio workout", completed: false, createdAt: new Date(), priority: "high" },
    { id: 4, title: "Pay bills", description: "Electricity and internet bills due", completed: true, createdAt: new Date(), priority: "high" },
    { id: 5, title: "Clean the house", description: "Vacuum and mop all rooms", completed: false, createdAt: new Date(), priority: "medium" },
    { id: 6, title: "Call mom", description: "Weekly check-in call", completed: true, createdAt: new Date(), priority: "medium" },
    { id: 7, title: "Fix bug #42", description: "Resolve null pointer exception in login module", completed: false, createdAt: new Date(), priority: "high" },
    { id: 8, title: "Write report", description: "Monthly performance report for the team", completed: false, createdAt: new Date(), priority: "high" },
    { id: 9, title: "Schedule dentist", description: "Book appointment for teeth cleaning", completed: true, createdAt: new Date(), priority: "low" },
    { id: 10, title: "Update resume", description: "Add recent projects and skills", completed: false, createdAt: new Date(), priority: "medium" },
    { id: 11, title: "Learn TypeScript", description: "Complete the advanced TypeScript course", completed: false, createdAt: new Date(), priority: "medium" },
    { id: 12, title: "Meal prep", description: "Prepare meals for the week", completed: true, createdAt: new Date(), priority: "medium" },
    { id: 13, title: "Water plants", description: "Water all indoor and outdoor plants", completed: false, createdAt: new Date(), priority: "low" },
    { id: 14, title: "Code review", description: "Review pull requests from teammates", completed: true, createdAt: new Date(), priority: "high" },
    { id: 15, title: "Organize desk", description: "Sort and declutter the workspace", completed: false, createdAt: new Date(), priority: "low" },
    { id: 16, title: "Deploy app", description: "Push latest build to production server", completed: false, createdAt: new Date(), priority: "high" },
    { id: 17, title: "Watch tutorial", description: "AWS Lambda crash course on YouTube", completed: true, createdAt: new Date(), priority: "low" },
    { id: 18, title: "Send invoice", description: "Invoice client for last month's work", completed: false, createdAt: new Date(), priority: "high" },
    { id: 19, title: "Backup files", description: "Backup important documents to cloud", completed: true, createdAt: new Date(), priority: "medium" },
    { id: 20, title: "Team standup", description: "Daily sync with the development team", completed: false, createdAt: new Date(), priority: "medium" },
    { id: 21, title: "Fix CSS layout", description: "Resolve responsive design issues on mobile", completed: false, createdAt: new Date(), priority: "medium" },
    { id: 22, title: "Write unit tests", description: "Add tests for the auth service module", completed: false, createdAt: new Date(), priority: "high" },
    { id: 23, title: "Renew subscription", description: "Renew annual software license", completed: true, createdAt: new Date(), priority: "medium" },
    { id: 24, title: "Plan vacation", description: "Research destinations and book flights", completed: false, createdAt: new Date(), priority: "low" },
    { id: 25, title: "Update dependencies", description: "Upgrade npm packages to latest versions", completed: true, createdAt: new Date(), priority: "medium" },
    { id: 26, title: "Design mockup", description: "Create UI mockup for new dashboard", completed: false, createdAt: new Date(), priority: "high" },
    { id: 27, title: "Refactor auth module", description: "Clean up and simplify authentication logic", completed: false, createdAt: new Date(), priority: "medium" },
    { id: 28, title: "Set up CI/CD", description: "Configure GitHub Actions pipeline", completed: true, createdAt: new Date(), priority: "high" },
    { id: 29, title: "Write documentation", description: "Document REST API endpoints", completed: false, createdAt: new Date(), priority: "medium" },
    { id: 30, title: "Fix login redirect", description: "Users not redirected after login on Safari", completed: false, createdAt: new Date(), priority: "high" },
    { id: 31, title: "Grocery run", description: "Pick up items for dinner tonight", completed: true, createdAt: new Date(), priority: "medium" },
    { id: 32, title: "Meditate", description: "10 minutes of morning meditation", completed: false, createdAt: new Date(), priority: "low" },
    { id: 33, title: "Review analytics", description: "Check weekly traffic and conversion stats", completed: true, createdAt: new Date(), priority: "medium" },
    { id: 34, title: "Optimize queries", description: "Improve slow database queries in reports", completed: false, createdAt: new Date(), priority: "high" },
    { id: 35, title: "Reply to emails", description: "Clear inbox and respond to pending emails", completed: true, createdAt: new Date(), priority: "medium" },
    { id: 36, title: "Set up linter", description: "Configure ESLint and Prettier for the project", completed: false, createdAt: new Date(), priority: "low" },
    { id: 37, title: "Attend webinar", description: "Cloud architecture best practices webinar", completed: true, createdAt: new Date(), priority: "low" },
    { id: 38, title: "Fix 404 page", description: "Style and improve the not found page", completed: false, createdAt: new Date(), priority: "low" },
    { id: 39, title: "Update env vars", description: "Rotate API keys and update .env file", completed: false, createdAt: new Date(), priority: "high" },
    { id: 40, title: "Create wireframes", description: "Wireframes for the onboarding flow", completed: true, createdAt: new Date(), priority: "medium" },
    { id: 41, title: "Monitor server", description: "Check CPU and memory usage on prod", completed: false, createdAt: new Date(), priority: "high" },
    { id: 42, title: "Implement pagination", description: "Add pagination to the tasks list endpoint", completed: false, createdAt: new Date(), priority: "medium" },
    { id: 43, title: "Fix CORS issue", description: "Allow frontend origin in API config", completed: true, createdAt: new Date(), priority: "high" },
    { id: 44, title: "Add dark mode", description: "Implement dark/light theme toggle", completed: false, createdAt: new Date(), priority: "low" },
    { id: 45, title: "Stretch routine", description: "15 minutes of stretching before bed", completed: true, createdAt: new Date(), priority: "low" },
    { id: 46, title: "Client meeting", description: "Discuss project progress and next milestones", completed: false, createdAt: new Date(), priority: "high" },
    { id: 47, title: "Migrate database", description: "Move from MongoDB to PostgreSQL", completed: false, createdAt: new Date(), priority: "high" },
    { id: 48, title: "Add search feature", description: "Implement full-text search for tasks", completed: false, createdAt: new Date(), priority: "medium" },
    { id: 49, title: "Review PRs", description: "Review and merge open pull requests", completed: true, createdAt: new Date(), priority: "high" },
    { id: 50, title: "Plan sprint", description: "Define tickets and goals for next sprint", completed: false, createdAt: new Date(), priority: "medium" },
]

taskRouter.get("/tasks/:id", (req, res) => {
    if (isNaN(req.params.id)) {
        return res.status(400).json({ error: { message: "Invalid task ID" } });
    }
    const task = db.find((task) => task.id === parseInt(req.params.id))
    res.status(200).json({ task: task });
});

// GET /api/tasks - Get all tasks (supports optional pagination and filtering)
taskRouter.get("/tasks", (req, res) => {
    const { page, limit, filter } = req.query;

    const counts = {
        all: db.length,
        completed: db.filter((task) => task.completed).length,
        pending: db.filter((task) => !task.completed).length,
    };

    const filteredTasks =
        filter === "completed"
            ? db.filter((task) => task.completed)
            : filter === "pending"
                ? db.filter((task) => !task.completed)
                : db;

    if (page === undefined && limit === undefined) {
        return res.status(200).json({ tasks: filteredTasks, counts });
    }

    const parsedPage = Math.max(1, parseInt(page, 10) || 1);
    const parsedLimit = Math.min(100, Math.max(1, parseInt(limit, 10) || 10));
    const startIndex = (parsedPage - 1) * parsedLimit;
    const paginatedTasks = filteredTasks.slice(startIndex, startIndex + parsedLimit);
    const hasMore = startIndex + parsedLimit < filteredTasks.length;

    return res.status(200).json({
        tasks: paginatedTasks,
        page: parsedPage,
        limit: parsedLimit,
        total: filteredTasks.length,
        hasMore,
        nextPage: hasMore ? parsedPage + 1 : null,
        counts,
    });
});

// ● PUT /api/tasks/:id - Update a task
taskRouter.post("/tasks", validateTask, (req, res) => {
    const { title, description, priority } = req.body;
    const dbLength = db.length;
    let id = dbLength + 1;
    while (db.findIndex(task => task.id === id)) {
        id = Math.floor(Math.random() * 1000000) + dbLength;
    }
    const newTask = {
        id: id,
        title,
        description,
        completed: false,
        createdAt: new Date(),
        priority
    };
    db.push(newTask);
    return res.status(201).json({ data: newTask });
});

// ● PUT /api/tasks/:id - Update a task
taskRouter.put("/tasks/:id", validateTask, (req, res) => {
    const { title, description, priority } = req.body;
    const taskId = req.params.id;
    const taskIndex = db.findIndex((task) => task.id === parseInt(taskId));
    if (taskIndex === -1) {
        return res.status(404).json({ error: { message: "Task not found" } });
    }
    db[taskIndex] = { ...db[taskIndex], title, description, priority };
    return res.status(200).json({ data: db[taskIndex] });
});

// ● DELETE /api/tasks/:id - Delete a task
taskRouter.delete("/tasks/:id", (req, res) => {
    const taskId = req.params.id;
    const taskIndex = db.findIndex((task) => task.id === parseInt(taskId));
    if (taskIndex === -1) {
        return res.status(404).json({ error: { message: "Task not found" } });
    }
    db.splice(taskIndex, 1);
    return res.status(200).json({ data: { message: "Task deleted successfully" } });
});

// ● PATCH /api/tasks/:id/toggle
taskRouter.patch("/tasks/:id/toggle", (req, res) => {
    const taskId = req.params.id;
    const taskIndex = db.findIndex((task) => task.id === parseInt(taskId));
    if (taskIndex === -1) {
        return res.status(404).json({ error: { message: "Task not found" } });
    }
    db[taskIndex].completed = !db[taskIndex].completed;
    return res.status(200).json({ data: db[taskIndex] });
});

module.exports = taskRouter;
