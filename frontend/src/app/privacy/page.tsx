import { Shield, Lock, Eye, Server, UserCheck } from 'lucide-react';

export default function PrivacyPolicyPage() {
    return (
        <div className="w-full">
            <div className="bg-gradient-to-r from-orange-600 to-amber-500 -mt-8 pt-16 ring-1 ring-inset ring-white/10 pb-24 mb-12 px-4 shadow-inner relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/aztec.png')] opacity-10"></div>
                <div className="relative max-w-4xl mx-auto z-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Privacy Policy</h1>
                    <p className="text-orange-100 text-lg md:text-xl mb-8 max-w-3xl mx-auto leading-relaxed">
                        Your privacy is critically important to us. Discover how we protect your data while you explore the culinary heritage of India.
                    </p>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 -mt-16 relative z-10 mb-20">
                <div className="bg-white dark:bg-zinc-900 p-8 md:p-12 rounded-[2rem] shadow-2xl border border-zinc-100 dark:border-zinc-800">
                    <div className="prose prose-lg dark:prose-invert max-w-none text-zinc-700 dark:text-zinc-300 space-y-8">
                        <div>
                            <p className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-2">Last Updated: April 2026</p>
                            <p className="text-lg leading-relaxed">
                                At Bharat Bhojan, we are committed to protecting your personal information and your right to privacy. 
                                If you have any questions or concerns about our policy, or our practices with regards to your personal 
                                information, please contact us at <a href="mailto:privacy@bharatbhojan.com" className="text-orange-600 font-bold hover:underline">privacy@bharatbhojan.com</a>.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8 my-10 border-y border-zinc-100 dark:border-zinc-800 py-10">
                            <div className="flex gap-4">
                                <div className="mt-1 w-12 h-12 rounded-2xl bg-orange-100 dark:bg-orange-500/20 text-orange-600 flex items-center justify-center shrink-0">
                                    <Eye className="w-6 h-6"/>
                                </div>
                                <div>
                                    <h3 className="font-extrabold text-zinc-900 dark:text-white text-lg mb-2">Information Collection</h3>
                                    <p className="text-sm">We collect personal information that you voluntarily provide to us when registering on the platform, expressing an interest in obtaining information about us or our products and services.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="mt-1 w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-500/20 text-amber-600 flex items-center justify-center shrink-0">
                                    <Shield className="w-6 h-6"/>
                                </div>
                                <div>
                                    <h3 className="font-extrabold text-zinc-900 dark:text-white text-lg mb-2">Data Protection</h3>
                                    <p className="text-sm">We implement a variety of security measures to maintain the safety of your personal information when you enter, submit, or access your personal information.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="mt-1 w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-500/20 text-rose-600 flex items-center justify-center shrink-0">
                                    <Server className="w-6 h-6"/>
                                </div>
                                <div>
                                    <h3 className="font-extrabold text-zinc-900 dark:text-white text-lg mb-2">Log Data & Cookies</h3>
                                    <p className="text-sm">Like many websites, we automatically collect certain information when you visit, use or navigate the platform. We use cookies to enhance your experience.</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="mt-1 w-12 h-12 rounded-2xl bg-teal-100 dark:bg-teal-500/20 text-teal-600 flex items-center justify-center shrink-0">
                                    <UserCheck className="w-6 h-6"/>
                                </div>
                                <div>
                                    <h3 className="font-extrabold text-zinc-900 dark:text-white text-lg mb-2">Your Privacy Rights</h3>
                                    <p className="text-sm">You may review, change, or terminate your account at any time. You can request to easily wipe your data directly from your profile settings.</p>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <h2 className="text-2xl font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-3">
                                <Lock className="text-orange-500 w-6 h-6" /> How do we keep your information safe?
                            </h2>
                            <p>
                                We aim to protect your personal information through a system of organizational and technical security measures. 
                                Passwords are irreversibly encrypted using industry-standard bcrypt algorithms safely isolated in backend servers.
                                We restrict data access strictly to ensure zero leaks.
                            </p>
                        </div>
                        
                        <div className="bg-orange-50 dark:bg-zinc-800 p-8 rounded-3xl border border-orange-100 dark:border-zinc-700 mt-12">
                            <h2 className="text-2xl font-black text-orange-600 dark:text-orange-400 mb-4">Updates to this Notice</h2>
                            <p className="text-zinc-700 dark:text-zinc-300">
                                We may update this privacy policy from time to time. The updated version will be indicated by an updated "Revised" date 
                                and the updated version will be effective as soon as it is accessible. 
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
