const express = require("express");

const validate = require("../../middleware/validate.middleware");
const { protect, authorize } = require("../../middleware/auth.middleware");
const {
  createApplicationSchema,
  updateApplicationStatusSchema,
} = require("./application.validation");
const {
  createApplication,
  listApplications,
  updateApplicationStatus,
} = require("./application.controller");

const router = express.Router();

router.get("/", protect, listApplications);
router.post("/", protect, authorize("freelancer", "admin"), validate(createApplicationSchema), createApplication);
router.patch(
  "/:id/status",
  protect,
  authorize("client", "admin"),
  validate(updateApplicationStatusSchema),
  updateApplicationStatus
);

module.exports = router;
