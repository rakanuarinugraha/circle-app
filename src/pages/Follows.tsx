import { useEffect, useState } from "react"
import { useDispatch } from "react-redux"
import LeftSidebar from "../components/LeftSidebar"
import RightSidebar from "../components/RightSidebar"
import UserListItem from "../components/UserListItem"
import { followUser, getFollowers, getFollowing, unfollowUser } from "../services/profileService"
import { updateFollowCounts } from "../store/profileSlice"
import type { AppDispatch } from "../store"

type FollowTab = 'followers' | 'following'

type FollowUser = {
  id: number
  username: string
  fullName?: string | null
  bio?: string | null
  avatar?: string | null
  is_following?: boolean
}

export default function Follows() {
  const dispatch = useDispatch<AppDispatch>()
  const [activeTab, setActiveTab] = useState<FollowTab>('followers')
  const [users, setUsers] = useState<FollowUser[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        const data = activeTab === 'followers' ? await getFollowers() : await getFollowing()
        setUsers(data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [activeTab])

  const handleToggleFollow = async (userId: number, isFollowing: boolean) => {
    try {
      if (isFollowing) {
        await unfollowUser(userId)
        dispatch(updateFollowCounts({ followingDelta: -1 }))
      } else {
        await followUser(userId)
        dispatch(updateFollowCounts({ followingDelta: 1 }))
      }

      if (activeTab === 'following' && isFollowing) {
        setUsers((prev) => prev.filter((user) => user.id !== userId))
        return
      }

      setUsers((prev) =>
        prev.map((user) => user.id === userId ? { ...user, is_following: !isFollowing } : user)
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
            <h2 className="text-xl font-bold">Follows</h2>
            <div className="mt-4 flex border-b border-zinc-800">
              {(['followers', 'following'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-3 text-sm font-semibold capitalize transition ${activeTab === tab ? 'border-b-2 border-[#04a51e] text-white' : 'text-zinc-500 hover:text-white'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </header>

          <div className="p-4">
            {loading ? (
              <div className="p-10 text-center text-zinc-500">Loading {activeTab}...</div>
            ) : users.length === 0 ? (
              <div className="p-10 text-center text-zinc-500">No {activeTab} found.</div>
            ) : (
              users.map((user) => (
                <UserListItem
                  key={user.id}
                  user={user}
                  actionLabel={user.is_following === false ? 'Follow' : 'Following'}
                  onAction={() => handleToggleFollow(user.id, user.is_following !== false)}
                />
              ))
            )}
          </div>
        </main>
        </div>

        <RightSidebar />
      </div>
    </div>
  )
}
