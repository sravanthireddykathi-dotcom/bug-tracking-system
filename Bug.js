
const mongoose = require("mongoose");

const bugSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Bug title is required"],
            trim: true
        },

        description: {
            type: String,
            required: [true, "Bug description is required"],
            trim: true
        },

        priority: {
            type: String,
            enum: ["Low", "Medium", "High"],
            default: "Medium"
        },

        status: {
            type: String,
            enum: ["Open", "In Progress", "Resolved", "Closed"],
            default: "Open"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Bug", bugSchema);
