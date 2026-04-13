const express = require("express");

const validate = require("../../middleware/validate.middleware");
const { protect, authorize } = require("../../middleware/auth.middleware");
const { createOrderSchema, verifyPaymentSchema } = require("./payment.validation");
const { listPayments, createOrder, verifyPayment } = require("./payment.controller");

const router = express.Router();

router.get("/", protect, listPayments);
router.post("/create-order", protect, authorize("client", "admin"), validate(createOrderSchema), createOrder);
router.post("/verify", protect, authorize("client", "admin"), validate(verifyPaymentSchema), verifyPayment);

module.exports = router;
