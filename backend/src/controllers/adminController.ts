import { Request, Response } from 'express';
import User from '../models/User';
import Recipe from '../models/Recipe';
import Review from '../models/Review';

export const getSystemStats = async (req: Request, res: Response): Promise<void> => {
  try {
    const totalUsers = await User.countDocuments();
    const totalRecipes = await Recipe.countDocuments();
    const totalReviews = await Review.countDocuments();
    const recentUsers = await User.find().sort({ createdAt: -1 }).limit(5).select('-password');
    const recentRecipes = await Recipe.find().sort({ createdAt: -1 }).limit(5).populate('user', 'name');

    res.json({
      totalUsers,
      totalRecipes,
      totalReviews,
      recentUsers,
      recentRecipes,
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const users = await User.find({}).select('-password');
    res.json(users);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User removed' });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllRecipes = async (req: Request, res: Response): Promise<void> => {
  try {
    const recipes = await Recipe.find({}).populate('user', 'name');
    res.json(recipes);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteRecipe = async (req: Request, res: Response): Promise<void> => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) {
      res.status(404).json({ message: 'Recipe not found' });
      return;
    }
    await Recipe.findByIdAndDelete(req.params.id);
    res.json({ message: 'Recipe removed' });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
