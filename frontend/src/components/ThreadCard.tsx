import { Heart, MessageSquare } from "lucide-react"
import { Card } from "@/components/ui/card"

interface ThreadProps {
  content: string
  image?: string | null  
  user: {
    full_name: string
    username: string
    photo_profile?: string
  }
  likes_count: number
  replies_count: number
  is_liked: boolean
}

export default function ThreadCard({ content, image, user, likes_count, replies_count, is_liked }: ThreadProps) {
  return (
    <div className="p-6 border-0 shadow-none border-b border-zinc-800 rounded-none bg-transparent flex gap-4 hover:bg-zinc-900/50 transition cursor-pointer">
      <div className="w-10 h-10 rounded-full bg-zinc-700 flex-shrink-0 overflow-hidden">
        {user.photo_profile
          ? <img src={user.photo_profile} alt={user.username} className="w-full h-full object-cover" />
          : <div className="w-full h-full bg-zinc-600" />
        }
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className="font-bold text-white">{user.full_name || user.username}</span>
          <span className="text-zinc-500 text-sm">@{user.username}</span>
        </div>
        <p className="mt-2 text-zinc-200 leading-relaxed">{content}</p>

        {image && (
          <div className="mt-3">
            <img
              src={image}
              alt="thread image"
              className="max-h-80 rounded-xl object-cover w-full"
            />
          </div>
        )}

        <div className="flex gap-6 mt-4 text-zinc-500 text-sm">
          <button className={`flex items-center gap-2 transition ${is_liked ? 'text-red-500' : 'hover:text-red-500'}`}>
            <Heart size={18} fill={is_liked ? "currentColor" : "none"} /> {likes_count}
          </button>
          <button className="flex items-center gap-2 hover:text-blue-500 transition">
            <MessageSquare size={18} /> {replies_count}
          </button>
        </div>
      </div>
    </div>
  )
}