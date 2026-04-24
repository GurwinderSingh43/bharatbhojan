import { Request, Response } from 'express';
import Recipe from '../models/Recipe';
import { AuthRequest } from '../middleware/authMiddleware';

export const getRecipes = async (req: Request, res: Response): Promise<void> => {
  try {
    const keyword = req.query.keyword
      ? {
          title: {
            $regex: req.query.keyword as string,
            $options: 'i',
          },
        }
      : {};

    const stateFilter = req.query.state ? { state: req.query.state as string } : {};
    const cuisineFilter = req.query.cuisineType ? { cuisineType: req.query.cuisineType as string } : {};
    const festivalFilter = req.query.festival ? { festival: { $in: [req.query.festival as string] } } : {};

    const recipes = await Recipe.find({ ...keyword, ...stateFilter, ...cuisineFilter, ...festivalFilter })
      .populate('user', 'name avatar')
      .sort({ createdAt: -1 });

    res.json(recipes);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getRecipeById = async (req: Request, res: Response): Promise<void> => {
  try {
    const recipe = await Recipe.findById(req.params.id).populate('user', 'name avatar');
    if (recipe) {
      res.json(recipe);
    } else {
      res.status(404).json({ message: 'Recipe not found' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createRecipe = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const recipe = new Recipe({
      user: req.user?._id,
      title: req.body.title || 'Untitled Recipe',
      description: req.body.description || '',
      culturalStory: req.body.culturalStory || '',
      ingredients: req.body.ingredients || [],
      steps: req.body.steps || [],
      images: req.body.images || [],
      videoUrl: req.body.videoUrl || '',
      state: req.body.state || 'Unknown',
      cuisineType: req.body.cuisineType || 'Unknown',
      festival: req.body.festival || [],
      prepTime: req.body.prepTime || 0,
      cookTime: req.body.cookTime || 0,
    });

    const createdRecipe = await recipe.save();
    res.status(201).json(createdRecipe);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const updateRecipe = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (recipe) {
      if (recipe.user.toString() !== req.user?._id.toString() && req.user?.role !== 'admin') {
         res.status(403).json({ message: 'User not authorized to update this recipe' });
         return;
      }

      recipe.title = req.body.title || recipe.title;
      recipe.description = req.body.description || recipe.description;
      recipe.culturalStory = req.body.culturalStory || recipe.culturalStory;
      recipe.ingredients = req.body.ingredients || recipe.ingredients;
      recipe.steps = req.body.steps || recipe.steps;
      recipe.images = req.body.images || recipe.images;
      recipe.videoUrl = req.body.videoUrl || recipe.videoUrl;
      recipe.state = req.body.state || recipe.state;
      recipe.cuisineType = req.body.cuisineType || recipe.cuisineType;
      recipe.festival = req.body.festival || recipe.festival;
      recipe.prepTime = req.body.prepTime || recipe.prepTime;
      recipe.cookTime = req.body.cookTime || recipe.cookTime;

      const updatedRecipe = await recipe.save();
      res.json(updatedRecipe);
    } else {
      res.status(404).json({ message: 'Recipe not found' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteRecipe = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (recipe) {
       if (recipe.user.toString() !== req.user?._id.toString() && req.user?.role !== 'admin') {
         res.status(403).json({ message: 'User not authorized to delete this recipe' });
         return;
       }
      await recipe.deleteOne();
      res.json({ message: 'Recipe removed' });
    } else {
      res.status(404).json({ message: 'Recipe not found' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
