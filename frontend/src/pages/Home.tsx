import { useEffect } from "react";
import { Home as HomeIcon, Search, Heart, User, LogOut, Image as ImageIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/authSlice";
import { getThreads } from "../services/threadService";
import ThreadCard from "../components/ThreadCard";
import { setLoading, setThreads } from "../store/threadSlice";
import type { AppDispatch, RootState } from "../store";

function Home() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  
  // Ambil data user dari global state Redux
  const user = useSelector((state: RootState) => state.auth.user);
  
  const { threads, loading } = useSelector((state: RootState) => state.thread)

  useEffect(() => {
  const fetchThreads = async () => {
    dispatch(setLoading(true))
    try {
      const data = await getThreads()
      dispatch(setThreads(data))
    } catch (err) {
      console.error("Gagal mengambil thread:", err)
    } finally {
      dispatch(setLoading(false))
    }
  }
  fetchThreads()
}, []);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#1d1d1d] text-white flex justify-center font-sans">
      <div className="container max-w-7xl flex">
        
        {/* === LEFT SIDEBAR === */}
        <aside className="w-1/4 p-6 flex flex-col justify-between sticky top-0 h-screen border-r border-zinc-800">
          <div>
            <h1 className="text-5xl font-extrabold text-[#04a51e] mb-8">circle</h1>
            <nav className="space-y-6">
              <NavItem icon={<HomeIcon />} label="Home" active />
              <NavItem icon={<Search />} label="Search" />
              <NavItem icon={<Heart />} label="Follows" />
              <NavItem icon={<User />} label="Profile" />
            </nav>
            <button className="w-full bg-[#04a51e] hover:bg-[#038d1a] mt-8 py-3 rounded-full font-bold transition">
              Create Post
            </button>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-3 text-zinc-400 hover:text-white transition p-2">
            <LogOut size={20} />
            <span className="font-semibold">Logout</span>
          </button>
        </aside>

        {/* === CENTER TIMELINE === */}
        <main className="flex-1 border-r border-zinc-800 min-h-screen">
          <header className="p-6 border-b border-zinc-800 sticky top-0 bg-[#1d1d1d]/80 backdrop-blur-md z-10">
            <h2 className="text-xl font-bold">Home</h2>
          </header>

          {/* Create Post Input */}
          <div className="p-6 border-b border-zinc-800 flex gap-4">
            {/* Gunakan foto profile user jika ada */}
            <div className="w-10 h-10 rounded-full bg-zinc-700 flex-shrink-0 overflow-hidden">
                <div className="w-full h-full bg-zinc-600" />
            </div>
            <div className="flex-1">
              <input type="text" placeholder="What is happening?!" className="w-full bg-transparent outline-none text-lg placeholder-zinc-500" />
              <div className="flex justify-between items-center mt-4">
                <button className="text-[#04a51e] hover:bg-zinc-800 p-2 rounded-lg transition"><ImageIcon size={24} /></button>
                <button className="bg-[#04a51e] px-6 py-1.5 rounded-full font-bold text-sm">Post</button>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="p-10 text-center text-zinc-500 font-medium">Loading feeds...</div>
          ) : (
            threads.map((thread: any) => (
              <ThreadCard key={thread.id} {...thread} />
            ))
          )}
        </main>

        {/* === RIGHT SIDEBAR === */}
        <aside className="w-1/3 p-6 space-y-6 sticky top-0 h-screen overflow-y-auto">
          <div className="bg-[#262626] rounded-xl p-4 overflow-hidden">
            <h3 className="font-bold mb-4">My Profile</h3>
            <div className="h-20 bg-gradient-to-r from-green-200 to-yellow-200 rounded-lg relative mb-12">
                <div className="absolute -bottom-8 left-4 w-16 h-16 rounded-full border-4 border-[#262626] bg-zinc-700" />
            </div>
            <div className="flex justify-end">
              <button className="border border-white px-4 py-1 rounded-full text-xs font-bold hover:bg-white hover:text-black transition">Edit Profile</button>
            </div>
            <div className="mt-2">
              {/* Tampilkan Nama & Username asli dari database */}
              <h4 className="text-xl font-bold">{user?.fullName || "Circle User"}</h4>
              <p className="text-zinc-500 text-sm">@{user?.username || "username"}</p>
              <p className="mt-2 text-sm text-zinc-300">Alif Wibu 😎</p>
              <div className="flex gap-4 mt-4 text-sm">
                <p><span className="font-bold">0</span> <span className="text-zinc-500">Following</span></p>
                <p><span className="font-bold">0</span> <span className="text-zinc-500">Followers</span></p>
              </div>
            </div>
          </div>
          
          <div className="bg-[#262626] rounded-xl p-4">
            <h3 className="font-bold mb-4 text-sm">Suggested for you</h3>
            <p className="text-xs text-zinc-500">No suggestions yet.</p>
          </div>
        </aside>

      </div>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: any, label: string, active?: boolean }) {
  return (
    <div className={`flex items-center gap-4 cursor-pointer hover:text-[#04a51e] transition ${active ? 'text-[#04a51e]' : 'text-white'}`}>
      {icon}
      <span className="text-xl font-semibold">{label}</span>
    </div>
  );
}

export default Home;