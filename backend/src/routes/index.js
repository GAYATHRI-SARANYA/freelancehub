const express = require("express");

const authRoutes = require("../modules/auth/auth.routes");
const jobRoutes = require("../modules/jobs/job.routes");
const applicationRoutes = require("../modules/applications/application.routes");
const dashboardRoutes = require("../modules/dashboard/dashboard.routes");
const paymentRoutes = require("../modules/payments/payment.routes");
const aiRoutes = require("../modules/ai/ai.routes");

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/jobs", jobRoutes);
router.use("/applications", applicationRoutes);
router.use("/dashboard", dashboardRoutes);
router.use("/payments", paymentRoutes);
router.use("/ai", aiRoutes);

module.exports = router;

