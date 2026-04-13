const crypto = require("crypto");
const Razorpay = require("razorpay");

const env = require("../../config/env");
const asyncHandler = require("../../utils/asyncHandler");
const ApiError = require("../../utils/ApiError");
const Payment = require("./payment.model");
const User = require("../users/user.model");
const Application = require("../applications/application.model");
const Job = require("../jobs/job.model");

const razorpayClient =
  env.razorpayKeyId && env.razorpayKeySecret
    ? new Razorpay({
        key_id: env.razorpayKeyId,
        key_secret: env.razorpayKeySecret,
      })
    : null;

const listPayments = asyncHandler(async (req, res) => {
  const query = req.user.role === "client" ? { client: req.user._id } : { freelancer: req.user._id };
  const payments = await Payment.find(query)
    .populate("job", "title category")
    .populate("client", "name company")
    .populate("freelancer", "name title")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    data: { payments },
  });
});

const createOrder = asyncHandler(async (req, res) => {
  const { jobId, freelancerId, amount } = req.validated.body;
  const job = await Job.findOne({ _id: jobId, client: req.user._id });

  if (!job) {
    throw new ApiError(404, "Job not found for this client");
  }

  const application = await Application.findOne({
    job: jobId,
    freelancer: freelancerId,
  });

  if (!application) {
    throw new ApiError(400, "The selected freelancer has not applied to this job");
  }

  if (amount <= 0) {
    throw new ApiError(400, "Payment amount must be greater than zero");
  }

  const order =
    razorpayClient &&
    (await razorpayClient.orders.create({
      amount: amount * 100,
      currency: "INR",
      receipt: `fh_${Date.now()}`,
    }));

  const payment = await Payment.create({
    client: req.user._id,
    freelancer: freelancerId,
    job: jobId,
    amount,
    razorpayOrderId: order?.id || `mock_order_${Date.now()}`,
    status: "created",
  });

  res.status(201).json({
    success: true,
    message: "Payment order created",
    data: {
      order: {
        id: payment.razorpayOrderId,
        amount: amount * 100,
        currency: "INR",
        key: env.razorpayKeyId || "rzp_test_mock",
      },
      payment,
    },
  });
});

const verifyPayment = asyncHandler(async (req, res) => {
  const { paymentId, orderId, signature } = req.validated.body;
  const payment = await Payment.findOne({
    razorpayOrderId: orderId,
    client: req.user._id,
  });

  if (!payment) {
    throw new ApiError(404, "Payment order not found");
  }

  const expectedSignature = crypto
    .createHmac("sha256", env.razorpayKeySecret || "mock_secret")
    .update(`${orderId}|${paymentId}`)
    .digest("hex");

  if (expectedSignature !== signature && env.razorpayKeySecret) {
    throw new ApiError(400, "Payment verification failed");
  }

  payment.razorpayPaymentId = paymentId;
  payment.razorpaySignature = signature;
  payment.status = "paid";
  await payment.save();

  await Application.findOneAndUpdate(
    {
      job: payment.job,
      freelancer: payment.freelancer,
    },
    { status: "accepted" }
  );

  await User.findByIdAndUpdate(payment.freelancer, {
    $inc: { walletBalance: payment.amount },
  });

  res.status(200).json({
    success: true,
    message: "Payment verified successfully",
    data: { payment },
  });
});

module.exports = { listPayments, createOrder, verifyPayment };
