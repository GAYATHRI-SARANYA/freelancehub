const { z } = require("zod");

const recommendSchema = z.object({
  body: z.object({
    profile_text: z.string().min(5),
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional(),
});

const resumeSchema = z.object({
  body: z.object({
    resume_text: z.string().min(10),
    target_skills: z.array(z.string()).optional(),
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional(),
});

const proposalSchema = z.object({
  body: z.object({
    freelancer_name: z.string().min(2),
    job_title: z.string().min(2),
    job_description: z.string().min(10),
    freelancer_skills: z.array(z.string()).min(1),
    tone: z.string().optional(),
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional(),
});

const chatbotSchema = z.object({
  body: z.object({
    message: z.string().min(2),
    user_role: z.string().optional(),
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional(),
});

const fraudSchema = z.object({
  body: z.object({
    job_description: z.string().min(10),
    budget_min: z.number().min(0),
    budget_max: z.number().min(0),
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional(),
});

module.exports = { recommendSchema, resumeSchema, proposalSchema, chatbotSchema, fraudSchema };
