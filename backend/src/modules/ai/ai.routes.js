const express = require("express");

const validate = require("../../middleware/validate.middleware");
const { protect } = require("../../middleware/auth.middleware");
const {
  recommendSchema,
  resumeSchema,
  proposalSchema,
  chatbotSchema,
  fraudSchema,
} = require("./ai.validation");
const { recommendJobs, parseResume, generateProposal, chatbot, fraudDetect } = require("./ai.controller");

const router = express.Router();

router.post("/recommend-jobs", protect, validate(recommendSchema), recommendJobs);
router.post("/resume-parse", protect, validate(resumeSchema), parseResume);
router.post("/generate-proposal", protect, validate(proposalSchema), generateProposal);
router.post("/chatbot", protect, validate(chatbotSchema), chatbot);
router.post("/fraud-detect", protect, validate(fraudSchema), fraudDetect);

module.exports = router;
