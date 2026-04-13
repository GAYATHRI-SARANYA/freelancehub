const mongoose = require("mongoose");

const connectDatabase = require("../config/db");
const User = require("../modules/users/user.model");
const Job = require("../modules/jobs/job.model");
const Application = require("../modules/applications/application.model");

const run = async () => {
  await connectDatabase();
  await Promise.all([User.deleteMany({}), Job.deleteMany({}), Application.deleteMany({})]);

  const [client, freelancer] = await User.create([
    {
      name: "Aditi Rao",
      email: "client@freelancehub.dev",
      password: "password123",
      role: "client",
      company: "Nova Commerce",
      title: "Founder",
      bio: "Building an ecommerce analytics stack.",
    },
    {
      name: "Rahul Menon",
      email: "freelancer@freelancehub.dev",
      password: "password123",
      role: "freelancer",
      title: "Full Stack Developer",
      bio: "Freelancer focused on React, Node.js and ML integrations.",
      hourlyRate: 2200,
      skills: [
        { name: "React", level: "advanced" },
        { name: "Node.js", level: "advanced" },
        { name: "MongoDB", level: "advanced" },
      ],
    },
  ]);

  const jobs = await Job.create([
    {
      title: "Build AI-driven applicant dashboard",
      description:
        "Need a production-ready dashboard with React, Node.js, MongoDB and AI powered recommendations for internal recruiters.",
      budgetMin: 45000,
      budgetMax: 90000,
      duration: "6 weeks",
      category: "Web Development",
      experienceLevel: "expert",
      location: "Remote",
      skillsRequired: ["React", "Node.js", "MongoDB", "NLP"],
      client: client._id,
    },
    {
      title: "Razorpay escrow flow for marketplace",
      description:
        "Looking for a backend engineer to wire secure payments, order verification, payout handling and dashboard reporting for a service marketplace.",
      budgetMin: 30000,
      budgetMax: 65000,
      duration: "4 weeks",
      category: "Backend",
      experienceLevel: "intermediate",
      location: "Hybrid",
      skillsRequired: ["Express", "Razorpay", "APIs", "Security"],
      client: client._id,
    },
  ]);

  await Application.create({
    job: jobs[0]._id,
    freelancer: freelancer._id,
    proposalText:
      "I can deliver the dashboard, API integration, and AI workflow with a modular React + Node architecture and measurable rollout plan.",
    proposedBudget: 72000,
    estimatedDuration: "5 weeks",
    aiMatchScore: 0.91,
    extractedSkills: ["React", "Node.js", "MongoDB"],
  });

  console.log("Seed complete");
  await mongoose.connection.close();
};

run().catch(async (error) => {
  console.error(error);
  await mongoose.connection.close();
  process.exit(1);
});
