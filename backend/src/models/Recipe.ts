import mongoose, { Document, Schema } from 'mongoose';

export interface IIngredient {
  name: string;
  quantity: string;
}

export interface IRecipe extends Document {
  user: mongoose.Schema.Types.ObjectId;
  title: string;
  description: string;
  culturalStory?: string;
  ingredients: IIngredient[];
  steps: string[];
  images: string[];
  videoUrl?: string;
  state: string;
  cuisineType: string;
  festival?: string[];
  prepTime: number; // in minutes
  cookTime: number; // in minutes
  ratings: number;
  numReviews: number;
}

const recipeSchema = new Schema<IRecipe>(
  {
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    title: { type: String, required: true },
    description: { type: String, required: true },
    culturalStory: { type: String },
    ingredients: [
      {
        name: { type: String, required: true },
        quantity: { type: String, required: true },
      },
    ],
    steps: [{ type: String, required: true }],
    images: [{ type: String }],
    videoUrl: { type: String },
    state: { type: String, required: true },
    cuisineType: { type: String, required: true },
    festival: [{ type: String }],
    prepTime: { type: Number, required: true },
    cookTime: { type: Number, required: true },
    ratings: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Recipe = mongoose.model<IRecipe>('Recipe', recipeSchema);
export default Recipe;
