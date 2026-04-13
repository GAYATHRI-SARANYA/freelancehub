const User = require("../users/user.model");
const ApiError = require("../../utils/ApiError");
const asyncHandler = require("../../utils/asyncHandler");
const { signToken } = require("../../utils/token");
const { getProfileCompleteness } = require("../../utils/profile");

const sanitizeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  title: user.title,
  bio: user.bio,
  skills: user.skills,
  company: user.company,
  hourlyRate: user.hourlyRate,
  walletBalance: user.walletBalance,
  profileCompleteness: user.profileCompleteness,
  isVerified: user.isVerified,
  createdAt: user.createdAt,
});

const register = asyncHandler(async (req, res) => {
  const payload = req.validated.body;
  const existingUser = await User.findOne({ email: payload.email });

  if (existingUser) {
    throw new ApiError(409, "An account with this email already exists");
  }

  const user = await User.create({
    ...payload,
    profileCompleteness: getProfileCompleteness(payload),
  });
  const token = signToken({ userId: user._id, role: user.role });

  res.status(201).json({
    success: true,
    message: "Account created successfully",
    data: { token, user: sanitizeUser(user) },
  });
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.validated.body;
  const user = await User.findOne({ email }).select("+password");

  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, "Invalid email or password");
  }

  const token = signToken({ userId: user._id, role: user.role });

  res.status(200).json({
    success: true,
    message: "Login successful",
    data: { token, user: sanitizeUser(user) },
  });
});

const me = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    data: { user: sanitizeUser(req.user) },
  });
});

module.exports = { register, login, me, sanitizeUser };
