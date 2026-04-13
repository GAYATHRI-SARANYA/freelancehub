const asyncHandler = require("../../utils/asyncHandler");
const ApiError = require("../../utils/ApiError");
const Application = require("./application.model");
const Job = require("../jobs/job.model");
const { postToAiService } = require("../../services/ai.service");

const createApplication = asyncHandler(async (req, res) => {
  const {
    jobId,
    proposalText,
    proposedBudget,
    estimatedDuration,
    contactEmail,
    contactPhone,
  } = req.validated.body;
  const job = await Job.findById(jobId);

  if (!job) {
    throw new ApiError(404, "Job not found");
  }

  if (String(job.client) === String(req.user._id)) {
    throw new ApiError(400, "You cannot apply to your own job");
  }

  if (job.status !== "open") {
    throw new ApiError(400, "This job is no longer accepting applications");
  }

  const existingApplication = await Application.findOne({
    job: job._id,
    freelancer: req.user._id,
  });

  if (existingApplication) {
    throw new ApiError(409, "You have already applied to this job");
  }

  const aiAssessment = await postToAiService(
    "/api/resume-parse",
    {
      resume_text: `${req.user.title}\n${req.user.bio}\n${req.user.skills.map((skill) => skill.name).join(", ")}`,
      target_skills: job.skillsRequired,
    },
    () => ({
      extracted_skills: req.user.skills.map((skill) => skill.name),
      matched_target_skills: [],
      match_score: 0.5,
      summary: "Used local fallback while AI parsing service was unavailable.",
    })
  );

  const application = await Application.create({
    job: job._id,
    freelancer: req.user._id,
    proposalText,
    proposedBudget,
    estimatedDuration,
    contactEmail,
    contactPhone,
    aiMatchScore: aiAssessment.match_score || 0,
    extractedSkills: aiAssessment.extracted_skills || [],
  });

  job.applicantsCount += 1;
  await job.save();

  res.status(201).json({
    success: true,
    message: "Application submitted successfully",
    data: { application, aiAssessment },
  });
});

const listApplications = asyncHandler(async (req, res) => {
  let query = {};

  if (req.user.role === "freelancer") {
    query = { freelancer: req.user._id };
  } else if (req.user.role === "client") {
    const clientJobs = await Job.find({ client: req.user._id }).select("_id").lean();
    query = { job: { $in: clientJobs.map((job) => job._id) } };
  }

  const applications = await Application.find(query)
    .populate("job", "title category status budgetMin budgetMax")
    .populate("freelancer", "name title")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    data: { applications },
  });
});

const updateApplicationStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status } = req.validated.body;
  const application = await Application.findById(id).populate("job", "client title");

  if (!application) {
    throw new ApiError(404, "Application not found");
  }

  if (!application.job || String(application.job.client) !== String(req.user._id)) {
    throw new ApiError(403, "You can only review applications for your own jobs");
  }

  application.status = status;
  await application.save();

  res.status(200).json({
    success: true,
    message: `Application ${status} successfully`,
    data: { application },
  });
});

module.exports = { createApplication, listApplications, updateApplicationStatus };
