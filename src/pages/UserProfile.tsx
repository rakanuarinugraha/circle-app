import { useEffect, useState } from "react"
import { ArrowLeft } from "lucide-react"
import { useNavigate, useParams } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import ThreadCard from "../components/ThreadCard"
import LeftSidebar from "../components/LeftSidebar"
import RightSidebar from "../components/RightSidebar"
import UserListItem from "../components/UserListItem"
import { followUser, getFollowers, getFollowing, getProfile, getUserThreads, unfollowUser } from "../services/profileService"
import { updateFollowCounts } from "../store/profileSlice"
import type { AppDispatch, RootState } from "../store"

type ProfileData = {
  id: number
  username: string
  fullName?: string | null
  bio?: string | null
  avatar?: string | null
  follower_count: number
  following_count: number
  is_following?: boolean
}

type FollowUser = {
  id: number
  username: string
  fullName?: string | null
  bio?: string | null
  avatar?: string | null
  is_following?: boolean
}

export default function UserProfile() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch<AppDispatch>()
  const authUser = useSelector((state: RootState) => state.auth.user)

  const [profile, setProfile] = useState<ProfileData | null>(null)
  const [threads, setThreads] = useState<any[]>([])
  const [followers, setFollowers] = useState<FollowUser[]>([])
  const [following, setFollowing] = useState<FollowUser[]>([])
  const [activeTab, setActiveTab] = useState<'posts' | 'media'>('posts')
  const [showFollowers, setShowFollowers] = useState(false)
  const [showFollowing, setShowFollowing] = useState(false)

  useEffect(() => {
    const userId = Number(id)
    if (!userId) return
    if (authUser?.id === userId) {
      navigate('/profile', { replace: true })
      return
    }

    const fetchData = async () => {
      try {
        const [profileData, threadsData, followersData, followingData] = await Promise.all([
          getProfile(userId),
          getUserThreads(userId),
          getFollowers(userId),
          getFollowing(userId)
        ])

        setProfile(profileData)
        setThreads(threadsData)
        setFollowers(followersData)
        setFollowing(followingData)
      } catch (err) {
        console.error(err)
      }
    }

    fetchData()
  }, [authUser?.id, id, navigate])

  const handleToggleFollow = async (userId: number, isFollowing: boolean, source?: 'profile' | 'followers' | 'following') => {
    try {
      if (isFollowing) {
        await unfollowUser(userId)
        dispatch(updateFollowCounts({ followingDelta: -1 }))
      } else {
        await followUser(userId)
        dispatch(updateFollowCounts({ followingDelta: 1 }))
      }

      if (source === 'profile') {
        setProfile((prev) => prev ? {
          ...prev,
          is_following: !isFollowing,
          follower_count: prev.follower_count + (isFollowing ? -1 : 1)
        } : prev)
      }

      setFollowers((prev) =>
        prev.map((user) => user.id === userId ? { ...user, is_following: !isFollowing } : user)
      )

      if (source === 'following' && isFollowing) {
        setFollowing((prev) => prev.filter((user) => user.id !== userId))
      } else {
        setFollowing((prev) =>
          prev.map((user) => user.id === userId ? { ...user, is_following: !isFollowing } : user)
        )
      }
    } catch (err) {
      console.error(err)
    }
  }

  const mediaThreads = threads.filter((thread) => (thread.images?.length ?? 0) > 0 || thread.image)

  return (
    <div className="min-h-screen bg-[#1d1d1d] text-white flex justify-center">
      <div className="flex w-full max-w-[1650px]">
        <aside>
          <LeftSidebar />
        </aside>

        <div className="flex min-w-0 flex-1 justify-center">
        <main className="w-full max-w-[760px] border-r border-zinc-800 min-h-screen">
          <div className="sticky top-0 bg-[#1d1d1d]/80 backdrop-blur-md z-10 p-4 border-b border-zinc-800 flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="hover:bg-zinc-800 p-2 rounded-full">
              <ArrowLeft size={20} />
            </button>
            <h2 className="font-bold text-lg">{profile?.fullName || profile?.username || 'Profile'}</h2>
          </div>

          <div className="relative">
            <div className="h-40 bg-gradient-to-r from-green-200 to-yellow-200" />
            <div className="absolute -bottom-10 left-6 w-20 h-20 rounded-full border-4 border-[#1d1d1d] bg-zinc-700 overflow-hidden">
              {profile?.avatar
                ? <img src={profile.avatar} className="w-full h-full object-cover" alt={profile?.username || 'avatar'} />
                : <div className="w-full h-full bg-zinc-600" />
              }
            </div>
          </div>

          <div className="pt-14 px-6 pb-4 border-b border-zinc-800">
            <div className="flex justify-end mb-2">
              <button
                onClick={() => profile && handleToggleFollow(profile.id, Boolean(profile.is_following), 'profile')}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition ${profile?.is_following ? 'border-zinc-500 text-zinc-300 hover:bg-zinc-800' : 'border-white text-white hover:bg-white hover:text-black'}`}
              >
                {profile?.is_following ? 'Following' : 'Follow'}
              </button>
            </div>

            <h2 className="text-xl font-bold">{profile?.fullName || 'User'}</h2>
            <p className="text-zinc-400 text-sm">@{profile?.username}</p>
            {profile?.bio && <p className="mt-2 text-sm text-zinc-300">{profile.bio}</p>}

            <div className="flex gap-4 mt-3 text-sm">
              <button onClick={() => setShowFollowing(true)} className="hover:underline">
                <span className="font-bold">{profile?.following_count ?? 0}</span>
                <span className="text-zinc-400 ml-1">Following</span>
              </button>
              <button onClick={() => setShowFollowers(true)} className="hover:underline">
                <span className="font-bold">{profile?.follower_count ?? 0}</span>
                <span className="text-zinc-400 ml-1">Followers</span>
              </button>
            </div>
          </div>

          <div className="flex border-b border-zinc-800">
            {(['posts', 'media'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-3 text-sm font-semibold capitalize transition ${activeTab === tab ? 'border-b-2 border-[#04a51e] text-[#04a51e]' : 'text-zinc-400 hover:text-white'}`}
              >
                {tab === 'posts' ? 'All Post' : 'Media'}
              </button>
            ))}
          </div>

          {activeTab === 'posts' ? (
            threads.map((thread) => <ThreadCard key={thread.id} {...thread} />)
          ) : (
            <div className="grid grid-cols-2 gap-1 p-1">
              {mediaThreads.map((thread) => (
                <img
                  key={thread.id}
                  src={thread.images?.[0] || thread.image}
                  alt="media"
                  className="w-full h-48 object-cover cursor-pointer hover:opacity-80 transition rounded"
                  onClick={() => navigate(`/thread/${thread.id}`)}
                />
              ))}
            </div>
          )}
        </main>
        </div>

        <RightSidebar />
      </div>

      {showFollowers && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="bg-[#262626] rounded-xl w-full max-w-sm p-6 max-h-[80vh] flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold">Followers</h3>
              <button onClick={() => setShowFollowers(false)}>Close</button>
            </div>
            <div className="overflow-y-auto space-y-2">
              {followers.length === 0
                ? <p className="text-zinc-500 text-sm text-center">No followers yet</p>
                : followers.map((user) => (
                    <UserListItem
                      key={user.id}
                      user={user}
                      actionLabel={user.is_following ? 'Following' : 'Follow'}
                      onAction={() => handleToggleFollow(user.id, Boolean(user.is_following), 'followers')}
                    />
                  ))
              }
            </div>
          </div>
        </div>
      )}

      {showFollowing && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="bg-[#262626] rounded-xl w-full max-w-sm p-6 max-h-[80vh] flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold">Following</h3>
              <button onClick={() => setShowFollowing(false)}>Close</button>
            </div>
            <div className="overflow-y-auto space-y-2">
              {following.length === 0
                ? <p className="text-zinc-500 text-sm text-center">Not following anyone yet</p>
                : following.map((user) => (
                    <UserListItem
                      key={user.id}
                      user={user}
                      actionLabel={user.is_following === false ? 'Follow' : 'Following'}
                      onAction={() => handleToggleFollow(user.id, user.is_following !== false, 'following')}
                    />
                  ))
              }
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
