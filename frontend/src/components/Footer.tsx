import Link from 'next/link';
import { Utensils } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-950/50 backdrop-blur-sm mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 group mb-4">
              <div className="p-1.5 bg-gradient-to-tr from-orange-500 to-amber-500 rounded-lg">
                <Utensils className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent">
                Bharat Bhojan
              </span>
            </Link>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed max-w-sm">
              Discover, share, and celebrate the authentic flavors of India. A culturally rich platform for culinary exploration.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-zinc-900 dark:text-zinc-100">Explore</h3>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li><Link href="/explore" className="hover:text-orange-500 transition">All Recipes</Link></li>
              <li><Link href="/festivals" className="hover:text-orange-500 transition">Festival Specials</Link></li>
              <li><Link href="/culinary-map" className="hover:text-orange-500 transition">Culinary Map</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-zinc-900 dark:text-zinc-100">Connect</h3>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li><Link href="/about" className="hover:text-orange-500 transition">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-orange-500 transition">Contact</Link></li>
              <li><a href="#" className="hover:text-orange-500 transition">Twitter</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-zinc-500">
          <p>© {new Date().getFullYear()} Bharat Bhojan. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-zinc-900 dark:hover:text-zinc-100">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-zinc-900 dark:hover:text-zinc-100">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
