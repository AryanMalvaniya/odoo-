import express from 'express';
import { signup, login, requestOTP, verifyOTP, resetPassword } from '../controllers/auth.controller.js';
import { validate } from '../middleware/validate.middleware.js';
import { z } from 'zod';

const router = express.Router();

const signupSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6),
  }),
});

const loginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string(),
  }),
});

router.post('/signup', validate(signupSchema), signup);
router.post('/login', validate(loginSchema), login);
router.post('/otp/request', requestOTP);
router.post('/otp/verify', verifyOTP);
router.post('/password/reset', resetPassword);

export default router;
