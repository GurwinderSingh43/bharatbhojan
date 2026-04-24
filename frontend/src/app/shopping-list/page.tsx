'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { ShoppingCart, CheckCircle2, Circle, Trash2, Printer } from 'lucide-react';
import Link from 'next/link';

interface Ingredient {
  name: string;
  quantity: string;
  checked?: boolean;
}

export default function ShoppingListPage() {
  const { userInfo } = useSelector((state: RootState) => state.auth);
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userInfo) {
      setLoading(false);
      return;
    }
    const fetchList = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        const { data } = await axios.get('http://localhost:5000/api/users/shopping-list', config);
        setIngredients(data.map((i: any) => ({ ...i, checked: false })));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchList();
  }, [userInfo]);

  const toggleCheck = (index: number) => {
    const newList = [...ingredients];
    newList[index].checked = !newList[index].checked;
    setIngredients(newList);
  };

  const removeIngredient = async (index: number) => {
    const newList = ingredients.filter((_, i) => i !== index);
    setIngredients(newList);
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo?.token}` } };
      await axios.put('http://localhost:5000/api/users/shopping-list', { ingredients: newList }, config);
    } catch (error) {
    }
  };

  const clearList = async () => {
    setIngredients([]);
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo?.token}` } };
      await axios.put('http://localhost:5000/api/users/shopping-list', { ingredients: [] }, config);
    } catch (error) {
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center py-40 h-[60vh]">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
    </div>
  );

  if (!userInfo) return (
    <div className="text-center py-40 text-zinc-500 h-[60vh] flex flex-col justify-center items-center">
      <ShoppingCart className="w-20 h-20 mb-6 opacity-20" />
      <h2 className="text-3xl font-bold text-zinc-800 dark:text-zinc-200 mb-4">Your Shopping List</h2>
      <p className="mb-8">Please sign in to view and save your ingredients across devices.</p>
      <Link href="/login" className="px-8 py-3 rounded-full bg-orange-500 text-white font-bold shadow-lg hover:bg-orange-600 transition">
        Sign In
      </Link>
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto py-12 px-4">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white flex items-center gap-4">
          <div className="p-3 bg-orange-100 dark:bg-orange-900/30 text-orange-600 rounded-2xl shadow-sm">
            <ShoppingCart className="w-8 h-8" />
          </div>
          Smart Grocery
        </h1>
        <div className="flex gap-4 w-full sm:w-auto">
          <button onClick={() => window.print()} className="flex-1 sm:flex-none flex justify-center items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-700 shadow-sm transition">
            <Printer className="w-4 h-4" /> Print
          </button>
          <button onClick={clearList} className="flex-1 sm:flex-none flex justify-center items-center gap-2 px-4 py-2.5 rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-900/20 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/40 shadow-sm transition">
            <Trash2 className="w-4 h-4" /> Clear All
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 shadow-2xl rounded-3xl border border-zinc-200/50 dark:border-zinc-800 p-6 sm:p-10 relative print:shadow-none print:border-none">
        <div className="absolute top-0 right-0 w-full h-8 bg-zinc-100 dark:bg-zinc-800/80 rounded-t-3xl border-b border-zinc-200 dark:border-zinc-700"></div>
        
        {ingredients.length === 0 ? (
          <div className="text-center py-20 mt-8">
            <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-zinc-300 dark:text-zinc-700" />
            <p className="text-xl font-medium text-zinc-500 dark:text-zinc-400">Your list is completely empty.</p>
            <p className="mt-2 text-zinc-400">Explore recipes to add items here.</p>
            <Link href="/explore" className="inline-block mt-8 px-8 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold shadow-lg shadow-orange-500/30 hover:shadow-xl hover:-translate-y-1 transition-all">
              Discover Recipes
            </Link>
          </div>
        ) : (
          <ul className="space-y-4 mt-8">
            {ingredients.map((ing, idx) => (
              <li 
                key={idx} 
                className={`flex justify-between items-center p-4 rounded-2xl border transition-all duration-300 ${ing.checked ? 'bg-zinc-50 dark:bg-zinc-800/30 border-zinc-200 dark:border-zinc-800 opacity-60' : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700 shadow-sm hover:shadow-md'}`}
              >
                <div className="flex items-center gap-4 cursor-pointer" onClick={() => toggleCheck(idx)}>
                  <button className={`text-${ing.checked ? 'orange-500' : 'zinc-300'} hover:text-orange-400 transition`}>
                    {ing.checked ? <CheckCircle2 className="w-7 h-7" /> : <Circle className="w-7 h-7" />}
                  </button>
                  <span className={`text-lg font-bold transition-all ${ing.checked ? 'text-zinc-400 line-through' : 'text-zinc-800 dark:text-zinc-100'}`}>
                    {ing.name}
                  </span>
                </div>
                <div className="flex items-center gap-6">
                  <span className={`px-4 py-1.5 rounded-full font-bold text-sm ${ing.checked ? 'bg-zinc-100 text-zinc-400 dark:bg-zinc-800' : 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400'}`}>
                    {ing.quantity}
                  </span>
                  <button onClick={() => removeIngredient(idx)} className="text-zinc-300 hover:text-red-500 transition p-2 print:hidden">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
