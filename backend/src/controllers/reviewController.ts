import { Request, Response } from 'express';
import Review from '../models/Review';
import Recipe from '../models/Recipe';
import User from '../models/User';
import { AuthRequest } from '../middleware/authMiddleware';

export const addReview = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { rating, comment } = req.body;
    const recipeId = req.params.recipeId;
    
    const recipe = await Recipe.findById(recipeId);
    if (!recipe) {
      res.status(404).json({ message: 'Recipe not found' });
      return;
    }

    const alreadyReviewed = await Review.findOne({
      recipe: recipeId,
      user: req.user?._id
    } as any);

    if (alreadyReviewed) {
      res.status(400).json({ message: 'You have already reviewed this recipe' });
      return;
    }

    const review = await Review.create({
      user: req.user?._id,
      recipe: recipeId,
      rating: Number(rating),
      comment
    } as any);

    const allReviews = await Review.find({ recipe: recipeId } as any);
    recipe.numReviews = allReviews.length;
    recipe.ratings = allReviews.reduce((acc, item) => item.rating + acc, 0) / allReviews.length;
    await recipe.save();

    const user = await User.findById(req.user?._id);
    if (user) {
      user.points += 5; // 5 points per review for gamification
      await user.save();
    }

    res.status(201).json(review);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getRecipeReviews = async (req: Request, res: Response): Promise<void> => {
  try {
    const reviews = await Review.find({ recipe: req.params.recipeId } as any)
      .populate('user', 'name avatar points')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
