'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { Clock, Star, Utensils } from 'lucide-react';

export default function FestivalPage() {
    const [festivalData, setFestivalData] = useState<Record<string, any[]>>({});
    const [loading, setLoading] = useState(true);

    const festivals = ["Diwali", "Holi", "Eid", "Onam"];
    
    const descriptions: Record<string, string> = {
        "Diwali": "Light up your festivals with these rich, sweet, and savory traditional delights.",
        "Holi": "Colorful dishes for a colorful festival! Enjoy these sweet and spicy street food and main courses.",
        "Eid": "Celebrate Eid with royal biryanis, rich gravies, and exquisite sweet treats.",
        "Onam": "Experience the grand vegetarian feast with these traditional Kerala Sadya recipes."
    };

    useEffect(() => {
        const fetchAll = async () => {
            setLoading(true);
            try {
                const results = await Promise.all(
                    festivals.map(fest => axios.get(`http://localhost:5000/api/recipes?festival=${fest}`))
                );
                const newData: Record<string, any[]> = {};
                festivals.forEach((fest, i) => {
                    newData[fest] = results[i].data.slice(0, 4); 
                });
                setFestivalData(newData);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchAll();
    }, []);

    return (
        <div className="w-full bg-[#FFF1F2]">
            <div className="bg-gradient-to-r from-[#FF512F] to-[#DD2476] -mt-8 pt-16 ring-1 ring-inset ring-[#FFFFFF]/10 pb-20 mb-12 px-4 shadow-inner relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/aztec.png')] opacity-10"></div>
                <div className="relative max-w-3xl mx-auto text-center z-10">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-[#FFFFFF] mb-6">Celebrate with Traditional Flavors</h1>
                    <p className="text-[#FFF1F2] text-lg mb-8 max-w-xl mx-auto">Recipes curated exclusively for Indian festivals</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 pb-20">
                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#FF512F]"></div>
                    </div>
                ) : (
                    <div className="space-y-16">
                        {festivals.map(fest => (
                            <section key={fest} className="bg-[#FFFFFF] dark:bg-[#1E293B] rounded-3xl p-8 shadow-sm border border-black/5 dark:border-white/5 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-[#DD2476]/10 dark:bg-[#DD2476]/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
                                <div className="relative z-10">
                                    <div className="flex items-center justify-between mb-4">
                                        <h2 className="text-3xl font-bold text-[#2D2D2D] dark:text-[#F8FAFC] flex items-center gap-3">
                                            <span className="text-4xl">{fest === 'Diwali' ? '🪔' : fest === 'Holi' ? '🎨' : fest === 'Eid' ? '🌙' : '🌺'}</span>
                                            {fest} Specials
                                        </h2>
                                        <Link href={`/explore?keyword=${fest}`} className="text-[#DD2476] font-semibold hover:text-[#FF512F] transition">View All →</Link>
                                    </div>
                                    <p className="text-[#2D2D2D]/70 dark:text-[#94A3B8] max-w-2xl text-lg mb-8">{descriptions[fest]}</p>
                                    
                                    {festivalData[fest]?.length > 0 ? (
                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                            {festivalData[fest].map((recipe: any) => (
                                                <Link href={`/recipe/${recipe._id}`} key={recipe._id} className="group bg-[#FFF1F2] dark:bg-[#0F172A] rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-black/5 dark:border-white/5 overflow-hidden flex flex-col">
                                                    <div className="h-40 bg-[#FFF1F2] dark:bg-[#0F172A] relative overflow-hidden flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: recipe.images?.length ? `url(${recipe.images[0]})` : 'none' }}>
                                                        {!recipe.images?.length && (
                                                            <span className="text-3xl opacity-50">🍲</span>
                                                        )}
                                                        <div className="absolute top-4 right-4 bg-[#FFFFFF]/90 dark:bg-[#1E293B]/90 backdrop-blur-sm px-2 py-1 rounded-full text-[10px] font-bold text-[#FF512F] shadow-sm uppercase tracking-wider">
                                                            {recipe.cuisineType}
                                                        </div>
                                                    </div>
                                                    <div className="p-4 flex-1 flex flex-col justify-between">
                                                        <div>
                                                            <h3 className="text-md font-bold text-[#2D2D2D] dark:text-[#F8FAFC] mb-1 group-hover:text-[#DD2476] transition line-clamp-1">{recipe.title}</h3>
                                                            <div className="flex items-center gap-1.5 text-xs text-[#2D2D2D]/60 dark:text-[#94A3B8] mb-3"><Clock className="w-3 h-3"/> {recipe.prepTime + recipe.cookTime} mins</div>
                                                        </div>
                                                        <div className="flex items-center gap-1 font-bold text-[#2D2D2D] dark:text-[#F8FAFC] text-sm">
                                                          <Star className="w-3 h-3 text-[#FFD700] fill-[#FFD700]" /> {recipe.ratings || 'New'}
                                                        </div>
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="py-8 text-center text-[#2D2D2D]/60 bg-[#FFF1F2] dark:bg-[#0F172A]/50 rounded-2xl">
                                            <p>No recipes added for this festival yet.</p>
                                        </div>
                                    )}
                                </div>
                            </section>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
