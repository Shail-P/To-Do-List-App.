//how each todo item should look like is defined below.

import mongoose from "mongoose";

const todoSchema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true},
        completed: { type: Boolean, default: false},
    },
    { timestamps: true}
);

export default mongoose.model("Todo", todoSchema);