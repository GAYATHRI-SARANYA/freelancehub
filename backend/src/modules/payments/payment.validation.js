const { z } = require("zod");

const createOrderSchema = z.object({
  body: z.object({
    jobId: z.string().min(1),
    freelancerId: z.string().min(1),
    amount: z.number().min(100),
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional(),
});

const verifyPaymentSchema = z.object({
  body: z.object({
    paymentId: z.string().min(1),
    orderId: z.string().min(1),
    signature: z.string().min(1),
  }),
  params: z.object({}).optional(),
  query: z.object({}).optional(),
});

module.exports = { createOrderSchema, verifyPaymentSchema };

