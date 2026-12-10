import asyncHandler from 'express-async-handler';
import User from '../models/user.model.js';
export const getCurrentUser = asyncHandler(async (req, res) => {
    const userId = req.user.id;
    const user = await User.findById(userId).select('-password');
    if(!user){
        res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({ user });
});

export const suggestedUsers = asyncHandler(async (req, res) => {
    const users = await User.find({
        _id: { $ne: req.user.id }
    }).select('-password');
    return res.status(200).json({ users });
});