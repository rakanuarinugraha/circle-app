import { useState } from "react"
import { Search as SearchIcon } from "lucide-react"
import { useDispatch } from "react-redux"
import LeftSidebar from "../components/LeftSidebar"
import RightSidebar from "../components/RightSidebar"
import UserListItem from "../components/UserListItem"
import { searchUsers } from "../services/searchService"
import { followUser, unfollowUser } from "../services/profileService"
import { updateFollowCounts } from "../store/profileSlice"
import type { AppDispatch } from "../store"
import type { FormEvent } from "react"

type SearchUser = {
  id: number
  username: string
  fullName?: string | null
  name?: string | null
  bio?: string | null
  avatar?: string | null
  followers?: number
  is_following?: boolean
}

export default function Search() {
  const dispatch = useDispatch<AppDispatch>()
  const [keyword, setKeyword] = useState("")
  const [users, setUsers] = useState<SearchUser[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSearch = async (event?: FormEvent) => {
    event?.preventDefault()
    if (!keyword.trim()) {
      setUsers([])
      setError("")
      return
    }

    setLoading(true)
    setError("")

    try {
      const data = await searchUsers(keyword.trim())
      setUsers(data)
    } catch (err) {
      console.error(err)
      setError("Failed to fetch user data. Please try again later.")
    } finally {
      setLoading(false)
    }
  }

  const handleToggleFollow = async (userId: number, isFollowing: boolean) => {
    try {
      if (isFollowing) {
        await unfollowUser(userId)
        dispatch(updateFollowCounts({ followingDelta: -1 }))
      } else {
        await followUser(userId)
        dispatch(updateFollowCounts({ followingDelta: 1 }))
      }

      setUsers((prev) =>
        prev.map((user) => {
          if (user.id !== userId) return user

          return {
            ...user,
            is_following: !isFollowing,
            followers: typeof user.followers === 'number'
              ? user.followers + (isFollowing ? -1 : 1)
              : user.followers
          }
        })
      )
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="min-h-screen bg-[#1d1d1d] text-white flex justify-center">
      <div className="flex w-full max-w-[1650px]">
        <aside>
          <LeftSidebar />
        </aside>

        <div className="flex min-w-0 flex-1 justify-center">
        <main className="w-full max-w-[760px] border-r border-zinc-800 min-h-screen">
          <header className="p-6 border-b border-zinc-800 sticky top-0 bg-[#1d1d1d]/80 backdrop-blur-md z-10">
            <form onSubmit={handleSearch} className="flex items-center gap-3 rounded-full bg-zinc-800 px-4 py-3">
              <SearchIcon size={18} className="text-zinc-500" />
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Search users by name or username"
                className="w-full bg-transparent outline-none text-sm placeholder-zinc-500"
              />
            </form>
          </header>

          <div className="p-4">
            {loading && <div className="p-8 text-center text-zinc-500">Searching users...</div>}
            {!loading && error && <div className="p-8 text-center text-red-400">{error}</div>}
            {!loading && !error && users.length === 0 && keyword.trim() && (
              <div className="p-8 text-center text-zinc-500">No users found for "{keyword}".</div>
            )}
            {!loading && !error && !keyword.trim() && (
              <div className="p-8 text-center text-zinc-500">Start typing a name or username to search.</div>
            )}
            {!loading && !error && users.map((user) => (
              <UserListItem
                key={user.id}
                user={user}
                actionLabel={user.is_following ? 'Following' : 'Follow'}
                onAction={() => handleToggleFollow(user.id, Boolean(user.is_following))}
              />
            ))}
          </div>
        </main>
        </div>

        <RightSidebar />
      </div>
    </div>
  )
}
