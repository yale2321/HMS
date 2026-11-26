const { z } = require('zod');

const createPatientSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(6),
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    phone: z.string().optional(),
    dob: z.string(), // ISO Date string
    gender: z.enum(['MALE', 'FEMALE', 'OTHER']),
    bloodGroup: z.string().optional(),
    address: z.string().optional(),
  }),
});

module.exports = { createPatientSchema };