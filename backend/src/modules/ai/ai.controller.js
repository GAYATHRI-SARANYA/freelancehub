const asyncHandler = require("../../utils/asyncHandler");
const Job = require("../jobs/job.model");
const { postToAiService } = require("../../services/ai.service");

const recommendJobs = asyncHandler(async (req, res) => {
  const jobs = await Job.find({ status: "open" }).limit(25).lean();
  const result = await postToAiService(
    "/api/recommend-jobs",
    {
      profile_text: req.validated.body.profile_text,
      jobs,
    },
    { recommendations: [] }
  );

  res.status(200).json({
    success: true,
    data: result,
  });
});

const parseResume = asyncHandler(async (req, res) => {
  const result = await postToAiService("/api/resume-parse", req.validated.body, {
    extracted_skills: [],
    matched_target_skills: [],
    match_score: 0,
    summary: "AI parsing is temporarily unavailable.",
  });
  res.status(200).json({ success: true, data: result });
});

const generateProposal = asyncHandler(async (req, res) => {
  const result = await postToAiService("/api/generate-proposal", req.validated.body, {
    proposal: "Proposal generation is temporarily unavailable. Please try again shortly.",
  });
  res.status(200).json({ success: true, data: result });
});

const chatbot = asyncHandler(async (req, res) => {
  const result = await postToAiService("/api/chatbot", req.validated.body, {
    reply: "Support assistant is temporarily unavailable. You can still post jobs, apply, and manage payments manually.",
    intent: "service_unavailable",
  });
  res.status(200).json({ success: true, data: result });
});

const fraudDetect = asyncHandler(async (req, res) => {
  const result = await postToAiService("/api/fraud-detect", req.validated.body, {
    fraud_probability: 0.15,
    risk_label: "low",
    signals_found: 0,
    reasons: ["AI fraud detection is temporarily unavailable."],
  });
  res.status(200).json({ success: true, data: result });
});

module.exports = { recommendJobs, parseResume, generateProposal, chatbot, fraudDetect };
