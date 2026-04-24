'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import axios from 'axios';
import { Utensils, Send, Plus, Minus, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';

export default function CreateRecipe() {
  const router = useRouter();
  const { userInfo } = useSelector((state: RootState) => state.auth);
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [culturalStory, setCulturalStory] = useState('');
  const [state, setRegionState] = useState('');
  const [cuisineType, setCuisineType] = useState('');
  const [prepTime, setPrepTime] = useState(15);
  const [cookTime, setCookTime] = useState(30);
  
  const [ingredients, setIngredients] = useState([{ name: '', quantity: '' }]);
  const [steps, setSteps] = useState(['']);
  
  const [loading, setLoading] = useState(false);

  if (!userInfo) {
    return (
      <div className="flex flex-col justify-center items-center py-20 h-[60vh]">
        <Utensils className="w-16 h-16 text-zinc-300 mb-4" />
        <p className="text-xl font-semibold text-zinc-600 dark:text-zinc-400 mb-6">Please sign in to share a recipe.</p>
        <Link href="/login" className="px-6 py-3 rounded-full bg-orange-500 text-white font-bold shadow-lg hover:bg-orange-600 transition">
          Sign In
        </Link>
      </div>
    );
  }

  const handleIngredientChange = (index: number, field: string, value: string) => {
    const newIngredients = [...ingredients];
    newIngredients[index] = { ...newIngredients[index], [field]: value };
    setIngredients(newIngredients);
  };

  const handleStepChange = (index: number, value: string) => {
    const newSteps = [...steps];
    newSteps[index] = value;
    setSteps(newSteps);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      const { data } = await axios.post(
        'http://localhost:5000/api/recipes',
        { title, description, culturalStory, state, cuisineType, prepTime, cookTime, ingredients, steps },
        config
      );
      router.push(`/recipe/${data._id}`);
    } catch (error) {
      console.error(error);
      alert('Failed to post recipe');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="bg-white dark:bg-zinc-900 shadow-2xl rounded-3xl p-6 md:p-10 border border-zinc-100 dark:border-zinc-800">
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-8 flex items-center gap-4 text-zinc-900 dark:text-zinc-100">
          <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-2xl text-orange-600">
            <Utensils className="w-8 h-8" />
          </div>
          Share Your Masterpiece
        </h1>
        
        <form onSubmit={handleSubmit} className="space-y-10">
          {/* Basic Info */}
          <div className="space-y-6 bg-zinc-50 dark:bg-zinc-950 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800">
            <h2 className="text-xl font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-orange-500 text-white flex justify-center items-center text-sm">1</span> 
              Basic Details
            </h2>
            <div>
              <label className="block text-sm font-medium mb-2 dark:text-zinc-300">Recipe Title</label>
              <input required value={title} onChange={e => setTitle(e.target.value)} className="w-full px-4 py-3 rounded-xl border dark:bg-zinc-900 dark:border-zinc-700 focus:ring-2 focus:ring-orange-500 outline-none transition" placeholder="E.g., Authentic Punjabi Butter Chicken" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 dark:text-zinc-300">Short Description</label>
              <textarea required value={description} onChange={e => setDescription(e.target.value)} className="w-full px-4 py-3 rounded-xl border dark:bg-zinc-900 dark:border-zinc-700 focus:ring-2 focus:ring-orange-500 outline-none transition" rows={2} placeholder="Briefly describe what makes this dish special..." />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 dark:text-zinc-300">Cultural Story / Trivia (Optional)</label>
              <textarea value={culturalStory} onChange={e => setCulturalStory(e.target.value)} className="w-full px-4 py-3 rounded-xl border dark:bg-zinc-900 dark:border-zinc-700 focus:ring-2 focus:ring-orange-500 outline-none transition" rows={3} placeholder="Does this have a royal history or a festival connection?" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2 dark:text-zinc-300">Origin State</label>
                <input required value={state} onChange={e => setRegionState(e.target.value)} className="w-full px-4 py-3 rounded-xl border dark:bg-zinc-900 dark:border-zinc-700 focus:ring-2 focus:ring-orange-500 outline-none transition" placeholder="E.g., Punjab" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 dark:text-zinc-300">Cuisine Type</label>
                <input required value={cuisineType} onChange={e => setCuisineType(e.target.value)} className="w-full px-4 py-3 rounded-xl border dark:bg-zinc-900 dark:border-zinc-700 focus:ring-2 focus:ring-orange-500 outline-none transition" placeholder="E.g., North Indian" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 dark:text-zinc-300">Prep Time (mins)</label>
                <input type="number" required value={prepTime} onChange={e => setPrepTime(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border dark:bg-zinc-900 dark:border-zinc-700 focus:ring-2 focus:ring-orange-500 outline-none transition" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 dark:text-zinc-300">Cook Time (mins)</label>
                <input type="number" required value={cookTime} onChange={e => setCookTime(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border dark:bg-zinc-900 dark:border-zinc-700 focus:ring-2 focus:ring-orange-500 outline-none transition" />
              </div>
            </div>
          </div>

          {/* Ingredients */}
          <div className="space-y-4 bg-zinc-50 dark:bg-zinc-950 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800">
            <h2 className="text-xl font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-2 mb-4">
              <span className="w-6 h-6 rounded-full bg-orange-500 text-white flex justify-center items-center text-sm">2</span> 
              Ingredients
            </h2>
            {ingredients.map((ing, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <input 
                  value={ing.name} 
                  required
                  onChange={e => handleIngredientChange(idx, 'name', e.target.value)} 
                  className="flex-1 px-4 py-3 rounded-xl border dark:bg-zinc-900 dark:border-zinc-700 w-full" 
                  placeholder="E.g., Chicken Breast" 
                />
                <input 
                  value={ing.quantity} 
                  required
                  onChange={e => handleIngredientChange(idx, 'quantity', e.target.value)} 
                  className="w-full sm:w-1/3 px-4 py-3 rounded-xl border dark:bg-zinc-900 dark:border-zinc-700" 
                  placeholder="E.g., 500g" 
                />
                {ingredients.length > 1 && (
                  <button type="button" onClick={() => setIngredients(ingredients.filter((_, i) => i !== idx))} className="p-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition">
                    <Minus className="w-5 h-5" />
                  </button>
                )}
              </div>
            ))}
            <button type="button" onClick={() => setIngredients([...ingredients, { name: '', quantity: '' }])} className="flex items-center gap-2 text-orange-600 font-medium hover:text-orange-700 px-2 py-1">
              <Plus className="w-4 h-4" /> Add Ingredient
            </button>
          </div>

          {/* Steps */}
          <div className="space-y-4 bg-zinc-50 dark:bg-zinc-950 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800">
            <h2 className="text-xl font-bold text-zinc-800 dark:text-zinc-200 flex items-center gap-2 mb-4">
              <span className="w-6 h-6 rounded-full bg-orange-500 text-white flex justify-center items-center text-sm">3</span> 
              Instructions
            </h2>
            {steps.map((step, idx) => (
              <div key={idx} className="flex gap-4 items-start">
                <span className="w-8 h-8 rounded-lg bg-zinc-200 dark:bg-zinc-800 flex justify-center items-center font-bold text-zinc-600 mt-1 flex-shrink-0">
                  {idx + 1}
                </span>
                <textarea 
                  value={step} 
                  required
                  onChange={e => handleStepChange(idx, e.target.value)} 
                  className="flex-1 px-4 py-3 rounded-xl border dark:bg-zinc-900 dark:border-zinc-700 focus:ring-2 focus:ring-orange-500 outline-none transition" 
                  rows={2} 
                  placeholder={`Step ${idx + 1}...`} 
                />
                {steps.length > 1 && (
                  <button type="button" onClick={() => setSteps(steps.filter((_, i) => i !== idx))} className="p-3 mt-1 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition">
                    <Minus className="w-5 h-5" />
                  </button>
                )}
              </div>
            ))}
            <button type="button" onClick={() => setSteps([...steps, ''])} className="flex items-center gap-2 text-orange-600 font-medium hover:text-orange-700 px-2 py-1">
              <Plus className="w-4 h-4" /> Add Step
            </button>
          </div>

          <button type="submit" disabled={loading} className="w-full py-4 rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white text-lg font-bold shadow-xl shadow-orange-500/30 flex justify-center items-center gap-3 transition-all disabled:opacity-75">
            <Send className="w-6 h-6" /> {loading ? 'Publishing...' : 'Publish Recipe'}
          </button>
        </form>
      </div>
    </div>
  );
}
