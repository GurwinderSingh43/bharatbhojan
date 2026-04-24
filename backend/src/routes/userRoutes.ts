import express from 'express';
import { registerUser, loginUser, getUserProfile, getLeaderboard, getShoppingList, updateShoppingList } from '../controllers/userController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', protect, getUserProfile);
router.get('/leaderboard', getLeaderboard);
router.route('/shopping-list').get(protect, getShoppingList).put(protect, updateShoppingList);

export default router;
