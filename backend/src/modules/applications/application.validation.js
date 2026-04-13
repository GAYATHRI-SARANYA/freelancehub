const { z } = require("zod");

const createApplicationSchema = z.object({
  body: z.object({
    jobId: z.string().min(1),
    proposalText: z.string().min(20),
    proposedBudget: z.number().min(1),
    estimatedDuration: z.string().optional(),
    contactEmail: z.string().email(),
    contactPhone: z.string().min(10).max(20),
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional(),
});

const updateApplicationStatusSchema = z.object({
  body: z.object({
    status: z.enum(["accepted", "rejected"]),
  }),
  params: z.object({
    id: z.string().min(1),
  }),
  query: z.object({}).optional(),
});

module.exports = { createApplicationSchema, updateApplicationStatusSchema };
