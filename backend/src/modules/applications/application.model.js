const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    job: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
    freelancer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    proposalText: { type: String, required: true, trim: true },
    proposedBudget: { type: Number, required: true },
    estimatedDuration: { type: String, trim: true, default: "2 weeks" },
    contactEmail: { type: String, required: true, trim: true, lowercase: true },
    contactPhone: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["pending", "shortlisted", "accepted", "rejected"],
      default: "pending",
    },
    aiMatchScore: { type: Number, default: 0 },
    extractedSkills: { type: [String], default: [] },
  },
  { timestamps: true }
);

applicationSchema.index({ job: 1, freelancer: 1 }, { unique: true });

module.exports = mongoose.model("Application", applicationSchema);
