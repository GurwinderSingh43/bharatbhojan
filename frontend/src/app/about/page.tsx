import { Utensils, Heart, Globe, BookOpen } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
    return (
        <div className="w-full">
            <div className="bg-gradient-to-r from-orange-600 to-amber-500 -mt-8 pt-16 ring-1 ring-inset ring-white/10 pb-24 mb-12 px-4 shadow-inner relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/aztec.png')] opacity-10"></div>
                <div className="relative max-w-4xl mx-auto z-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">About Bharat Bhojan</h1>
                    <p className="text-orange-100 text-lg md:text-xl mb-8 max-w-3xl mx-auto leading-relaxed">
                        Dedicated to celebrating the rich and diverse culinary heritage of India. Bringing together authentic recipes from every corner of the country.
                    </p>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 -mt-16 relative z-10 mb-20">
                <div className="bg-white dark:bg-zinc-900 p-8 md:p-12 rounded-[2rem] shadow-2xl border border-zinc-100 dark:border-zinc-800">
                    <div className="prose prose-lg dark:prose-invert max-w-none text-zinc-700 dark:text-zinc-300 space-y-6">
                        <p className="text-xl font-medium leading-relaxed">
                            India is a land of flavors, traditions, and stories. Every dish has a cultural significance, a regional identity, and a history that deserves to be shared. Bharat Bhojan is built to preserve these traditions while embracing modern technology.
                        </p>
                        
                        <div className="py-8 my-8 border-y border-zinc-100 dark:border-zinc-800 grid sm:grid-cols-2 gap-8">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-orange-100 dark:bg-orange-500/20 text-orange-600 flex items-center justify-center shrink-0">
                                    <Globe className="w-6 h-6"/>
                                </div>
                                <div>
                                    <h3 className="font-extrabold text-zinc-900 dark:text-white text-lg mb-1">Discover Diversity</h3>
                                    <p className="text-sm">Explore traditional and regional recipes from all states.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-500/20 text-amber-600 flex items-center justify-center shrink-0">
                                    <Heart className="w-6 h-6"/>
                                </div>
                                <div>
                                    <h3 className="font-extrabold text-zinc-900 dark:text-white text-lg mb-1">Share the Love</h3>
                                    <p className="text-sm">Contribute and preserve your own family recipes.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-500/20 text-rose-600 flex items-center justify-center shrink-0">
                                    <BookOpen className="w-6 h-6"/>
                                </div>
                                <div>
                                    <h3 className="font-extrabold text-zinc-900 dark:text-white text-lg mb-1">Engaging Learning</h3>
                                    <p className="text-sm">Learn cooking interactively with guided tutorials.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-teal-100 dark:bg-teal-500/20 text-teal-600 flex items-center justify-center shrink-0">
                                    <Utensils className="w-6 h-6"/>
                                </div>
                                <div>
                                    <h3 className="font-extrabold text-zinc-900 dark:text-white text-lg mb-1">Modern Platform</h3>
                                    <p className="text-sm">Personalized recommendations, shopping lists, and more.</p>
                                </div>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-12 pt-4">
                            <div className="bg-orange-50 dark:bg-zinc-800 p-8 rounded-3xl border border-orange-100 dark:border-zinc-700">
                                <h2 className="text-2xl font-black text-orange-600 dark:text-orange-400 mb-4 flex items-center gap-2">🎯 Our Vision</h2>
                                <p className="text-zinc-700 dark:text-zinc-300">
                                    To become India’s most trusted and comprehensive digital platform for traditional recipes, connecting people through food, culture, and technology.
                                </p>
                            </div>
                            <div className="bg-orange-50 dark:bg-zinc-800 p-8 rounded-3xl border border-orange-100 dark:border-zinc-700">
                                <h2 className="text-2xl font-black text-orange-600 dark:text-orange-400 mb-4 flex items-center gap-2">🚀 Our Mission</h2>
                                <ul className="space-y-2 text-zinc-700 dark:text-zinc-300 font-medium">
                                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div> Preserve India’s culinary heritage</li>
                                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div> Promote regional diversity in food</li>
                                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div> Empower home cooks and food creators</li>
                                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div> Leverage technology to enhance cooking</li>
                                </ul>
                            </div>
                        </div>

                        <div className="text-center pt-12 mt-12 border-t border-zinc-100 dark:border-zinc-800">
                           <p className="text-lg font-medium mb-6">Join our journey through India's food culture today.</p>
                           <Link href="/explore" className="inline-block px-8 py-3 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold hover:shadow-lg hover:shadow-orange-500/25 transition-all text-lg">
                               Start Exploring
                           </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
