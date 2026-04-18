import { Heart, MessageSquare } from "lucide-react"
import { useNavigate, useLocation } from "react-router-dom"
import { useDispatch } from "react-redux"
import { toggleLikeInStore } from "../store/threadSlice"
import { toggleLike } from "../services/likeService"
import type { AppDispatch } from "../store"
import { useState } from "react"
import { useSelector } from "react-redux"
import type { RootState } from "../store"

interface ThreadProps {
  id: number
  content: string
  image?: string | null
  images?: string[]
  user: { id: number; full_name: string; username: string; photo_profile?: string }
  likes_count: number
  replies_count: number
  is_liked: boolean
}

export default function ThreadCard({ id, content, image, images, user, likes_count, replies_count, is_liked }: ThreadProps) {
  const navigate = useNavigate()
  const dispatch = useDispatch<AppDispatch>()
  const location = useLocation()
  const authUser = useSelector((state: RootState) => state.auth.user)
  const [liked, setLiked] = useState(is_liked)
  const [likesCount, setLikesCount] = useState(likes_count)
  const threadImages = images?.length ? images : image ? [image] : []

  const handleLike = async (e: React.MouseEvent) => {
    e.stopPropagation() // biar tidak trigger navigate
    setLiked(prev => !prev)
    setLikesCount(prev => liked ? prev - 1 : prev + 1)
    dispatch(toggleLikeInStore(id))
    try {
      await toggleLike(id)
    } catch {
      setLiked(prev => !prev)
      setLikesCount(prev => liked ? prev + 1 : prev - 1)
    }
  }

  return (
    <div
      onClick={() => navigate(`/thread/${id}`, {
        state: { background: location }
      })}
      className="p-6 border-b border-zinc-800 flex gap-4 hover:bg-zinc-900/50 transition cursor-pointer"
    >
      <div className="w-10 h-10 rounded-full bg-zinc-700 flex-shrink-0 overflow-hidden">
        {user.photo_profile
          ? <img src={user.photo_profile} alt={user.username} className="w-full h-full object-cover" />
          : <div className="w-full h-full bg-zinc-600" />
        }
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              navigate(authUser?.id === user.id ? '/profile' : `/profile/${user.id}`)
            }}
            className="font-bold hover:underline"
          >
            {user.full_name || user.username}
          </button>
          <span className="text-zinc-500 text-sm">@{user.username}</span>
        </div>
        <p className="mt-2 text-zinc-200 leading-relaxed">{content}</p>
        {threadImages.length > 0 && (
          <div className={`mt-3 grid gap-2 ${threadImages.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
            {threadImages.slice(0, 4).map((threadImage, index) => (
              <img
                key={`${id}-${index}`}
                src={threadImage}
                alt={`thread-${index + 1}`}
                className={`rounded-xl object-cover w-full ${threadImages.length === 1 ? 'max-h-64' : 'h-56'}`}
              />
            ))}
          </div>
        )}
        <div className="flex gap-6 mt-4 text-zinc-500 text-sm">
          <button onClick={handleLike} className={`flex items-center gap-2 transition ${liked ? 'text-red-500' : 'hover:text-red-500'}`}>
            <Heart size={18} fill={liked ? 'currentColor' : 'none'} /> {likesCount}
          </button>
          <button className="flex items-center gap-2 hover:text-blue-500 transition">
            <MessageSquare size={18} /> {replies_count}
          </button>
        </div>
      </div>
    </div>
  )
}
