'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { logout } from '../store/slices/authSlice';
import { Menu, X, UtensilsCrossed, User, LogOut, ChevronDown, Activity } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  const pathname = usePathname();
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    setIsOpen(false);
  };

  const navLinks = [
    { name: 'Explore', href: '/explore' },
    { name: 'Festivals', href: '/festivals' },
    { name: 'Culinary Map', href: '/culinary-map' },
    { name: 'Leaderboard', href: '/leaderboard' },
    { name: 'Shopping List', href: '/shopping-list' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' }
  ];

  if (userInfo && userInfo.role === 'admin') {
    navLinks.push({ name: 'Admin Panel', href: '/admin' });
  }

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 dark:bg-zinc-950/80 backdrop-blur-lg border-b border-zinc-200 dark:border-zinc-800 py-3 shadow-sm' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-500 to-amber-500 text-white flex items-center justify-center group-hover:rotate-12 transition-transform shadow-lg shadow-orange-500/30">
              <UtensilsCrossed className="w-6 h-6" />
            </div>
            <span className="font-black text-xl tracking-tight text-zinc-900 dark:text-white">
              Bharat<span className="text-orange-500">Bhojan</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <Link key={link.name} href={link.href} className={`font-bold transition-colors ${pathname === link.href ? 'text-orange-500' : 'text-zinc-600 dark:text-zinc-300 hover:text-orange-500 dark:hover:text-orange-400'}`}>
                {link.name}
              </Link>
            ))}

            {userInfo ? (
               <div className="relative group/dropdown">
                 <button className="flex items-center gap-2 p-1.5 pr-4 rounded-full border border-zinc-200 dark:border-zinc-800 hover:border-orange-500 dark:hover:border-orange-500 transition-colors bg-white dark:bg-zinc-900">
                   <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-200 to-amber-200 text-orange-700 flex items-center justify-center font-bold">
                     {userInfo.name.charAt(0).toUpperCase()}
                   </div>
                   <span className="font-bold text-sm text-zinc-700 dark:text-zinc-200">{userInfo.name.split(' ')[0]}</span>
                   <ChevronDown className="w-4 h-4 text-zinc-400 group-hover/dropdown:text-orange-500 transition-colors" />
                 </button>
                 
                 <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-zinc-100 dark:border-zinc-800 opacity-0 invisible group-hover/dropdown:opacity-100 group-hover/dropdown:visible transition-all -translate-y-2 group-hover/dropdown:translate-y-0">
                   <div className="p-2 space-y-1">
                     <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 font-medium transition">
                       <LogOut className="w-4 h-4"/> Sign Out
                     </button>
                   </div>
                 </div>
               </div>
            ) : (
               <div className="flex items-center gap-4">
                 <Link href="/login" className="font-bold text-zinc-600 dark:text-zinc-300 hover:text-orange-500 transition">Sign In</Link>
                 <Link href="/register" className="px-5 py-2.5 rounded-full bg-orange-500 text-white font-bold hover:bg-orange-600 transition shadow-lg shadow-orange-500/20">Sign Up</Link>
               </div>
            )}
          </div>

          {/* Mobile button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-zinc-600 dark:text-zinc-300">
            {isOpen ? <X className="w-6 h-6"/> : <Menu className="w-6 h-6"/>}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 shadow-xl py-4 flex flex-col px-4 gap-2">
           {navLinks.map(link => (
              <Link key={link.name} href={link.href} onClick={() => setIsOpen(false)} className={`block px-4 py-3 rounded-xl font-bold ${pathname === link.href ? 'bg-orange-50 text-orange-600 dark:bg-orange-900/10' : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-900'}`}>{link.name}</Link>
           ))}
           {userInfo ? (
             <>
               <button onClick={handleLogout} className="block w-full text-left px-4 py-3 rounded-xl font-bold text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10">Sign Out</button>
             </>
           ) : (
             <div className="grid grid-cols-2 gap-4 mt-4 px-4">
               <Link href="/login" onClick={() => setIsOpen(false)} className="py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 text-center font-bold text-zinc-700 dark:text-zinc-300">Sign In</Link>
               <Link href="/register" onClick={() => setIsOpen(false)} className="py-2.5 rounded-xl bg-orange-500 text-center font-bold text-white">Sign Up</Link>
             </div>
           )}
        </div>
      )}
    </nav>
  );
}
