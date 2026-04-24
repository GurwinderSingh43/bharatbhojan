'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { Users, Utensils, Star, Trash2, Activity } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const { userInfo } = useSelector((state: RootState) => state.auth);
  const router = useRouter();

  const [stats, setStats] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [recipes, setRecipes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (!userInfo || userInfo.role !== 'admin') {
      router.push('/');
      return;
    }

    const fetchAdminData = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        const [statsRes, usersRes, recipesRes] = await Promise.all([
          axios.get('http://localhost:5000/api/admin/stats', config),
          axios.get('http://localhost:5000/api/admin/users', config),
          axios.get('http://localhost:5000/api/admin/recipes', config)
        ]);
        setStats(statsRes.data);
        setUsers(usersRes.data);
        setRecipes(recipesRes.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchAdminData();
  }, [userInfo, router]);

  const handleDeleteUser = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/admin/users/${id}`, {
        headers: { Authorization: `Bearer ${userInfo?.token}` }
      });
      setUsers(users.filter(u => u._id !== id));
      setStats({...stats, totalUsers: stats.totalUsers - 1});
    } catch (error) {
       console.error(error);
    }
  };

  const handleDeleteRecipe = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this recipe?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/admin/recipes/${id}`, {
        headers: { Authorization: `Bearer ${userInfo?.token}` }
      });
      setRecipes(recipes.filter(r => r._id !== id));
      setStats({...stats, totalRecipes: stats.totalRecipes - 1});
    } catch (error) {
       console.error(error);
    }
  };

  if (loading) return (
     <div className="flex justify-center items-center py-40"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div></div>
  );

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 flex flex-col md:flex-row gap-8">
      {/* Sidebar */}
      <div className="w-full md:w-64 flex-shrink-0">
        <div className="bg-zinc-900 rounded-3xl p-6 shadow-xl sticky top-24">
          <h2 className="text-white font-bold text-xl mb-6 flex items-center gap-2">
            <Activity className="text-orange-500 w-5 h-5"/> Admin Panel
          </h2>
          <div className="space-y-2">
            <button onClick={() => setActiveTab('overview')} className={`w-full text-left px-4 py-3 rounded-xl font-medium transition ${activeTab === 'overview' ? 'bg-orange-500 text-white' : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'}`}>Overview</button>
            <button onClick={() => setActiveTab('users')} className={`w-full text-left px-4 py-3 rounded-xl font-medium transition flex justify-between ${activeTab === 'users' ? 'bg-orange-500 text-white' : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'}`}>
              Manage Users <span className="text-xs bg-zinc-800 px-2 py-1 rounded-md text-white font-mono">{stats?.totalUsers}</span>
            </button>
            <button onClick={() => setActiveTab('recipes')} className={`w-full text-left px-4 py-3 rounded-xl font-medium transition flex justify-between ${activeTab === 'recipes' ? 'bg-orange-500 text-white' : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'}`}>
              Manage Recipes <span className="text-xs bg-zinc-800 px-2 py-1 rounded-md text-white font-mono">{stats?.totalRecipes}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {activeTab === 'overview' && stats && (
          <div className="space-y-8">
            <h1 className="text-3xl font-black dark:text-white">Dashboard Overview</h1>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl shadow-lg border border-zinc-100 dark:border-zinc-800 hover:-translate-y-1 transition-transform">
                <div className="w-14 h-14 rounded-2xl bg-blue-100 dark:bg-blue-900/30 text-blue-500 flex items-center justify-center mb-6"><Users className="w-6 h-6"/></div>
                <h3 className="text-zinc-500 dark:text-zinc-400 font-bold mb-2 uppercase tracking-wide text-sm">Total Users</h3>
                <span className="text-5xl font-black dark:text-white">{stats.totalUsers}</span>
              </div>
              <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl shadow-lg border border-zinc-100 dark:border-zinc-800 hover:-translate-y-1 transition-transform">
                <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-500 flex items-center justify-center mb-6"><Utensils className="w-6 h-6"/></div>
                <h3 className="text-zinc-500 dark:text-zinc-400 font-bold mb-2 uppercase tracking-wide text-sm">Total Recipes</h3>
                <span className="text-5xl font-black dark:text-white">{stats.totalRecipes}</span>
              </div>
              <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl shadow-lg border border-zinc-100 dark:border-zinc-800 hover:-translate-y-1 transition-transform">
                <div className="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-900/30 text-amber-500 flex items-center justify-center mb-6"><Star className="w-6 h-6"/></div>
                <h3 className="text-zinc-500 dark:text-zinc-400 font-bold mb-2 uppercase tracking-wide text-sm">Total Reviews</h3>
                <span className="text-5xl font-black dark:text-white">{stats.totalReviews}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
               <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl shadow-lg border border-zinc-100 dark:border-zinc-800">
                 <h3 className="font-black text-xl mb-6 dark:text-white flex items-center gap-2">Recent Users</h3>
                 <div className="space-y-4">
                   {stats.recentUsers.map((u: any) => (
                     <div key={u._id} className="flex justify-between items-center p-4 bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-950 dark:hover:bg-zinc-800/80 rounded-2xl transition border border-transparent dark:border-zinc-800/50">
                       <div className="flex items-center gap-4">
                         <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-500 text-white flex items-center justify-center font-bold">
                           {u.name.charAt(0)}
                         </div>
                         <div>
                           <span className="block font-bold dark:text-zinc-200">{u.name}</span>
                           <span className="text-xs text-zinc-500">{u.email}</span>
                         </div>
                       </div>
                       <span className="text-xs bg-white border border-zinc-200 dark:border-zinc-700 dark:bg-zinc-900 px-3 py-1.5 rounded-lg font-bold text-zinc-500">{new Date(u.createdAt).toLocaleDateString()}</span>
                     </div>
                   ))}
                 </div>
               </div>
               
               <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl shadow-lg border border-zinc-100 dark:border-zinc-800">
                 <h3 className="font-black text-xl mb-6 dark:text-white flex items-center gap-2">Recent Recipes</h3>
                 <div className="space-y-4">
                   {stats.recentRecipes.map((r: any) => (
                     <div key={r._id} className="flex justify-between items-center p-4 bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-950 dark:hover:bg-zinc-800/80 rounded-2xl transition border border-transparent dark:border-zinc-800/50">
                       <div className="flex items-center gap-4">
                         <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-400 to-amber-500 text-white flex items-center justify-center font-bold">
                           <Utensils className="w-5 h-5" />
                         </div>
                         <div>
                           <span className="block font-bold dark:text-zinc-200 line-clamp-1">{r.title}</span>
                           <span className="text-xs text-zinc-500">by {r.user?.name || 'Unknown'}</span>
                         </div>
                       </div>
                       <span className="text-xs bg-orange-100 dark:bg-orange-900/30 text-orange-600 px-3 py-1.5 rounded-lg font-bold">{r.state}</span>
                     </div>
                   ))}
                 </div>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="space-y-6">
            <h1 className="text-3xl font-black dark:text-white mb-6">Manage Users</h1>
            <div className="bg-white dark:bg-zinc-900 rounded-3xl shadow-lg border border-zinc-100 dark:border-zinc-800 overflow-hidden">
               <div className="overflow-x-auto">
                 <table className="w-full text-left">
                   <thead className="bg-zinc-50 dark:bg-zinc-950/50 text-zinc-500 dark:text-zinc-400 text-sm uppercase tracking-wider font-bold">
                     <tr>
                       <th className="px-6 py-5">Name</th>
                       <th className="px-6 py-5">Email</th>
                       <th className="px-6 py-5">Role</th>
                       <th className="px-6 py-5">Points</th>
                       <th className="px-6 py-5 text-right">Actions</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                     {users.map(u => (
                       <tr key={u._id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition">
                         <td className="px-6 py-4 font-bold dark:text-zinc-200">{u.name}</td>
                         <td className="px-6 py-4 text-zinc-500 dark:text-zinc-400 font-medium">{u.email}</td>
                         <td className="px-6 py-4">
                           <span className={`text-xs px-3 py-1.5 rounded-lg font-black tracking-wide uppercase ${u.role === 'admin' ? 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400 border border-purple-200 dark:border-purple-800/50' : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700'}`}>
                             {u.role}
                           </span>
                         </td>
                         <td className="px-6 py-4 text-zinc-800 dark:text-zinc-200 font-black">{u.points}</td>
                         <td className="px-6 py-4 text-right">
                           <button 
                             onClick={() => handleDeleteUser(u._id)}
                             disabled={u.role === 'admin'}
                             className="p-2 rounded-xl text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition disabled:opacity-30 disabled:hover:text-zinc-400 disabled:hover:bg-transparent"
                           >
                             <Trash2 className="w-5 h-5"/>
                           </button>
                         </td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'recipes' && (
          <div className="space-y-6">
            <h1 className="text-3xl font-black dark:text-white mb-6">Manage Recipes</h1>
            <div className="bg-white dark:bg-zinc-900 rounded-3xl shadow-lg border border-zinc-100 dark:border-zinc-800 overflow-hidden">
               <div className="overflow-x-auto">
                 <table className="w-full text-left">
                   <thead className="bg-zinc-50 dark:bg-zinc-950/50 text-zinc-500 dark:text-zinc-400 text-sm uppercase tracking-wider font-bold">
                     <tr>
                       <th className="px-6 py-5 min-w-[250px]">Title</th>
                       <th className="px-6 py-5">Author</th>
                       <th className="px-6 py-5">Category</th>
                       <th className="px-6 py-5 text-right">Actions</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                     {recipes.map(r => (
                       <tr key={r._id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition">
                         <td className="px-6 py-4 font-bold dark:text-zinc-200 leading-tight">
                           <div className="line-clamp-2">{r.title}</div>
                         </td>
                         <td className="px-6 py-4 text-zinc-500 dark:text-zinc-400 font-medium whitespace-nowrap">{r.user?.name || 'Anonymous'}</td>
                         <td className="px-6 py-4 whitespace-nowrap">
                            <span className="text-xs bg-orange-100 dark:bg-orange-900/30 border border-orange-200 dark:border-orange-800/50 text-orange-600 px-2.5 py-1 rounded-md font-bold inline-block mr-2">{r.state}</span>
                            <span className="text-xs bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-500 px-2.5 py-1 rounded-md font-bold inline-block">{r.cuisineType}</span>
                         </td>
                         <td className="px-6 py-4 text-right">
                           <button 
                             onClick={() => handleDeleteRecipe(r._id)}
                             className="p-2 rounded-xl text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition"
                           >
                             <Trash2 className="w-5 h-5"/>
                           </button>
                         </td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
