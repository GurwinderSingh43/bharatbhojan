'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { Trophy, Medal, Star, Flame } from 'lucide-react';

interface UserScore {
  _id: string;
  name: string;
  points: number;
  avatar?: string;
}

export default function LeaderboardPage() {
  const [users, setUsers] = useState<UserScore[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/users/leaderboard');
        setUsers(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  if (loading) return (
    <div className="flex justify-center items-center py-40 h-[60vh]">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-4 border-amber-200 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-amber-500 rounded-full border-t-transparent animate-spin"></div>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center p-4 bg-amber-100 dark:bg-amber-900/30 rounded-full mb-6">
          <Trophy className="w-12 h-12 text-amber-500" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-zinc-900 dark:text-white mb-4 tracking-tight drop-shadow-sm">Master Chef Leaderboard</h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-lg max-w-xl mx-auto">
          Share recipes and write reviews to earn points and climb to the top of the community!
        </p>
      </div>

      <div className="bg-white dark:bg-zinc-900 shadow-2xl rounded-[2rem] border border-zinc-100 dark:border-zinc-800 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-500/5 blur-3xl rounded-full -translate-x-1/2 translate-y-1/2"></div>
        
        <div className="relative z-10 divide-y divide-zinc-100 dark:divide-zinc-800/80">
          {users.map((user, idx) => {
            const isTop3 = idx < 3;
            return (
              <div 
                key={user._id} 
                className={`flex items-center gap-4 sm:gap-6 p-6 sm:p-8 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors ${idx === 0 ? 'bg-amber-50/50 dark:bg-amber-900/10' : ''}`}
              >
                <div className="flex justify-center flex-shrink-0 w-8 sm:w-16">
                  {idx === 0 ? <Trophy className="w-8 sm:w-10 h-8 sm:h-10 text-yellow-500 drop-shadow-md" /> :
                   idx === 1 ? <Medal className="w-8 sm:w-10 h-8 sm:h-10 text-zinc-400 drop-shadow-md" /> :
                   idx === 2 ? <Medal className="w-8 sm:w-10 h-8 sm:h-10 text-amber-700 drop-shadow-md" /> :
                   <span className="text-2xl font-black text-zinc-400 dark:text-zinc-500">#{idx + 1}</span>}
                </div>
                
                <div className="flex-shrink-0">
                  <div className={`w-12 sm:w-16 h-12 sm:h-16 rounded-full flex items-center justify-center text-white font-bold text-xl sm:text-2xl shadow-inner ${isTop3 ? 'bg-gradient-to-tr from-orange-400 to-amber-500' : 'bg-zinc-300 dark:bg-zinc-700'}`}>
                    {user.name.charAt(0)}
                  </div>
                </div>
                
                <div className="flex-1">
                  <h3 className="font-bold text-lg sm:text-xl text-zinc-900 dark:text-white flex items-center gap-2">
                    {user.name} 
                    {idx === 0 && <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />}
                  </h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">Master Chef Badge</p>
                </div>
                
                <div className="text-right">
                  <div className="bg-orange-100 dark:bg-orange-900/30 text-orange-600 px-4 py-2 rounded-xl inline-flex items-center gap-2 shadow-sm border border-orange-200 dark:border-orange-800/50">
                    <Star className="w-4 sm:w-5 h-4 sm:h-5 fill-amber-500 text-amber-500" />
                    <span className="font-black text-lg sm:text-xl font-mono">{user.points}</span>
                  </div>
                  <span className="block text-xs text-zinc-400 mt-1 uppercase tracking-wider font-bold">Points</span>
                </div>
              </div>
            );
          })}
          
          {users.length === 0 && (
            <div className="text-center py-20 text-zinc-500">
               <Trophy className="w-16 h-16 mx-auto mb-4 opacity-20" />
               <p className="text-xl font-bold text-zinc-800 dark:text-zinc-200">No Master Chefs Yet</p>
               <p>Be the first to claim the top spot!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
