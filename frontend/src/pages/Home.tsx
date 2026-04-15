import { useEffect, useRef, useState } from "react"
import { Home as HomeIcon, Search, Heart, User, LogOut, Image as ImageIcon, X } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { logout } from "../store/authSlice"
import { setThreads, setLoading, addThread } from "../store/threadSlice"
import { getThreads, createThread } from "../services/threadService"
import ThreadCard from "../components/ThreadCard"
import type { AppDispatch, RootState } from "../store"

function Home() {
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
  const user = useSelector((state: RootState) => state.auth.user)
  const { threads, loading } = useSelector((state: RootState) => state.thread)

  const [content, setContent] = useState('')
  const [image, setImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [posting, setPosting] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Fetch threads
  useEffect(() => {
    const fetchThreads = async () => {
      dispatch(setLoading(true))
      try {
        const data = await getThreads()
        dispatch(setThreads(data))
      } catch (err) {
        console.error('Gagal mengambil thread:', err)
      } finally {
        dispatch(setLoading(false))
      }
    }
    fetchThreads()
  }, [])

  // WebSocket connection
  useEffect(() => {
    if (!user) return
    const ws = new WebSocket(`ws://localhost:3000?userId=${user.id}`)

    ws.onmessage = (event) => {
      const message = JSON.parse(event.data)
      if (message.type === 'NEW_THREAD') {
        dispatch(addThread(message.data))
      }
    }

    ws.onopen = () => console.log('✅ WebSocket connected')
    ws.onclose = () => console.log('❌ WebSocket disconnected')

    return () => ws.close()
  }, [user])

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setImage(file)
      setImagePreview(URL.createObjectURL(file))
    }
  }

  const handlePost = async () => {
    if (!content.trim() && !image) return
    setPosting(true)
    try {
      await createThread(content, image || undefined)
      setContent('')
      setImage(null)
      setImagePreview(null)
    } catch (err) {
      console.error('Gagal posting thread:', err)
    } finally {
      setPosting(false)
    }
  }

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-[#1d1d1d] text-white flex justify-center font-sans">
      <div className="container max-w-7xl flex">

        {/* LEFT SIDEBAR */}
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
          <button onClick={handleLogout} className="flex items-center gap-3 text-zinc-400 hover:text-red-500 transition p-2">
            <LogOut size={20} />
            <span className="font-semibold">Logout</span>
          </button>
        </aside>

        {/* CENTER TIMELINE */}
        <main className="flex-1 border-r border-zinc-800 min-h-screen">
          <header className="p-6 border-b border-zinc-800 sticky top-0 bg-[#1d1d1d]/80 backdrop-blur-md z-10">
            <h2 className="text-xl font-bold">Home</h2>
          </header>

          {/* Create Post */}
          <div className="p-6 border-b border-zinc-800 flex gap-4">
            <div className="w-10 h-10 rounded-full bg-zinc-700 flex-shrink-0" />
            <div className="flex-1">
              <input
                type="text"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="What is happening?!"
                className="w-full bg-transparent outline-none text-lg placeholder-zinc-500"
              />
              {imagePreview && (
                <div className="relative mt-3 inline-block">
                  <img src={imagePreview} alt="preview" className="max-h-48 rounded-lg object-cover" />
                  <button
                    onClick={() => { setImage(null); setImagePreview(null) }}
                    className="absolute top-1 right-1 bg-black/60 rounded-full p-1 hover:bg-black"
                  >
                    <X size={14} />
                  </button>
                </div>
              )}
              <div className="flex justify-between items-center mt-4">
                <button onClick={() => fileInputRef.current?.click()} className="text-[#04a51e] hover:bg-zinc-800 p-2 rounded-lg transition">
                  <ImageIcon size={24} />
                </button>
                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                <button
                  onClick={handlePost}
                  disabled={posting || (!content.trim() && !image)}
                  className="bg-[#04a51e] px-6 py-1.5 rounded-full font-bold text-sm disabled:opacity-50 hover:bg-[#038d1a] transition"
                >
                  {posting ? 'Posting...' : 'Post'}
                </button>
              </div>
            </div>
          </div>

          {/* Thread List */}
          {loading ? (
            <div className="p-10 text-center text-zinc-500">Loading feeds...</div>
          ) : (
            threads.map((thread) => (
              <ThreadCard key={thread.id} {...thread} />
            ))
          )}
        </main>

        {/* RIGHT SIDEBAR */}
        <aside className="w-1/3 p-6 space-y-6 sticky top-0 h-screen overflow-y-auto">
          <div className="bg-[#262626] rounded-xl p-4 overflow-hidden">
            <h3 className="font-bold mb-4">My Profile</h3>
            <div className="h-20 bg-gradient-to-r from-green-200 to-yellow-200 rounded-lg relative mb-12">
              <div className="absolute -bottom-8 left-4 w-16 h-16 rounded-full border-4 border-[#262626] bg-zinc-700" />
            </div>
            <div className="flex justify-end">
              <button className="border border-white px-4 py-1 rounded-full text-xs font-bold hover:bg-white hover:text-black transition">
                Edit Profile
              </button>
            </div>
            <div className="mt-2">
              <h4 className="text-xl font-bold">{user?.fullName || 'Circle User'}</h4>
              <p className="text-zinc-500 text-sm">@{user?.username || 'username'}</p>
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
  )
}

function NavItem({ icon, label, active = false }: { icon: any, label: string, active?: boolean }) {
  return (
    <div className={`flex items-center gap-4 cursor-pointer hover:text-[#04a51e] transition ${active ? 'text-[#04a51e]' : 'text-white'}`}>
      {icon}
      <span className="text-xl font-semibold">{label}</span>
    </div>
  )
}

export default Home