import mongoose, { Document, Schema } from 'mongoose';

export interface IReview extends Document {
  user: mongoose.Schema.Types.ObjectId;
  recipe: mongoose.Schema.Types.ObjectId;
  rating: number;
  comment: string;
}

const reviewSchema = new Schema<IReview>(
  {
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    recipe: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Recipe' },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
  },
  { timestamps: true }
);

const Review = mongoose.model<IReview>('Review', reviewSchema);
export default Review;
