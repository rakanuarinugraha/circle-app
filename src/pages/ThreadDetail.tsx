import { useEffect, useRef, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { Heart, MessageSquare, Image as ImageIcon, X, ArrowLeft } from "lucide-react"
import { useDispatch, useSelector } from "react-redux"
import { getThreadById } from "../services/threadService"
import { getReplies, createReply } from "../services/replyService"
import { toggleLike } from "../services/likeService"
import { toggleLikeInStore, incrementRepliesCount } from "../store/threadSlice"
import type { AppDispatch, RootState } from "../store"

interface Reply {
  id: number
  content: string
  image?: string | null
  user: { id: number; full_name: string; username: string; photo_profile?: string }
  created_at: string
}

export default function ThreadDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch<AppDispatch>()
  const user = useSelector((state: RootState) => state.auth.user)

  const [thread, setThread] = useState<any>(null)
  const [replies, setReplies] = useState<Reply[]>([])
  const [loading, setLoading] = useState(true)
  const [replyContent, setReplyContent] = useState('')
  const [replyImage, setReplyImage] = useState<File | null>(null)
  const [replyImagePreview, setReplyImagePreview] = useState<string | null>(null)
  const [posting, setPosting] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const [likesCount, setLikesCount] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const threadImages = thread?.images?.length ? thread.images : thread?.image ? [thread.image] : []

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [threadData, repliesData] = await Promise.all([
          getThreadById(Number(id)),
          getReplies(Number(id))
        ])
        setThread(threadData)
        setIsLiked(threadData.is_liked)
        setLikesCount(threadData.likes_count)
        setReplies(repliesData)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [id])

  // WebSocket realtime
  useEffect(() => {
    if (!user) return
    const ws = new WebSocket(`ws://localhost:3000?userId=${user.id}`)

    ws.onmessage = (event) => {
      const message = JSON.parse(event.data)

      if (message.type === 'NEW_REPLY' && message.threadId === Number(id)) {
        setReplies(prev => [...prev, message.data])
        dispatch(incrementRepliesCount(Number(id)))
      }
    }

    return () => ws.close()
  }, [user, id])

  const handleLike = async () => {
    const prevLiked = isLiked
    const prevCount = likesCount
    setIsLiked(!isLiked)
    setLikesCount(prev => isLiked ? prev - 1 : prev + 1)
    dispatch(toggleLikeInStore(Number(id)))
    try {
      await toggleLike(Number(id))
    } catch {
      setIsLiked(prevLiked)
      setLikesCount(prevCount)
    }
  }

  const handleReply = async () => {
    if (!replyContent.trim() && !replyImage) return
    setPosting(true)
    try {
      await createReply(Number(id), replyContent, replyImage || undefined)
      setReplyContent('')
      setReplyImage(null)
      setReplyImagePreview(null)
    } catch (err) {
      console.error(err)
    } finally {
      setPosting(false)
    }
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setReplyImage(file)
      setReplyImagePreview(URL.createObjectURL(file))
    }
  }

  if (loading) return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center">
      <p className="text-white">Loading...</p>
    </div>
  )

  if (!thread) return null

  return (
    // Overlay backdrop
    <div
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
      onClick={() => navigate(-1)}
    >
      {/* Modal container - stop propagation biar klik dalam modal tidak tutup */}
      <div
        className="bg-[#1d1d1d] rounded-xl w-full max-w-5xl h-[90vh] flex overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >

        {/* KIRI - Thread utama */}
        <div className="flex-1 border-r border-zinc-800 flex flex-col">

          {/* Header */}
          <div className="flex items-center gap-3 p-4 border-b border-zinc-800">
            <button onClick={() => navigate(-1)} className="hover:bg-zinc-800 p-2 rounded-full transition text-white">
              <ArrowLeft size={20} />
            </button>
            <h2 className="text-white font-bold text-lg">Status</h2>
          </div>

          {/* Thread content - scrollable */}
          <div className="flex-1 overflow-y-auto p-6 text-white">
            {/* User info */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-zinc-700 flex-shrink-0 overflow-hidden">
                {thread.user?.photo_profile
                  ? <img src={thread.user.photo_profile} className="w-full h-full object-cover" alt="" />
                  : <div className="w-full h-full bg-zinc-600" />
                }
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => navigate(user?.id === thread.user?.id ? '/profile' : `/profile/${thread.user?.id}`)}
                  className="font-bold hover:underline"
                >
                  {thread.user?.full_name || thread.user?.username}
                </button>
                <p className="text-zinc-400 text-sm">@{thread.user?.username}</p>
              </div>
            </div>

            {/* Content */}
            <p className="text-lg leading-relaxed mb-4">{thread.content}</p>

            {/* Image */}
            {threadImages.length > 0 && (
              <div className={`mb-4 grid gap-3 ${threadImages.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
                {threadImages.map((threadImage: string, index: number) => (
                  <img
                    key={`${thread.id}-${index}`}
                    src={threadImage}
                    alt={`thread-${index + 1}`}
                    className={`rounded-xl w-full object-cover ${threadImages.length === 1 ? 'max-h-80' : 'h-64'}`}
                  />
                ))}
              </div>
            )}

            {/* Timestamp */}
            <p className="text-zinc-500 text-sm mb-4 border-b border-zinc-800 pb-4">
              {new Date(thread.created_at).toLocaleString('id-ID', {
                hour: '2-digit', minute: '2-digit',
                day: 'numeric', month: 'long', year: 'numeric'
              })}
            </p>

            {/* Stats */}
            <div className="flex gap-6 text-sm mb-4 border-b border-zinc-800 pb-4">
              <span><strong>{replies.length}</strong> <span className="text-zinc-400">Replies</span></span>
              <span><strong>{likesCount}</strong> <span className="text-zinc-400">Likes</span></span>
            </div>

            {/* Like & Reply buttons */}
            <div className="flex gap-6 text-zinc-400 text-sm">
              <button
                onClick={handleLike}
                className={`flex items-center gap-2 transition ${isLiked ? 'text-red-500' : 'hover:text-red-500'}`}
              >
                <Heart size={20} fill={isLiked ? 'currentColor' : 'none'} />
                <span>{isLiked ? 'Liked' : 'Like'}</span>
              </button>
              <button className="flex items-center gap-2 hover:text-blue-400 transition">
                <MessageSquare size={20} />
                <span>Reply</span>
              </button>
            </div>
          </div>

          {/* Reply input - fixed di bawah */}
          <div className="border-t border-zinc-800 p-4 flex gap-3">
            <div className="w-9 h-9 rounded-full bg-zinc-700 flex-shrink-0" />
            <div className="flex-1">
              <input
                type="text"
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleReply()}
                placeholder="Type your reply!"
                className="w-full bg-transparent outline-none text-white placeholder-zinc-500 text-sm"
              />
              {replyImagePreview && (
                <div className="relative mt-2 inline-block">
                  <img src={replyImagePreview} className="max-h-24 rounded-lg" alt="preview" />
                  <button
                    onClick={() => { setReplyImage(null); setReplyImagePreview(null) }}
                    className="absolute top-1 right-1 bg-black/60 rounded-full p-1"
                  >
                    <X size={12} />
                  </button>
                </div>
              )}
              <div className="flex justify-between items-center mt-2">
                <button onClick={() => fileInputRef.current?.click()} className="text-[#04a51e] p-1">
                  <ImageIcon size={18} />
                </button>
                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                <button
                  onClick={handleReply}
                  disabled={posting || (!replyContent.trim() && !replyImage)}
                  className="bg-[#04a51e] px-4 py-1 rounded-full font-bold text-sm text-white disabled:opacity-50 hover:bg-[#038d1a] transition"
                >
                  {posting ? 'Posting...' : 'Reply'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* KANAN - List Replies */}
        <div className="w-[420px] flex flex-col">
          <div className="p-4 border-b border-zinc-800">
            <h3 className="text-white font-bold">Replies</h3>
          </div>

          <div className="flex-1 overflow-y-auto">
            {replies.length === 0 ? (
              <div className="p-6 text-center text-zinc-500 text-sm">No replies yet. Be the first!</div>
            ) : (
              replies.map((reply) => (
                <div key={reply.id} className="p-4 border-b border-zinc-800 flex gap-3 hover:bg-zinc-900/40 transition">
                  <div className="w-9 h-9 rounded-full bg-zinc-700 flex-shrink-0 overflow-hidden">
                    {reply.user?.photo_profile
                      ? <img src={reply.user.photo_profile} className="w-full h-full object-cover" alt="" />
                      : <div className="w-full h-full bg-zinc-600" />
                    }
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-white text-sm">{reply.user?.full_name || reply.user?.username}</span>
                      <span className="text-zinc-500 text-xs">@{reply.user?.username}</span>
                      <span className="text-zinc-600 text-xs ml-auto">
                        {new Date(reply.created_at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="mt-1 text-zinc-200 text-sm leading-relaxed">{reply.content}</p>
                    {reply.image && (
                      <img src={reply.image} alt="reply" className="mt-2 rounded-lg max-h-40 object-cover" />
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  )
}
