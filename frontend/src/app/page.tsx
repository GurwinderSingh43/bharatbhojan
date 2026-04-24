'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { Sparkles, Utensils, Map, Trophy, ArrowRight } from 'lucide-react';

export default function Home() {
  const [recipes, setRecipes] = useState<any[]>([]);

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/recipes');
        setRecipes(data.slice(0, 4));
      } catch (error) {
        console.error(error);
      }
    };
    fetchTrending();
  }, []);

  return (
    <div className="space-y-24 pb-12 w-full max-w-none bg-[#FFF6E9] dark:bg-[#0F172A] -mt-8 pt-8">
      {/* Hero Section */}
      <section className="relative py-32 sm:py-40 rounded-b-[2rem] sm:rounded-b-[4rem] overflow-hidden bg-[#1F7A63] dark:bg-[#0F172A] mx-[-1rem] sm:mx-[-1.5rem] lg:mx-[-2rem] px-4 shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1F7A63] to-[#FF7A00]/20 dark:from-[#0F172A] dark:to-[#1E293B] mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/aztec.png')] opacity-10"></div>
        <div className="relative max-w-5xl mx-auto text-center z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#FFFFFF]/20 dark:bg-[#1E293B]/80 border border-[#FFFFFF]/30 dark:border-[#94A3B8]/30 text-[#FFF6E9] dark:text-[#F8FAFC] text-sm font-bold mb-8 backdrop-blur-md shadow-lg">
            <Sparkles className="w-4 h-4 text-[#E6B566] dark:text-[#22C55E]" /> AI-Powered Culinary Journey
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-black text-[#FFFFFF] dark:text-[#F8FAFC] mb-8 leading-[1.1] tracking-tight drop-shadow-2xl">
            Taste the Authentic <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E6B566] via-[#FF7A00] to-[#E6B566] dark:from-[#F97316] dark:via-[#F97316] dark:to-[#E6B566]">
              Spirit of India
            </span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-[#FFFFFF]/90 dark:text-[#94A3B8] max-w-3xl mx-auto mb-12 font-medium leading-relaxed drop-shadow-md">
            Discover, cook, and share traditional recipes from every corner of India. Enhanced with smart features for the modern chef.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 w-full sm:w-auto">
            <Link href="/explore" className="px-8 py-4 rounded-2xl bg-[#FF7A00] dark:bg-[#F97316] hover:bg-[#FF7A00]/90 dark:hover:bg-[#F97316]/90 text-white font-bold text-lg shadow-2xl transition-all w-full sm:w-auto hover:-translate-y-1">
              Start Exploring
            </Link>
            <Link href="/create-recipe" className="px-8 py-4 rounded-2xl bg-[#1F7A63] dark:bg-[#22C55E] hover:bg-[#1F7A63]/90 dark:hover:bg-[#22C55E]/90 text-white font-bold text-lg shadow-2xl transition-all w-full sm:w-auto hover:-translate-y-1">
              Share a Recipe
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#1A1A1A] dark:text-[#F8FAFC] mb-6 tracking-tight">Why Bharat Bhojan?</h2>
          <p className="text-[#1A1A1A]/70 dark:text-[#94A3B8] text-lg md:text-xl max-w-2xl mx-auto">A unified platform celebrating India's rich culinary diversity with modern technology.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <Map className="w-8 h-8 text-[#1F7A63] dark:text-[#22C55E]"/>, title: "Regional Discovery", desc: "Filter by states and explore the hidden gems of local cuisines curated by natives." },
            { icon: <Sparkles className="w-8 h-8 text-[#FF7A00] dark:text-[#F97316]"/>, title: "Smart Replacements", desc: "AI-suggested ingredient alternatives based on availability and your dietary needs." },
            { icon: <Trophy className="w-8 h-8 text-[#E6B566] dark:text-[#E6B566]"/>, title: "Gamified Experience", desc: "Earn points, climb the leaderboard, and become a verified Master Chef in our community." }
          ].map((f, i) => (
            <div key={i} className="bg-[#FFFFFF] dark:bg-[#1E293B] p-8 rounded-[2rem] shadow-xl border border-black/5 dark:border-white/5 hover:-translate-y-2 transition-transform duration-500 group">
              <div className="w-16 h-16 rounded-2xl bg-[#FFF6E9] dark:bg-[#0F172A] mb-8 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                {f.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-[#1A1A1A] dark:text-[#F8FAFC] tracking-tight">{f.title}</h3>
              <p className="text-[#1A1A1A]/70 dark:text-[#94A3B8] leading-relaxed text-lg">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trending Section */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] dark:text-[#F8FAFC] mb-3 tracking-tight flex items-center gap-3">
              Trending Recipes <span className="text-2xl">🔥</span>
            </h2>
            <p className="text-[#1A1A1A]/70 dark:text-[#94A3B8] text-lg">What the community is cooking right now.</p>
          </div>
          <Link href="/explore" className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#1F7A63]/10 dark:bg-[#22C55E]/10 text-[#1F7A63] dark:text-[#22C55E] font-bold hover:bg-[#1F7A63]/20 dark:hover:bg-[#22C55E]/20 transition-colors">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">
          {recipes.map((r, i) => (
            <Link key={i} href={`/recipe/${r._id}`} className="group bg-[#FFFFFF] dark:bg-[#1E293B] rounded-[2rem] border border-black/5 dark:border-white/5 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 flex flex-col">
               <div className="h-56 bg-[#FFF6E9] dark:bg-[#0F172A] relative overflow-hidden">
                 <div className="absolute inset-0 flex items-center justify-center text-5xl opacity-50 bg-gradient-to-tr from-[#1F7A63]/10 to-[#FF7A00]/10 dark:from-[#22C55E]/10 dark:to-[#F97316]/10 group-hover:scale-110 transition-transform duration-700">🍲</div>
                 <div className="absolute top-4 right-4 bg-[#FFFFFF]/95 dark:bg-[#1E293B]/95 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-black text-[#FF7A00] dark:text-[#F97316] shadow-md tracking-wide uppercase">
                   {r.state}
                 </div>
               </div>
               <div className="p-6 flex-1 flex flex-col justify-between">
                 <div>
                   <h3 className="font-bold text-xl mb-3 text-[#1A1A1A] dark:text-[#F8FAFC] group-hover:text-[#FF7A00] dark:group-hover:text-[#F97316] transition-colors line-clamp-2 leading-tight">{r.title}</h3>
                 </div>
                 <div className="flex items-center gap-4 text-sm text-[#1A1A1A]/70 dark:text-[#94A3B8] font-bold mt-4 pt-4 border-t border-black/5 dark:border-white/5">
                   <span className="flex items-center gap-1.5 bg-[#FFF6E9] dark:bg-[#0F172A] px-2.5 py-1 rounded-md"><Utensils className="w-4 h-4 text-[#1F7A63] dark:text-[#22C55E]"/> {r.cuisineType}</span>
                   <span className="flex items-center gap-1.5 bg-[#E6B566]/10 text-[#E6B566] dark:text-[#E6B566] px-2.5 py-1 rounded-md">★ {r.ratings.toFixed(1)}</span>
                 </div>
               </div>
            </Link>
          ))}
          {recipes.length === 0 && (
             <div className="col-span-4 text-center py-20 text-[#1A1A1A]/50 bg-[#FFF6E9] dark:bg-[#0F172A] rounded-[2rem] border-2 border-dashed border-[#1A1A1A]/10 dark:border-[#F8FAFC]/10 flex flex-col items-center justify-center">
               <Utensils className="w-12 h-12 text-[#1A1A1A]/30 dark:text-[#F8FAFC]/30 mb-4" />
               <h3 className="text-xl font-bold text-[#1A1A1A] dark:text-[#F8FAFC] mb-2">No trending recipes yet</h3>
               <p className="mb-6">Be the first to share an authentic dish with the community!</p>
               <Link href="/create-recipe" className="px-6 py-2 rounded-full bg-[#FF7A00] dark:bg-[#F97316] text-[#FFFFFF] dark:text-[#F8FAFC] font-bold transition-colors">
                 Share Recipe
               </Link>
             </div>
          )}
        </div>
      </section>
    </div>
  );
}
