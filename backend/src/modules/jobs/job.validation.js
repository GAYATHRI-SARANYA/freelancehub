const { z } = require("zod");

const createJobSchema = z.object({
  body: z.object({
    title: z.string().min(3),
    description: z.string().min(20),
    budgetMin: z.number().min(1),
    budgetMax: z.number().min(1),
    duration: z.string().optional(),
    category: z.string().optional(),
    experienceLevel: z.string().optional(),
    location: z.string().optional(),
    skillsRequired: z.array(z.string()).default([]),
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional(),
});

module.exports = { createJobSchema };

