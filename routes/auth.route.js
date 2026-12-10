import express from 'express';
import { forgotPasswordLimiter } from '../middlewares/ratelimit.middleware.js';
import authenticate from '../middlewares/validate.middleware.js';
import { signUpSchema, loginSchema, forgotPasswordSchema, resetPasswordSchema } from '../utils/validator/user.validator.js';
import { signup, login, logout, forgotPassword, verifyOtp, resetPassword} from '../controllers/auth.controller.js';

const router = express.Router();

router.post('/signup', authenticate(signUpSchema), signup);
router.post('/login', authenticate(loginSchema), login);
router.post('/forgot-password', forgotPasswordLimiter, authenticate(forgotPasswordSchema), forgotPassword);
router.post('/verify-otp', verifyOtp);
router.post('/reset-password', authenticate(resetPasswordSchema), resetPassword);
router.get('/logout', logout);

export default router;   