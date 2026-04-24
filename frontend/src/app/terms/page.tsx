import { Book, CheckCircle, AlertTriangle, Scale, UtensilsCrossed } from 'lucide-react';

export default function TermsOfServicePage() {
    return (
        <div className="w-full">
            <div className="bg-gradient-to-r from-teal-700 to-emerald-600 -mt-8 pt-16 ring-1 ring-inset ring-white/10 pb-24 mb-12 px-4 shadow-inner relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/aztec.png')] opacity-10"></div>
                <div className="relative max-w-4xl mx-auto z-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Terms of Service</h1>
                    <p className="text-teal-100 text-lg md:text-xl mb-8 max-w-3xl mx-auto leading-relaxed">
                        Please read these Terms of Service carefully before using the Bharat Bhojan platform.
                    </p>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 -mt-16 relative z-10 mb-20">
                <div className="bg-white dark:bg-zinc-900 p-8 md:p-12 rounded-[2rem] shadow-2xl border border-zinc-100 dark:border-zinc-800">
                    <div className="prose prose-lg dark:prose-invert max-w-none text-zinc-700 dark:text-zinc-300 space-y-12">
                        
                        <div className="flex flex-col items-center justify-center text-center space-y-4 pb-8 border-b border-zinc-100 dark:border-zinc-800">
                           <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-orange-500 to-amber-500 text-white flex items-center justify-center shrink-0 shadow-lg mb-2">
                              <UtensilsCrossed className="w-8 h-8"/>
                           </div>
                           <p className="text-zinc-500 font-bold uppercase tracking-widest text-sm">Agreement to Terms</p>
                           <p className="text-lg">
                               By accessing or using Bharat Bhojan, you agree to be bound by these Terms. 
                               If you disagree with any part of the terms, then you may not access the service.
                           </p>
                        </div>

                        <div className="grid gap-12">
                           <div className="flex gap-6">
                               <div className="shrink-0">
                                   <div className="w-12 h-12 rounded-full bg-teal-50 dark:bg-teal-500/10 text-teal-600 flex items-center justify-center border border-teal-100 dark:border-teal-500/20">
                                       <Book className="w-5 h-5"/>
                                   </div>
                               </div>
                               <div>
                                   <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">1. Content & Recipes</h3>
                                   <p className="leading-relaxed text-zinc-600 dark:text-zinc-400">
                                       The recipes, articles, and cultural information provided on Bharat Bhojan are for general informational purposes. 
                                       While we strive for authenticity, cooking times and results may vary based on your ingredients, altitude, and skill level.
                                       Users who submit recipes grant Bharat Bhojan a non-exclusive license to use, display, and modify the content.
                                   </p>
                               </div>
                           </div>

                           <div className="flex gap-6">
                               <div className="shrink-0">
                                   <div className="w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 flex items-center justify-center border border-emerald-100 dark:border-emerald-500/20">
                                       <CheckCircle className="w-5 h-5"/>
                                   </div>
                               </div>
                               <div>
                                   <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">2. User Accounts</h3>
                                   <p className="leading-relaxed text-zinc-600 dark:text-zinc-400">
                                       When you create an account with us, you must provide information that is accurate, complete, and current at all times. 
                                       Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account.
                                   </p>
                               </div>
                           </div>

                           <div className="flex gap-6">
                               <div className="shrink-0">
                                   <div className="w-12 h-12 rounded-full bg-amber-50 dark:bg-amber-500/10 text-amber-600 flex items-center justify-center border border-amber-100 dark:border-amber-500/20">
                                       <AlertTriangle className="w-5 h-5"/>
                                   </div>
                               </div>
                               <div>
                                   <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">3. Health & Allergens Disclaimer</h3>
                                   <p className="leading-relaxed text-zinc-600 dark:text-zinc-400">
                                       We do not strictly guarantee the allergen safety of the recipes listed. 
                                       Users with food allergies or dietary restrictions must perform their own due diligence before consuming any recipes.
                                       Bharat Bhojan is not liable for any adverse reactions.
                                   </p>
                               </div>
                           </div>

                           <div className="flex gap-6">
                               <div className="shrink-0">
                                   <div className="w-12 h-12 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 flex items-center justify-center border border-indigo-100 dark:border-indigo-500/20">
                                       <Scale className="w-5 h-5"/>
                                   </div>
                               </div>
                               <div>
                                   <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">4. Governing Law</h3>
                                   <p className="leading-relaxed text-zinc-600 dark:text-zinc-400">
                                       These Terms shall be governed and construed in accordance with the laws of India, without regard to its conflict of law provisions.
                                       Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.
                                   </p>
                               </div>
                           </div>
                        </div>

                        <div className="mt-12 pt-8 border-t border-zinc-100 dark:border-zinc-800 text-center">
                            <p className="text-zinc-500 italic mb-4">
                                "Bringing India's Heritage To Your Kitchen Plate legally and safely."
                            </p>
                            <p className="text-sm font-bold text-zinc-400">
                                For inquiries regarding these terms, send an email to legal@bharatbhojan.com
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
