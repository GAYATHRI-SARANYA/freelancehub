const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    budgetMin: { type: Number, required: true },
    budgetMax: { type: Number, required: true },
    duration: { type: String, trim: true, default: "1-3 months" },
    category: { type: String, trim: true, default: "General" },
    experienceLevel: { type: String, trim: true, default: "intermediate" },
    location: { type: String, trim: true, default: "Remote" },
    skillsRequired: { type: [String], default: [] },
    status: {
      type: String,
      enum: ["open", "in_progress", "completed", "cancelled"],
      default: "open",
    },
    client: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    applicantsCount: { type: Number, default: 0 },
    recommendationScore: { type: Number, default: 0 },
    fraudScore: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);

