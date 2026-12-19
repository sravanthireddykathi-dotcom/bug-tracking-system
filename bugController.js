

const Bug = require("../models/Bug");

// Get all bugs
const getBugs = async (req, res) => {
    try {
        const bugs = await Bug.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: bugs.length,
            data: bugs
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Create a bug
const createBug = async (req, res) => {
    try {
        const { title, description, priority } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                success: false,
                message: "Title and description are required"
            });
        }

        const bug = await Bug.create({
            title,
            description,
            priority: priority || "Medium"
        });

        res.status(201).json({
            success: true,
            message: "Bug created successfully",
            data: bug
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Update a bug
const updateBug = async (req, res) => {
    try {
        const { title, description, priority, status } = req.body;

        const bug = await Bug.findByIdAndUpdate(
            req.params.id,
            {
                title,
                description,
                priority,
                status
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!bug) {
            return res.status(404).json({
                success: false,
                message: "Bug not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Bug updated successfully",
            data: bug
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Delete a bug
const deleteBug = async (req, res) => {
    try {
        const bug = await Bug.findByIdAndDelete(req.params.id);

        if (!bug) {
            return res.status(404).json({
                success: false,
                message: "Bug not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Bug deleted successfully"
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getBugs,
    createBug,
    updateBug,
    deleteBug
};
