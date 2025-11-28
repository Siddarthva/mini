// src/models/Project.js
import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: String,
    short_description: String,
    long_description: String,
    domain: String,
    image: String,
    goal: { type: Number, default: 100000 },
    raised: { type: Number, default: 0 },
    likes: { type: Number, default: 0 },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
  },
  { timestamps: true }
);

export const Project = mongoose.model("Project", projectSchema);
