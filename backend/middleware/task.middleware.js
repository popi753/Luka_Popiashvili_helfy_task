exports.validateTask = async (req, res, next) => {
    const data = req.body;

    const validation = {};

    if (!data.title || typeof data.title !== "string" || data.title?.length < 3) {
        validation.title = "Title is required and must be a string with a minimum length of 3";
    }

    if (!data.description || typeof data.description !== "string" || data.description?.length < 10 || data.description?.length > 100) {
        validation.description = "Description is required and must be a string with a minimum length of 10 and a maximum length of 100";
    }

    if (typeof data.completed !== "boolean") {
        validation.completed = "Completed must be a boolean";
    }

    if (!data.priority || !["low", "medium", "high"].includes(data.priority)) {
        validation.priority = "Priority must be one of: low, medium, high";
    }

    if (Object.keys(validation).length) {
        return res.status(400).json({ error: validation });
    }

    console.log("validated for saving task")

    next();
};
