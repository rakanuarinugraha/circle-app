import { useEffect, useRef, useState } from "react"
import { ArrowLeft, X } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import {
  getFollowers,
  getFollowing,
  getProfile,
  getUserThreads,
  followUser,
  unfollowUser,
  updateProfile as updateProfileAPI
} from "../services/profileService"
import { setProfile, updateFollowCounts, updateProfile } from "../store/profileSlice"
import ThreadCard from "../components/ThreadCard"
import LeftSidebar from "../components/LeftSidebar"
import RightSidebar from "../components/RightSidebar"
import UserListItem from "../components/UserListItem"
import type { AppDispatch, RootState } from "../store"

type FollowUser = {
  id: number
  username: string
  fullName?: string | null
  bio?: string | null
  avatar?: string | null
  is_following?: boolean
}

export default function MyProfile() {
  const navigate = useNavigate()
  const dispatch = useDispatch<AppDispatch>()
  const profile = useSelector((state: RootState) => state.profile.profile)

  const [activeTab, setActiveTab] = useState<'posts' | 'media'>('posts')
  const [threads, setThreads] = useState<any[]>([])
  const [followers, setFollowers] = useState<FollowUser[]>([])
  const [following, setFollowing] = useState<FollowUser[]>([])
  const [showEdit, setShowEdit] = useState(false)
  const [showFollowers, setShowFollowers] = useState(false)
  const [showFollowing, setShowFollowing] = useState(false)

  const [editName, setEditName] = useState('')
  const [editUsername, setEditUsername] = useState('')
  const [editBio, setEditBio] = useState('')
  const [editAvatar, setEditAvatar] = useState<File | null>(null)
  const [editAvatarPreview, setEditAvatarPreview] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const avatarInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const profileData = await getProfile()
        dispatch(setProfile(profileData))
      } catch (err) {
        console.error(err)
      }
    }

    if (!profile) {
      fetchProfileData()
    }
  }, [dispatch, profile])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [threadsData, followersData, followingData] = await Promise.all([
          getUserThreads(),
          getFollowers(),
          getFollowing()
        ])

        setThreads(threadsData)
        setFollowers(followersData)
        setFollowing(followingData)
      } catch (err) {
        console.error(err)
      }
    }

    fetchData()
  }, [])

  const openEdit = () => {
    setEditName(profile?.fullName || '')
    setEditUsername(profile?.username || '')
    setEditBio(profile?.bio || '')
    setEditAvatar(null)
    setEditAvatarPreview(profile?.avatar || null)
    setShowEdit(true)
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const updated = await updateProfileAPI({
        fullName: editName,
        username: editUsername,
        bio: editBio,
        avatar: editAvatar || undefined
      })
      dispatch(updateProfile(updated))
      setShowEdit(false)
    } catch (err) {
      console.error(err)
    } finally {
      setSaving(false)
    }
  }

  const handleFollowToggle = async (userId: number, isFollowing: boolean, source: 'followers' | 'following') => {
    try {
      if (isFollowing) {
        await unfollowUser(userId)
        dispatch(updateFollowCounts({ followingDelta: -1 }))
      } else {
        await followUser(userId)
        dispatch(updateFollowCounts({ followingDelta: 1 }))
      }

      setFollowers((prev) =>
        prev.map((user) => user.id === userId ? { ...user, is_following: !isFollowing } : user)
      )

      if (source === 'following') {
        if (isFollowing) {
          setFollowing((prev) => prev.filter((user) => user.id !== userId))
        } else {
          const follower = followers.find((user) => user.id === userId)
          if (follower) {
            setFollowing((prev) => [...prev, { ...follower, is_following: true }])
          }
        }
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
            <button onClick={() => navigate('/')} className="hover:bg-zinc-800 p-2 rounded-full">
              <ArrowLeft size={20} />
            </button>
            <h2 className="font-bold text-lg">{profile?.fullName || profile?.username || 'My Profile'}</h2>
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
                onClick={openEdit}
                className="border border-zinc-500 px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-zinc-800 transition"
              >
                Edit Profile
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

      {showEdit && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="bg-[#262626] rounded-xl w-full max-w-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg">Edit profile</h3>
              <button onClick={() => setShowEdit(false)} className="hover:bg-zinc-700 p-1 rounded-full">
                <X size={18} />
              </button>
            </div>

            <div
              className="relative h-28 bg-gradient-to-r from-green-200 to-yellow-200 rounded-lg mb-12 cursor-pointer"
              onClick={() => avatarInputRef.current?.click()}
            >
              <div className="absolute -bottom-8 left-4 w-16 h-16 rounded-full border-4 border-[#262626] bg-zinc-700 overflow-hidden">
                {editAvatarPreview
                  ? <img src={editAvatarPreview} className="w-full h-full object-cover" alt="avatar preview" />
                  : <div className="w-full h-full bg-zinc-600" />
                }
              </div>
              <input
                ref={avatarInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) {
                    setEditAvatar(file)
                    setEditAvatarPreview(URL.createObjectURL(file))
                  }
                }}
              />
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs text-zinc-400 mb-1 block">Name</label>
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#04a51e]"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-400 mb-1 block">Username</label>
                <input
                  value={editUsername}
                  onChange={(e) => setEditUsername(e.target.value)}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#04a51e]"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-400 mb-1 block">Bio</label>
                <textarea
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  rows={3}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm outline-none focus:border-[#04a51e] resize-none"
                />
              </div>
            </div>

            <div className="flex justify-end mt-4">
              <button
                onClick={handleSave}
                disabled={saving}
                className="bg-[#04a51e] hover:bg-[#038d1a] px-6 py-2 rounded-full font-bold text-sm disabled:opacity-60 transition"
              >
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}

      {showFollowers && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <div className="bg-[#262626] rounded-xl w-full max-w-sm p-6 max-h-[80vh] flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold">Followers</h3>
              <button onClick={() => setShowFollowers(false)}><X size={18} /></button>
            </div>
            <div className="overflow-y-auto space-y-2">
              {followers.length === 0
                ? <p className="text-zinc-500 text-sm text-center">No followers yet</p>
                : followers.map((user) => (
                    <UserListItem
                      key={user.id}
                      user={user}
                      actionLabel={user.is_following ? 'Following' : 'Follow'}
                      onAction={() => handleFollowToggle(user.id, Boolean(user.is_following), 'followers')}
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
              <button onClick={() => setShowFollowing(false)}><X size={18} /></button>
            </div>
            <div className="overflow-y-auto space-y-2">
              {following.length === 0
                ? <p className="text-zinc-500 text-sm text-center">Not following anyone yet</p>
                : following.map((user) => (
                    <UserListItem
                      key={user.id}
                      user={user}
                      actionLabel={user.is_following === false ? 'Follow' : 'Following'}
                      onAction={() => handleFollowToggle(user.id, user.is_following !== false, 'following')}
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
