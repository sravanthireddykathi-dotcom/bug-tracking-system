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
    res.status(500).json({ message: error.message });
  }
};

// Create a new bug
const createBug = async (req, res) => {
  try {
    const { title, description, priority } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        message: "Title and description are required"
      });
    }

    const bug = await Bug.create({
      title,
      description,
      priority
    });

    res.status(201).json({
      success: true,
      message: "Bug created successfully",
      data: bug
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update a bug
const updateBug = async (req, res) => {
  try {
    const bug = await Bug.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!bug) {
      return res.status(404).json({ message: "Bug not found" });
    }

    res.status(200).json({
      success: true,
      data: bug
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete a bug
const deleteBug = async (req, res) => {
  try {
    const bug = await Bug.findByIdAndDelete(req.params.id);

    if (!bug) {
      return res.status(404).json({ message: "Bug not found" });
    }

    res.status(200).json({
      success: true,
      message: "Bug deleted successfully"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getBugs,
  createBug,
  updateBug,
  deleteBug
};
