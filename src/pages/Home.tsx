import { useEffect, useRef, useState } from "react"
import { Image as ImageIcon, X } from "lucide-react"
import { useDispatch, useSelector } from "react-redux"
import { setThreads, setLoading, addThread, incrementRepliesCount } from "../store/threadSlice"
import { getThreads, createThread } from "../services/threadService"
import { getProfile } from "../services/profileService"
import { setProfile } from "../store/profileSlice"
import ThreadCard from "../components/ThreadCard"
import LeftSidebar from "../components/LeftSidebar"
import RightSidebar from "../components/RightSidebar"
import type { AppDispatch, RootState } from "../store"

function Home() {
  const dispatch = useDispatch<AppDispatch>()
  const user = useSelector((state: RootState) => state.auth.user)
  const profile = useSelector((state: RootState) => state.profile.profile)
  const { threads, loading } = useSelector((state: RootState) => state.thread)

  const [content, setContent] = useState('')
  const [images, setImages] = useState<File[]>([])
  const [imagePreviews, setImagePreviews] = useState<string[]>([])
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

  // Fetch user profile
  useEffect(() => {
    if (profile) return

    const fetchProfile = async () => {
      try {
        const data = await getProfile()
        dispatch(setProfile(data))
      } catch (err) {
        console.error(err)
      }
    }

    fetchProfile()
  }, [dispatch, profile])

  // WebSocket connection
  useEffect(() => {
    if (!user) return
    const ws = new WebSocket(`ws://localhost:3000?userId=${user.id}`)

    ws.onmessage = (event) => {
      const message = JSON.parse(event.data)
      if (message.type === 'NEW_THREAD') {
        dispatch(addThread(message.data))
      }
      if (message.type === 'NEW_REPLY') {
        dispatch(incrementRepliesCount(message.threadId))
      }
    }

    ws.onopen = () => console.log('✅ WebSocket connected')
    ws.onclose = () => console.log('❌ WebSocket disconnected')

    return () => ws.close()
  }, [user])

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files ?? [])
    if (selectedFiles.length > 0) {
      const nextFiles = [...images, ...selectedFiles].slice(0, 10)
      setImages(nextFiles)
      setImagePreviews(nextFiles.map((file) => URL.createObjectURL(file)))
    }
  }

  const handlePost = async () => {
    if (!content.trim() && images.length === 0) return
    setPosting(true)
    try {
      await createThread(content, images)
      setContent('')
      setImages([])
      setImagePreviews([])
    } catch (err) {
      console.error('Gagal posting thread:', err)
    } finally {
      setPosting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#1d1d1d] text-white flex justify-center font-sans">
      <div className="flex w-full max-w-[1650px]">

        {/* LEFT SIDEBAR */}
        <aside>
          <LeftSidebar />
        </aside>

        {/* CENTER TIMELINE */}
        <div className="flex min-w-0 flex-1 justify-center">
        <main className="w-full max-w-[760px] border-r border-zinc-800 min-h-screen">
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
              {imagePreviews.length > 0 && (
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {imagePreviews.map((preview, index) => (
                    <div key={preview} className="relative inline-block">
                      <img src={preview} alt={`preview-${index + 1}`} className="h-40 w-full rounded-lg object-cover" />
                      <button
                        onClick={() => {
                          setImages((prev) => prev.filter((_, currentIndex) => currentIndex !== index))
                          setImagePreviews((prev) => prev.filter((_, currentIndex) => currentIndex !== index))
                        }}
                        className="absolute top-1 right-1 bg-black/60 rounded-full p-1 hover:bg-black"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <div className="flex justify-between items-center mt-4">
                <button onClick={() => fileInputRef.current?.click()} className="text-[#04a51e] hover:bg-zinc-800 p-2 rounded-lg transition">
                  <ImageIcon size={24} />
                </button>
                <input ref={fileInputRef} type="file" accept="image/*" multiple onChange={handleImageChange} className="hidden" />
                <button
                  onClick={handlePost}
                  disabled={posting || (!content.trim() && images.length === 0)}
                  className="bg-[#04a51e] px-6 py-1.5 rounded-full font-bold text-sm disabled:opacity-50 hover:bg-[#038d1a] transition"
                >
                  {posting ? 'Posting...' : 'Post'}
                </button>
              </div>
              {images.length > 0 && (
                <p className="mt-2 text-xs text-zinc-500">{images.length}/10 images selected</p>
              )}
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
        </div>

        {/* RIGHT SIDEBAR */}
        <RightSidebar />

      </div>
    </div>
  )
}

export default Home
