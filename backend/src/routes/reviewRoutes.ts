import express from 'express';
import { addReview, getRecipeReviews } from '../controllers/reviewController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.route('/:recipeId')
  .get(getRecipeReviews)
  .post(protect, addReview);

export default router;
