'use client';
import { useState } from 'react';
import Link from 'next/link';
import { MapPin, ChefHat } from 'lucide-react';

export default function CulinaryMapPage() {
    const allStates = [
        {state: "Punjab", popularDish: "Butter Chicken", desc: "Rich, creamy, and robust flavors featuring dairy and tandoor cooking.", color: "from-amber-400 to-orange-500"},
        {state: "Gujarat", popularDish: "Dhokla", desc: "A beautiful balance of sweet, salty, and spicy vegetarian dishes.", color: "from-yellow-400 to-amber-500"},
        {state: "Maharashtra", popularDish: "Vada Pav", desc: "Fiery and flavorful dishes, blending street food with coastal delights.", color: "from-red-500 to-orange-600"},
        {state: "Tamil Nadu", popularDish: "Dosa", desc: "Rice-based delicacies with aromatic tempering and tamarind.", color: "from-emerald-400 to-teal-500"},
        {state: "Kerala", popularDish: "Appam", desc: "Tropical flavors rich in coconut, curry leaves, and seafood.", color: "from-green-500 to-emerald-600"},
        {state: "Rajasthan", popularDish: "Dal Bati Churma", desc: "Arid climates inspiring rich ghee-laden foods and spicy curries.", color: "from-rose-500 to-red-600"},
        {state: "Bengal", popularDish: "Rasgulla", desc: "Mustard oil and panch phoron tempering culminating in incredible sweets.", color: "from-cyan-500 to-blue-600"},
        {state: "Telangana", popularDish: "Hyderabadi Biryani", desc: "Nizam heritage featuring famous dum biryanis and tangy salans.", color: "from-indigo-500 to-purple-600"}
    ];

    const [selectedState, setSelectedState] = useState(allStates[0]);

    return (
        <div className="w-full">
            <div className="bg-gradient-to-r from-teal-700 to-emerald-600 -mt-8 pt-16 ring-1 ring-inset ring-white/10 pb-32 mb-12 px-4 shadow-inner relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/aztec.png')] opacity-10"></div>
                <div className="relative max-w-4xl mx-auto z-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Taste India Through Its States</h1>
                    <p className="text-teal-100 text-lg mb-8 max-w-2xl mx-auto">Click on a state below to explore its regional culinary heritage and popular dishes.</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 pb-20 -mt-24 relative z-20">
                <div className="bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl border border-zinc-100 dark:border-zinc-800 p-6 md:p-10 flex flex-col lg:flex-row gap-12">
                    
                    {/* Left: Interactive State Grid */}
                    <div className="lg:w-3/5 grid grid-cols-2 md:grid-cols-3 gap-4">
                        {allStates.map(s => (
                            <button 
                                key={s.state}
                                onClick={() => setSelectedState(s)}
                                className={`p-4 rounded-2xl border-2 transition-all duration-300 text-left relative overflow-hidden group
                                    ${selectedState.state === s.state 
                                        ? 'border-transparent shadow-lg text-white scale-105' 
                                        : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800/50'}`}
                            >
                                {selectedState.state === s.state && (
                                    <div className={`absolute inset-0 bg-gradient-to-br ${s.color} opacity-100`}></div>
                                )}
                                <div className={`relative z-10 ${selectedState.state === s.state ? 'text-white' : 'text-zinc-800 dark:text-zinc-200'}`}>
                                    <h3 className="font-bold text-lg mb-1">{s.state}</h3>
                                    <p className={`text-xs ${selectedState.state === s.state ? 'text-white/80' : 'text-zinc-500'}`}>Explore Cuisine →</p>
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* Right: State Details Panel */}
                    <div className="lg:w-2/5 flex flex-col justify-center">
                        <div className={`p-8 rounded-3xl bg-gradient-to-br ${selectedState.color} text-white shadow-xl isolate relative overflow-hidden`}>
                            <div className="absolute top-0 right-0 p-8 opacity-20">
                                <ChefHat className="w-48 h-48 -mr-12 -mt-12" />
                            </div>
                            
                            <div className="flex items-center gap-2 mb-2 font-semibold text-white/80">
                                <MapPin className="w-5 h-5"/> Republic of India
                            </div>
                            <h2 className="text-4xl font-extrabold mb-6 tracking-tight">{selectedState.state}</h2>
                            
                            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 mb-6 border border-white/20">
                                <p className="text-white/90 text-sm uppercase tracking-widest font-semibold mb-1">Cuisine Ethos</p>
                                <p className="font-medium text-lg text-white">{selectedState.desc}</p>
                            </div>
                            
                            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 mb-8 border border-white/20">
                                <p className="text-white/90 text-sm uppercase tracking-widest font-semibold mb-1">Iconic Dish</p>
                                <p className="font-extrabold text-2xl text-white">{selectedState.popularDish}</p>
                            </div>

                            <Link 
                                href={`/explore?state=${selectedState.state}`}
                                className="inline-block bg-white text-zinc-900 font-bold px-8 py-4 rounded-full shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 w-full text-center"
                            >
                                View {selectedState.state} Recipes
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
