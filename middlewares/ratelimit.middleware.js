import rateLimit from 'express-rate-limit';

export const loginLimiter = rateLimit({
    windowMs : 15 * 60 * 1000, // 15 minutes
    max : 10, // limit each IP to 10 requests per windowMs
    message : 'Too many login attempts, please try again after 15 minutes'  
})
export const forgotPasswordLimiter = rateLimit({
    windowMs : 15 * 60 * 1000, // 15 minutes
    max : 5, // limit each IP to 5 requests per windowMs
    message : 'Too many requests, please try again after 15 minutes'
});