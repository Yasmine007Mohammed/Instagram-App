import express from 'express';
import authenticate from '../middlewares/auth.middleware.js';
import { getCurrentUser, suggestedUsers } from '../controllers/user.controller.js';


const router = express.Router();

router.use(authenticate);

router.get('/me', getCurrentUser);
router.get('/suggestions', suggestedUsers);

export default router;