import { useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import type { RootState } from "../store"

export default function RightSidebar() {
  const navigate = useNavigate()
  const profile = useSelector((state: RootState) => state.profile.profile)

  return (
    <aside className="ml-10 w-[360px] flex-shrink-0 p-6 space-y-6 sticky top-0 h-screen overflow-y-auto xl:ml-14">
      <div className="bg-[#262626] rounded-xl p-4 overflow-hidden">
        <h3 className="font-bold mb-4">My Profile</h3>
        <div className="h-20 bg-gradient-to-r from-green-200 to-yellow-200 rounded-lg relative mb-12">
          <div className="absolute -bottom-8 left-4 w-16 h-16 rounded-full border-4 border-[#262626] bg-zinc-700 overflow-hidden">
            {profile?.avatar
              ? <img src={profile.avatar} className="w-full h-full object-cover" alt={profile?.username || 'avatar'} />
              : <div className="w-full h-full bg-zinc-600" />
            }
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={() => navigate('/profile')}
            className="border border-white px-4 py-1 rounded-full text-xs font-bold hover:bg-white hover:text-black transition"
          >
            View Profile
          </button>
        </div>

        <div className="mt-2">
          <h4 className="text-xl font-bold">{profile?.fullName || profile?.username || 'Circle User'}</h4>
          <p className="text-zinc-500 text-sm">@{profile?.username || 'username'}</p>
          {profile?.bio && <p className="mt-1 text-sm text-zinc-300">{profile.bio}</p>}
          <div className="flex gap-4 mt-4 text-sm">
            <p><span className="font-bold">{profile?.following_count ?? 0}</span> <span className="text-zinc-500">Following</span></p>
            <p><span className="font-bold">{profile?.follower_count ?? 0}</span> <span className="text-zinc-500">Followers</span></p>
          </div>
        </div>
      </div>

      <div className="bg-[#262626] rounded-xl p-4">
        <h3 className="font-bold mb-4 text-sm">Suggested for you</h3>
        <p className="text-xs text-zinc-500">No suggestions yet.</p>
      </div>
    </aside>
  )
}
