const asyncHandler = require("../../utils/asyncHandler");
const ApiError = require("../../utils/ApiError");
const Job = require("./job.model");
const Application = require("../applications/application.model");
const { postToAiService } = require("../../services/ai.service");

const listJobs = asyncHandler(async (req, res) => {
  const { search = "", category, status = "open", experienceLevel } = req.query;
  const query = {};

  if (status) {
    query.status = status;
  }
  if (category) {
    query.category = category;
  }
  if (experienceLevel) {
    query.experienceLevel = experienceLevel;
  }
  if (search) {
    query.$or = [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
      { skillsRequired: { $elemMatch: { $regex: search, $options: "i" } } },
    ];
  }

  const jobs = await Job.find(query)
    .populate("client", "name company")
    .sort({ createdAt: -1 })
    .lean();

  res.status(200).json({
    success: true,
    data: { jobs },
  });
});

const createJob = asyncHandler(async (req, res) => {
  const payload = req.validated.body;
  const fraudResult = await postToAiService(
    "/api/fraud-detect",
    {
      job_description: payload.description,
      budget_min: payload.budgetMin,
      budget_max: payload.budgetMax,
    },
    () => ({
      fraud_probability: 0.12,
      risk_label: "low",
      signals_found: 0,
      reasons: ["AI service unavailable, used local fallback risk score."],
    })
  );

  const job = await Job.create({
    ...payload,
    client: req.user._id,
    fraudScore: fraudResult.fraud_probability || 0,
  });

  res.status(201).json({
    success: true,
    message: "Job posted successfully",
    data: { job, fraudReview: fraudResult },
  });
});

const getJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id).populate("client", "name company title");

  if (!job) {
    throw new ApiError(404, "Job not found");
  }

  const applicationsCount = await Application.countDocuments({ job: job._id });
  res.status(200).json({
    success: true,
    data: { job: { ...job.toObject(), applicationsCount } },
  });
});

module.exports = { listJobs, createJob, getJob };
