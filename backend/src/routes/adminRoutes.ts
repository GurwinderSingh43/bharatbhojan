import express from 'express';
import { getSystemStats, getAllUsers, deleteUser, getAllRecipes, deleteRecipe } from '../controllers/adminController';
import { protect, admin } from '../middleware/authMiddleware';

const router = express.Router();

router.route('/stats').get(protect, admin, getSystemStats);
router.route('/users').get(protect, admin, getAllUsers);
router.route('/users/:id').delete(protect, admin, deleteUser);
router.route('/recipes').get(protect, admin, getAllRecipes);
router.route('/recipes/:id').delete(protect, admin, deleteRecipe);

export default router;
