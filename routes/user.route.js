import express from 'express';
import authenticate from '../middlewares/auth.middleware.js';
import { getCurrentUser } from '../controllers/user.controller.js';


const router = express.Router();
router.get('/profile', authenticate, getCurrentUser)

export default router;