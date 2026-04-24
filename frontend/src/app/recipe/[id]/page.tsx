'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store';
import { Clock, Utensils, MapPin, Star, User, ShoppingCart, MessageSquare, Send } from 'lucide-react';
import Link from 'next/link';

export default function RecipeDetail() {
  const { id } = useParams();
  const { userInfo } = useSelector((state: RootState) => state.auth);
  
  const [recipe, setRecipe] = useState<any>(null);
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewError, setReviewError] = useState('');
  const [addingToList, setAddingToList] = useState(false);

  const fetchRecipeAndReviews = async () => {
    try {
      const [recipeRes, reviewRes] = await Promise.all([
        axios.get(`http://localhost:5000/api/recipes/${id}`),
        axios.get(`http://localhost:5000/api/reviews/${id}`)
      ]);
      setRecipe(recipeRes.data);
      setReviews(reviewRes.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchRecipeAndReviews();
  }, [id]);

  const handleAddToShoppingList = async () => {
    if (!userInfo) return alert('Please login to use the shopping list.');
    setAddingToList(true);
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      const { data: currentList } = await axios.get('http://localhost:5000/api/users/shopping-list', config);
      const updatedList = [...currentList, ...recipe.ingredients];
      await axios.put('http://localhost:5000/api/users/shopping-list', { ingredients: updatedList }, config);
      alert('Added to Shopping List successfully!');
    } catch (error) {
      console.error(error);
    } finally {
      setAddingToList(false);
    }
  };

  const submitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInfo) return;
    try {
      setReviewError('');
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      await axios.post(`http://localhost:5000/api/reviews/${id}`, { rating, comment }, config);
      setComment('');
      fetchRecipeAndReviews();
    } catch (error: any) {
      setReviewError(error.response?.data?.message || 'Failed to submit review');
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center py-40 h-[60vh]">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-4 border-orange-200 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-orange-500 rounded-full border-t-transparent animate-spin"></div>
      </div>
    </div>
  );
  
  if (!recipe) return (
    <div className="text-center py-40 text-zinc-500 h-[60vh] flex flex-col justify-center items-center">
      <Utensils className="w-20 h-20 mb-4 opacity-20" />
      <h2 className="text-3xl font-bold text-zinc-800 dark:text-zinc-200">Recipe Not Found</h2>
      <p className="mt-2 text-zinc-400">The culinary masterpiece you are looking for might have been moved.</p>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto py-8">
      {/* Hero Section */}
      <div className="bg-white dark:bg-zinc-900 rounded-[2rem] overflow-hidden shadow-2xl border border-zinc-100 dark:border-zinc-800 mb-12 relative group">
        <div className="h-72 sm:h-96 md:h-[32rem] bg-zinc-200 dark:bg-zinc-800 relative overflow-hidden flex justify-center items-center bg-cover bg-center" style={{ backgroundImage: recipe.images?.length ? `url(${recipe.images[0]})` : 'none' }}>
          {!recipe.images?.length && (
            <>
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-700 to-orange-500 opacity-60 mix-blend-multiply group-hover:scale-105 transition duration-700"></div>
              <Utensils className="w-32 h-32 opacity-20 text-white z-10 relative" />
            </>
          )}
          <div className="absolute inset-0 bg-black/40"></div>
          
          <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-8 md:p-14 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
              <div className="flex flex-wrap gap-3 mb-6">
                 <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/20 backdrop-blur-md border border-orange-500/50 text-orange-50 text-sm font-bold shadow-lg">
                   <MapPin className="w-4 h-4" /> {recipe.state} • {recipe.cuisineType}
                 </div>
                 {recipe.festival && recipe.festival.length > 0 && (
                   <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/20 backdrop-blur-md border border-pink-500/50 text-pink-50 text-sm font-bold shadow-lg">
                     🪔 {recipe.festival.join(', ')}
                   </div>
                 )}
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6 leading-tight drop-shadow-lg">{recipe.title}</h1>
              <p className="text-zinc-300 text-lg md:text-xl font-medium max-w-3xl mb-8 leading-relaxed line-clamp-2">{recipe.description}</p>
              
              <div className="flex flex-wrap items-center gap-8 text-white font-medium">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
                    <User className="w-5 h-5"/>
                  </div>
                  <div>
                    <span className="block text-xs text-zinc-400 uppercase tracking-wider">Chef</span>
                    <span>{recipe.user?.name || 'Anonymous'}</span>
                  </div>
                </div>
                
                <div className="w-px h-10 bg-white/20 hidden sm:block"></div>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
                     <Star className="w-5 h-5 text-amber-400 fill-amber-400"/>
                  </div>
                  <div>
                    <span className="block text-xs text-zinc-400 uppercase tracking-wider">Reviews</span>
                    <span>{recipe.ratings.toFixed(1)} / 5 ({recipe.numReviews})</span>
                  </div>
                </div>
              </div>
           </div>
        </div>
        
        {/* Quick Stats Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-zinc-200 dark:divide-zinc-800 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/80 backdrop-blur-sm">
          <div className="p-6 flex flex-col items-center justify-center">
            <span className="flex items-center gap-2 text-sm text-zinc-500 uppercase tracking-wide font-bold mb-2">
              <Clock className="w-4 h-4" /> Prep Time
            </span>
            <span className="font-extrabold text-2xl text-zinc-900 dark:text-white">{recipe.prepTime} <span className="text-base font-medium text-zinc-400">mins</span></span>
          </div>
          <div className="p-6 flex flex-col items-center justify-center">
            <span className="flex items-center gap-2 text-sm text-zinc-500 uppercase tracking-wide font-bold mb-2">
              <Clock className="w-4 h-4" /> Cook Time
            </span>
            <span className="font-extrabold text-2xl text-zinc-900 dark:text-white">{recipe.cookTime} <span className="text-base font-medium text-zinc-400">mins</span></span>
          </div>
          <div className="p-6 flex flex-col items-center justify-center">
            <span className="flex items-center gap-2 text-sm text-zinc-500 uppercase tracking-wide font-bold mb-2">
              <Utensils className="w-4 h-4" /> Ingredients
            </span>
            <span className="font-extrabold text-2xl text-zinc-900 dark:text-white">{recipe.ingredients?.length || 0} <span className="text-base font-medium text-zinc-400">items</span></span>
          </div>
          <div className="p-6 flex flex-col items-center justify-center">
            <span className="flex items-center gap-2 text-sm text-zinc-500 uppercase tracking-wide font-bold mb-2">
              <div className="w-4 h-4 border-2 border-zinc-500 rounded-sm"></div> Steps
            </span>
            <span className="font-extrabold text-2xl text-zinc-900 dark:text-white">{recipe.steps?.length || 0} <span className="text-base font-medium text-zinc-400">steps</span></span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 md:mb-32">
        {/* Left Column: Ingredients */}
        <div className="lg:col-span-4 space-y-10">
          {recipe.culturalStory && (
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/20 dark:to-amber-950/10 p-8 rounded-3xl border border-orange-100 dark:border-orange-900/30 relative overflow-hidden">
              <MapPin className="absolute -right-4 -bottom-4 w-32 h-32 text-orange-500/5 rotate-12" />
              <h3 className="text-lg font-black text-orange-800 dark:text-orange-400 mb-4 flex items-center gap-3 uppercase tracking-widest">
                 Cultural Story
              </h3>
              <p className="text-orange-900/90 dark:text-orange-200/80 text-base leading-loose italic relative z-10">{recipe.culturalStory}</p>
            </div>
          )}
          
          <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl shadow-lg border border-zinc-100 dark:border-zinc-800">
            <h3 className="text-2xl font-black mb-8 dark:text-white flex items-center gap-3">
               Ingredients
            </h3>
            <ul className="space-y-4 mb-8">
              {recipe.ingredients.map((ing: any, idx: number) => (
                <li key={idx} className="group flex justify-between items-center p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-transparent hover:border-orange-200 dark:hover:border-zinc-700 transition-colors">
                  <span className="font-bold text-zinc-700 dark:text-zinc-300">{ing.name}</span>
                  <span className="text-sm font-extrabold text-orange-600 dark:text-orange-400 bg-orange-100 dark:bg-orange-900/40 px-4 py-1.5 rounded-full shadow-sm">{ing.quantity}</span>
                </li>
              ))}
            </ul>
             <button 
               onClick={handleAddToShoppingList}
               disabled={addingToList}
               className="w-full py-4 flex items-center justify-center gap-2 rounded-xl bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-500 font-bold text-sm tracking-wide uppercase hover:bg-orange-100 dark:hover:bg-orange-900/40 transition-colors disabled:opacity-50"
             >
               <ShoppingCart className="w-5 h-5" /> 
               {addingToList ? 'Adding...' : 'Add to Shopping List'}
             </button>
          </div>
        </div>

        {/* Right Column: Instructions */}
        <div className="lg:col-span-8">
          <h3 className="text-3xl font-black mb-10 dark:text-white flex items-center gap-4">
             Method of Preparation
          </h3>
          <div className="space-y-12">
            {recipe.steps.map((step: string, idx: number) => (
              <div key={idx} className="flex gap-6 group">
                <div className="flex flex-col items-center">
                  <span className="w-14 h-14 rounded-2xl bg-white dark:bg-zinc-900 shadow-md border border-zinc-100 dark:border-zinc-700 text-orange-600 flex justify-center items-center font-black text-xl flex-shrink-0 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                    {idx + 1}
                  </span>
                  {idx !== recipe.steps.length - 1 && (
                    <div className="w-1 h-full bg-zinc-100 dark:bg-zinc-800 my-4 rounded"></div>
                  )}
                </div>
                <div className="pt-3 pb-8 flex-1">
                  <p className="text-xl text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium">{step}</p>
                </div>
              </div>
            ))}
          </div>
          
          {recipe.videoUrl && (
             <div className="mt-16">
                 <h3 className="text-3xl font-black mb-10 dark:text-white flex items-center gap-4">
                     Video Tutorial
                 </h3>
                 <div className="w-full aspect-video rounded-3xl overflow-hidden shadow-xl border border-zinc-100 dark:border-zinc-800 relative z-10">
                    <iframe 
                      width="100%" 
                      height="100%" 
                      src={recipe.videoUrl.replace("watch?v=", "embed/")} 
                      title="YouTube video player" 
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                      allowFullScreen 
                      className="border-none bg-zinc-900"
                    ></iframe>
                 </div>
             </div>
          )}
        </div>
      </div>

      {/* Reviews Section */}
      <div className="max-w-4xl mx-auto pt-16 border-t border-zinc-200 dark:border-zinc-800">
        <h2 className="text-3xl font-black mb-12 dark:text-white flex items-center gap-3">
          <MessageSquare className="w-8 h-8 text-orange-500" /> Community Reviews
        </h2>

        {userInfo ? (
          <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl shadow-xl border border-zinc-100 dark:border-zinc-800 mb-12">
            <h3 className="text-xl font-bold mb-6 dark:text-white">Leave a Review</h3>
            {reviewError && <div className="bg-red-50 text-red-600 p-3 rounded-xl mb-6 font-medium text-sm">{reviewError}</div>}
            
            <form onSubmit={submitReview}>
              <div className="mb-6 flex items-center gap-4">
                <label className="font-bold dark:text-zinc-300">Rating:</label>
                <div className="flex gap-2 bg-zinc-50 dark:bg-zinc-950 p-2 rounded-xl">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button 
                      key={star} 
                      type="button" 
                      onClick={() => setRating(star)}
                      className={`transition-transform hover:scale-110 ${star <= rating ? 'text-amber-500' : 'text-zinc-300 dark:text-zinc-600'}`}
                    >
                      <Star className={`w-8 h-8 ${star <= rating ? 'fill-amber-500' : ''}`} />
                    </button>
                  ))}
                </div>
              </div>
              <div className="mb-6">
                <textarea 
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full px-5 py-4 rounded-2xl border dark:bg-zinc-950 dark:border-zinc-800 focus:ring-2 focus:ring-orange-500 outline-none transition resize-none"
                  rows={4}
                  placeholder="Share your culinary experience with this recipe!"
                />
              </div>
              <button type="submit" className="px-8 py-3 rounded-xl bg-orange-500 text-white font-bold hover:bg-orange-600 transition shadow-lg shadow-orange-500/20 flex items-center gap-2">
                <Send className="w-5 h-5"/> Post Review
              </button>
            </form>
          </div>
        ) : (
          <div className="bg-orange-50 dark:bg-orange-900/10 p-8 rounded-3xl border border-orange-100 dark:border-orange-900/20 mb-12 text-center">
            <h3 className="text-xl font-bold text-orange-800 dark:text-orange-400 mb-2">Want to leave a review?</h3>
            <p className="text-orange-900/70 dark:text-orange-300/70 mb-6">Join our community and earn points for sharing your feedback.</p>
            <Link href="/login" className="inline-block px-8 py-3 rounded-full bg-orange-500 text-white font-bold hover:bg-orange-600 transition shadow-md">
              Sign In to Review
            </Link>
          </div>
        )}

        <div className="space-y-6">
          {reviews.length === 0 ? (
            <div className="text-center py-12 text-zinc-500 dark:text-zinc-400 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-3xl">
              <Star className="w-12 h-12 text-zinc-300 dark:text-zinc-700 mx-auto mb-4" />
              <p className="font-medium">No reviews yet. Be the first to share your thoughts!</p>
            </div>
          ) : (
             reviews.map((review) => (
                <div key={review._id} className="bg-white dark:bg-zinc-900 p-6 sm:p-8 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row gap-6">
                   <div className="flex-shrink-0 flex sm:flex-col items-center gap-4 text-center sm:w-32">
                     <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 text-white flex items-center justify-center font-bold text-xl shadow-inner">
                       {review.user?.name?.charAt(0) || 'U'}
                     </div>
                     <div>
                       <div className="font-bold text-zinc-800 dark:text-zinc-200 line-clamp-1">{review.user?.name || 'Anonymous'}</div>
                       <div className="text-xs text-orange-500 font-bold mt-1 uppercase tracking-wider">{review.user?.points || 0} pts</div>
                     </div>
                   </div>
                   <div className="w-px bg-zinc-100 dark:bg-zinc-800 hidden sm:block"></div>
                   <div className="flex-1">
                     <div className="flex items-center gap-2 mb-3 bg-amber-50 dark:bg-amber-900/20 px-3 py-1 rounded-lg w-max border border-amber-100 dark:border-amber-900/30">
                       {[...Array(5)].map((_, i) => (
                         <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-amber-500 text-amber-500' : 'text-zinc-300 dark:text-zinc-700'}`} />
                       ))}
                     </div>
                     <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium">"{review.comment}"</p>
                     <p className="text-xs text-zinc-400 font-medium mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                       {new Date(review.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                     </p>
                   </div>
                </div>
             ))
          )}
        </div>
      </div>
    </div>
  );
}
