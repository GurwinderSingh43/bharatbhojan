import { Mail, Phone, MapPin, Send, MessageSquare, Briefcase, User } from 'lucide-react';

export default function ContactPage() {
    return (
        <div className="w-full">
            <div className="bg-gradient-to-r from-orange-600 to-amber-500 -mt-8 pt-16 ring-1 ring-inset ring-white/10 pb-24 mb-12 px-4 shadow-inner relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/aztec.png')] opacity-10"></div>
                <div className="relative max-w-4xl mx-auto z-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Get in Touch</h1>
                    <p className="text-orange-100 text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
                        We’d love to hear from you! Whether you have a question, suggestion, feedback, or collaboration idea — feel free to reach out.
                    </p>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 -mt-16 relative z-10 mb-20">
                <div className="grid lg:grid-cols-3 gap-8">
                    
                    {/* Left Panel: Info */}
                    <div className="space-y-8">
                        <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl shadow-xl border border-zinc-100 dark:border-zinc-800">
                            <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-zinc-900 dark:text-white">
                                <Mail className="text-orange-500 w-5 h-5"/> Contact Information
                            </h3>
                            <div className="space-y-6 text-zinc-600 dark:text-zinc-300 font-medium">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center shrink-0">
                                        <User className="w-4 h-4 text-orange-500"/>
                                    </div>
                                    <div>
                                        <div className="text-xs text-zinc-500 uppercase tracking-widest mb-0.5">Contact Person</div>
                                        <div className="font-semibold text-zinc-800 dark:text-zinc-200">Gurvindersingh</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center shrink-0">
                                        <Mail className="w-4 h-4 text-orange-500"/>
                                    </div>
                                    <div>
                                        <div className="text-xs text-zinc-500 uppercase tracking-widest mb-0.5">Email</div>
                                        <a href="mailto:gurvindersaggu2002@gmail.com" className="hover:text-orange-500 transition">gurvindersaggu2002@gmail.com</a>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center shrink-0">
                                        <Phone className="w-4 h-4 text-orange-500"/>
                                    </div>
                                    <div>
                                        <div className="text-xs text-zinc-500 uppercase tracking-widest mb-0.5">Phone</div>
                                        <a href="tel:+919053776191" className="hover:text-orange-500 transition">+91 9053776191</a>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center shrink-0">
                                        <MapPin className="w-4 h-4 text-orange-500"/>
                                    </div>
                                    <div>
                                        <div className="text-xs text-zinc-500 uppercase tracking-widest mb-0.5">Location</div>
                                        <span>India</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-orange-50 dark:bg-zinc-900 p-8 rounded-3xl shadow-xl border border-orange-100 dark:border-zinc-800 relative overflow-hidden">
                            <Briefcase className="absolute -right-4 -bottom-4 w-32 h-32 opacity-5 text-orange-900 rotate-12" />
                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-zinc-900 dark:text-white relative z-10">
                                🤝 Collaborations
                            </h3>
                            <p className="text-zinc-700 dark:text-zinc-300 mb-6 text-sm leading-relaxed relative z-10">
                                Interested in collaborating with Bharat Bhojan? We welcome Food bloggers, Chefs, Content creators, and Cultural researchers.
                            </p>
                            <a href="mailto:partners@bharatbhojan.com" className="inline-block text-orange-600 dark:text-orange-400 font-bold hover:underline relative z-10">
                                partners@bharatbhojan.com
                            </a>
                        </div>
                    </div>

                    {/* Right Panel: Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-white dark:bg-zinc-900 p-8 md:p-10 rounded-3xl shadow-xl border border-zinc-100 dark:border-zinc-800">
                            <h3 className="text-2xl font-bold mb-2 flex items-center gap-2 text-zinc-900 dark:text-white">
                                <MessageSquare className="text-orange-500 w-6 h-6"/> Send Us a Message
                            </h3>
                            <p className="text-zinc-500 mb-8">Feel free to drop us a message anytime. Our team will get back to you as soon as possible.</p>

                            <form className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="font-semibold text-sm text-zinc-700 dark:text-zinc-300">Full Name</label>
                                        <input type="text" placeholder="John Doe" className="w-full px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-orange-500 transition-shadow" required />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="font-semibold text-sm text-zinc-700 dark:text-zinc-300">Email Address</label>
                                        <input type="email" placeholder="john@example.com" className="w-full px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-orange-500 transition-shadow" required />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="font-semibold text-sm text-zinc-700 dark:text-zinc-300">Subject</label>
                                    <input type="text" placeholder="How can we help?" className="w-full px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-orange-500 transition-shadow" required />
                                </div>
                                <div className="space-y-2">
                                    <label className="font-semibold text-sm text-zinc-700 dark:text-zinc-300">Message</label>
                                    <textarea rows={6} placeholder="Write your message here..." className="w-full px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-transparent focus:outline-none focus:ring-2 focus:ring-orange-500 transition-shadow resize-none" required></textarea>
                                </div>
                                <button type="submit" className="w-full md:w-auto px-8 py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-xl shadow-lg shadow-orange-500/20 hover:shadow-xl hover:shadow-orange-500/30 transition-all flex items-center justify-center gap-2">
                                    <Send className="w-4 h-4"/> Send Message
                                </button>
                            </form>
                            
                            <div className="mt-8 pt-6 border-t border-zinc-100 dark:border-zinc-800 text-center">
                                <p className="text-zinc-500 text-sm flex items-center justify-center gap-1.5"><span className="text-xl">💡</span> Your feedback helps us improve. Share your suggestions!</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
