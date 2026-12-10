import express from 'express';
import { loginLimiter, forgotPasswordLimiter } from '../middlewares/ratelimit.middleware.js';
import validate from '../middlewares/validate.middleware.js';
import { signUpSchema, loginSchema, forgotPasswordSchema, resetPasswordSchema } from '../utils/validator/user.validator.js';
import { signup, login, logout, forgotPassword, verifyOtp, resetPassword} from '../controllers/auth.controller.js';

const router = express.Router();

router.post('/signup', validate(signUpSchema), signup);
router.post('/login', loginLimiter, validate(loginSchema), login);
router.post('/forgot-password', forgotPasswordLimiter, validate(forgotPasswordSchema), forgotPassword);
router.post('/verify-otp', verifyOtp);
router.post('/reset-password', validate(resetPasswordSchema), resetPassword);
router.get('/logout', logout);

export default router;   