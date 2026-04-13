const express = require("express");

const validate = require("../../middleware/validate.middleware");
const { protect, authorize } = require("../../middleware/auth.middleware");
const { createJobSchema } = require("./job.validation");
const { listJobs, createJob, getJob } = require("./job.controller");

const router = express.Router();

router.get("/", listJobs);
router.get("/:id", getJob);
router.post("/", protect, authorize("client", "admin"), validate(createJobSchema), createJob);

module.exports = router;

