const { z } = require("zod");

const registerSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6),
    role: z.enum(["freelancer", "client"]),
    title: z.string().optional(),
    bio: z.string().optional(),
    company: z.string().optional(),
    hourlyRate: z.number().optional(),
    skills: z
      .array(
        z.object({
          name: z.string(),
          level: z.string().optional(),
        })
      )
      .optional(),
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional(),
});

const loginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(6),
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional(),
});

module.exports = { registerSchema, loginSchema };

