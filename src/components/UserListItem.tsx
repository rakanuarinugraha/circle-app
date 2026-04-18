import { useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import type { RootState } from "../store"

interface UserListItemProps {
  user: {
    id: number
    username: string
    fullName?: string | null
    name?: string | null
    bio?: string | null
    avatar?: string | null
    followers?: number
    is_following?: boolean
  }
  actionLabel?: string
  onAction?: () => void
}

export default function UserListItem({ user, actionLabel, onAction }: UserListItemProps) {
  const navigate = useNavigate()
  const authUser = useSelector((state: RootState) => state.auth.user)

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl px-3 py-3 hover:bg-zinc-900/50 transition">
      <button
        type="button"
        onClick={() => navigate(authUser?.id === user.id ? '/profile' : `/profile/${user.id}`)}
        className="flex min-w-0 flex-1 items-center gap-3 text-left"
      >
        <div className="w-11 h-11 rounded-full bg-zinc-700 overflow-hidden flex-shrink-0">
          {user.avatar
            ? <img src={user.avatar} className="w-full h-full object-cover" alt={user.username} />
            : <div className="w-full h-full bg-zinc-600" />
          }
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-sm truncate">{user.fullName || user.name || user.username}</p>
          <p className="text-zinc-500 text-xs truncate">@{user.username}</p>
          {user.bio && <p className="text-zinc-400 text-xs truncate mt-1">{user.bio}</p>}
          {typeof user.followers === 'number' && (
            <p className="text-zinc-500 text-xs mt-1">{user.followers} followers</p>
          )}
        </div>
      </button>

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className={`px-3 py-1 rounded-full text-xs font-semibold border transition ${
            actionLabel === 'Following'
              ? 'border-zinc-500 text-zinc-300 hover:bg-zinc-700'
              : 'border-white text-white hover:bg-white hover:text-black'
          }`}
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}
