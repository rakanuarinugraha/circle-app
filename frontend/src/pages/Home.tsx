import { Home as HomeIcon, Search, Heart, User, LogOut, Image as ImageIcon } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux"
import { logout } from "../store/authSlice"
import type { AppDispatch, RootState } from "../store"

function Home() {
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
  const isDark = useSelector((state: RootState) => state.theme.isDark)
  const user = useSelector((state: RootState) => state.auth.user)

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-[#1d1d1d] text-white flex justify-center">
      <div className="container max-w-7xl flex">
        
        {/* === LEFT SIDEBAR === */}
        <aside className="w-1/4 p-6 flex flex-col justify-between sticky top-0 h-screen border-r border-zinc-800">
          <div>
            <h1 className="text-5xl font-extrabold text-[#04a51e] mb-8 font-circle">circle</h1>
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
        <main className="flex-1 border-r border-zinc-800">
          <header className="p-6 border-b border-zinc-800">
            <h2 className="text-xl font-bold">Home</h2>
          </header>

          {/* Create Post Input */}
          <div className="p-6 border-b border-zinc-800 flex gap-4">
            <div className="w-10 h-10 rounded-full bg-zinc-700 flex-shrink-0" />
            <div className="flex-1">
              <input 
                type="text" 
                placeholder="What is happening?!" 
                className="w-full bg-transparent outline-none text-lg placeholder-zinc-500"
              />
              <div className="flex justify-between items-center mt-4">
                <button className="text-[#04a51e] hover:bg-zinc-800 p-2 rounded-lg transition">
                  <ImageIcon size={24} />
                </button>
                <button className="bg-[#04a51e] px-6 py-1.5 rounded-full font-bold text-sm">Post</button>
              </div>
            </div>
          </div>

          {/* Dummy Post */}
          <div className="p-6 border-b border-zinc-800 flex gap-4 hover:bg-zinc-900/50 transition cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-orange-400 flex-shrink-0" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold">Indah Pra Karya</span>
                <span className="text-zinc-500 text-sm">@indahpra • 4h</span>
              </div>
              <p className="mt-2 text-zinc-200 leading-relaxed">
                Kalian pernah ga sih bet on saving? Jadi by calculation sebenernya kita ga survive sampe tanggal tertentu...
              </p>
              <div className="flex gap-6 mt-4 text-zinc-500 text-sm">
                <button className="flex items-center gap-2 hover:text-red-500 transition"><Heart size={18} /> 36</button>
                <button className="flex items-center gap-2 hover:text-blue-500 transition">381 Replies</button>
              </div>
            </div>
          </div>
        </main>

        {/* === RIGHT SIDEBAR (Widgets) === */}
        <aside className="w-1/3 p-6 space-y-6 sticky top-0 h-screen overflow-y-auto">
          {/* My Profile Widget */}
          <div className="bg-[#262626] rounded-xl p-4 overflow-hidden">
            <h3 className="font-bold mb-4">My Profile</h3>
            <div className="h-20 bg-gradient-to-r from-green-200 to-yellow-200 rounded-lg relative mb-12">
               <div className="absolute -bottom-8 left-4 w-16 h-16 rounded-full border-4 border-[#262626] bg-zinc-700" />
            </div>
            <div className="flex justify-end">
              <button className="border border-white px-4 py-1 rounded-full text-xs font-bold hover:bg-white hover:text-black transition">Edit Profile</button>
            </div>
            <div className="mt-2">
              <h4 className="text-xl font-bold">✨ Stella Audhina ✨</h4>
              <p className="text-zinc-500 text-sm">@audhinafh</p>
              <p className="mt-2 text-sm">picked over by the worms, and weird fishes</p>
              <div className="flex gap-4 mt-4 text-sm">
                <p><span className="font-bold">291</span> <span className="text-zinc-500">Following</span></p>
                <p><span className="font-bold">23</span> <span className="text-zinc-500">Followers</span></p>
              </div>
            </div>
          </div>

          {/* Suggested For You */}
          <div className="bg-[#262626] rounded-xl p-4">
            <h3 className="font-bold mb-4">Suggested for you</h3>
            <div className="space-y-4">
              <SuggestItem name="Mohammed Jawahir" username="em.jawahir" />
              <SuggestItem name="Shakia Kimathi" username="shakiakim" />
              <SuggestItem name="Naveen Singh" username="naveeeen" />
            </div>
          </div>

          <footer className="bg-[#262626] rounded-xl p-4 text-xs text-zinc-500">
             <p>Developed by Your Name • Powered by DumbWays</p>
          </footer>
        </aside>

      </div>
    </div>
  );
}

// Sub-komponen
function NavItem({ icon, label, active = false }: { icon: any, label: string, active?: boolean }) {
  return (
    <div className={`flex items-center gap-4 cursor-pointer hover:text-[#04a51e] transition ${active ? 'text-[#04a51e]' : 'text-white'}`}>
      {icon}
      <span className="text-xl font-semibold">{label}</span>
    </div>
  );
}

function SuggestItem({ name, username }: { name: string, username: string }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-zinc-600" />
        <div>
          <p className="text-sm font-bold">{name}</p>
          <p className="text-xs text-zinc-500">@{username}</p>
        </div>
      </div>
      <button className="border border-zinc-500 px-3 py-1 rounded-full text-xs hover:bg-white hover:text-black transition">Follow</button>
    </div>
  );
}

export default Home;