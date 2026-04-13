const asyncHandler = require("../../utils/asyncHandler");
const Job = require("../jobs/job.model");
const Application = require("../applications/application.model");
const Payment = require("../payments/payment.model");

const getSummary = asyncHandler(async (req, res) => {
  const isClient = req.user.role === "client";
  const clientJobs = isClient
    ? await Job.find({ client: req.user._id }).select("_id").sort({ createdAt: -1 }).lean()
    : [];
  const clientJobIds = clientJobs.map((job) => job._id);

  const [jobs, applications, payments] = await Promise.all([
    Job.find(isClient ? { client: req.user._id } : {}).sort({ createdAt: -1 }).limit(5),
    Application.find(isClient ? { job: { $in: clientJobIds } } : { freelancer: req.user._id })
      .populate("job", "title status budgetMin budgetMax")
      .sort({ createdAt: -1 })
      .limit(5),
    Payment.find(isClient ? { client: req.user._id } : { freelancer: req.user._id })
      .sort({ createdAt: -1 })
      .limit(5),
  ]);

  const metrics = {
    totalJobs: isClient ? await Job.countDocuments({ client: req.user._id }) : await Job.countDocuments({ status: "open" }),
    totalApplications: isClient
      ? await Application.countDocuments({ job: { $in: clientJobIds } })
      : await Application.countDocuments({ freelancer: req.user._id }),
    totalEarnings: payments
      .filter((payment) => payment.status === "paid")
      .reduce((sum, payment) => sum + payment.amount, 0),
    activeContracts: applications.filter((application) => application.status === "accepted").length,
    profileCompleteness: req.user.profileCompleteness,
  };

  res.status(200).json({
    success: true,
    data: {
      metrics,
      recentJobs: jobs,
      recentApplications: applications,
      recentPayments: payments,
    },
  });
});

module.exports = { getSummary };
