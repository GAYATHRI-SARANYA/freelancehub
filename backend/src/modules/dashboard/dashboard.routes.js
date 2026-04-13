const express = require("express");

const { protect } = require("../../middleware/auth.middleware");
const { getSummary } = require("./dashboard.controller");

const router = express.Router();

router.get("/summary", protect, getSummary);

module.exports = router;

