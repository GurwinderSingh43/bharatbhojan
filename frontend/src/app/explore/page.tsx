'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { Search, MapPin, Clock, Star, Users, Utensils } from 'lucide-react';

interface Recipe {
  _id: string;
  title: string;
  description: string;
  state: string;
  cuisineType: string;
  prepTime: number;
  cookTime: number;
  ratings: number;
  numReviews: number;
  images?: string[];
  user: {
    name: string;
  };
}

export default function ExplorePage() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [stateFilter, setStateFilter] = useState('');

  const fetchRecipes = async (keyword = '', state = '') => {
    setLoading(true);
    try {
      const { data } = await axios.get(`http://localhost:5000/api/recipes?keyword=${keyword}&state=${state}`);
      setRecipes(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes(search, stateFilter);
  }, [search, stateFilter]);

  return (
    <div className="w-full">
      <div className="bg-gradient-to-r from-orange-600 to-amber-500 -mt-8 pt-16 ring-1 ring-inset ring-white/10 pb-20 mb-12 px-4 shadow-inner relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/aztec.png')] opacity-10"></div>
        <div className="relative max-w-3xl mx-auto text-center z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Explore All Indian Recipes</h1>
          <p className="text-orange-100 text-lg mb-8 max-w-xl mx-auto">Browse 50+ authentic dishes from across India.</p>
          
          <div className="flex flex-col md:flex-row gap-4 bg-white/20 p-2 rounded-2xl backdrop-blur-md border border-white/30 shadow-2xl">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-200 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search recipes, ingredients..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white/10 text-white placeholder-orange-200 pl-12 pr-4 py-3 rounded-xl outline-none focus:bg-white/20 transition"
              />
            </div>
            <div className="relative w-full md:w-48">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-200 w-5 h-5" />
              <select 
                value={stateFilter} 
                onChange={(e) => setStateFilter(e.target.value)}
                className="w-full bg-white/10 text-white appearance-none pl-12 pr-4 py-3 rounded-xl outline-none cursor-pointer focus:bg-white/20 transition [&>option]:text-zinc-900"
              >
                <option value="">All States</option>
                <option value="Punjab">Punjab</option>
                <option value="Maharashtra">Maharashtra</option>
                <option value="Gujarat">Gujarat</option>
                <option value="Tamil Nadu">Tamil Nadu</option>
                <option value="Kerala">Kerala</option>
                <option value="West Bengal">West Bengal</option>
                <option value="Rajasthan">Rajasthan</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
          </div>
        ) : recipes.length === 0 ? (
          <div className="text-center py-20 text-zinc-500">
            <MapPin className="w-16 h-16 mx-auto mb-4 text-zinc-300" />
            <h3 className="text-2xl font-bold mb-2">No recipes found</h3>
            <p>Try adjusting your filters or be the first to share a recipe!</p>
            <Link href="/create-recipe" className="inline-block mt-6 px-6 py-2 bg-orange-100 text-orange-600 rounded-full font-semibold hover:bg-orange-200 transition">Create Recipe</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {recipes.map((recipe) => (
              <Link href={`/recipe/${recipe._id}`} key={recipe._id} className="group bg-white dark:bg-zinc-900 rounded-2xl shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-zinc-100 dark:border-zinc-800 overflow-hidden flex flex-col">
                <div className="h-48 bg-zinc-200 dark:bg-zinc-800 relative overflow-hidden flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: recipe.images?.length ? `url(${recipe.images[0]})` : 'none' }}>
                  {!recipe.images?.length && (
                    <div className="absolute inset-0 bg-gradient-to-tr from-amber-200 to-orange-100 dark:from-zinc-800 dark:to-zinc-700 group-hover:scale-105 transition duration-500"></div>
                  )}
                  {!recipe.images?.length && (
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                      <span className="text-4xl opacity-50">🍲</span>
                    </div>
                  )}
                  <div className="absolute top-4 right-4 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-orange-600 shadow-sm">
                    {recipe.state}
                  </div>
                </div>
                
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-1 group-hover:text-orange-500 transition line-clamp-1">{recipe.title}</h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4 line-clamp-2">{recipe.description}</p>
                  
                  <div className="mt-auto grid grid-cols-2 gap-4 text-xs font-medium text-zinc-600 dark:text-zinc-400 pb-4 border-b border-zinc-100 dark:border-zinc-800 mb-4">
                    <div className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-orange-400"/> {recipe.prepTime + recipe.cookTime} mins</div>
                    <div className="flex items-center gap-1.5"><Utensils className="w-4 h-4 text-orange-400"/> {recipe.cuisineType}</div>
                  </div>
                  
                  <div className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-2">
                       <div className="w-6 h-6 rounded-full bg-gradient-to-r from-orange-400 to-amber-500 flex items-center justify-center text-white text-[10px] font-bold">
                         {recipe.user.name.charAt(0)}
                       </div>
                       <span className="text-zinc-700 dark:text-zinc-300 font-medium truncate w-24">{recipe.user.name}</span>
                    </div>
                    <div className="flex items-center gap-1 font-bold text-zinc-800 dark:text-zinc-200">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500" /> {recipe.ratings}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
