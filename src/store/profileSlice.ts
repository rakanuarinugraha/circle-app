import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

interface Profile {
  id: number
  username: string
  name?: string | null
  fullName: string | null
  bio: string | null
  avatar: string | null
  cover_photo?: string | null
  follower_count: number
  following_count: number
  is_following?: boolean
}

interface ProfileState {
  profile: Profile | null
}

const initialState: ProfileState = { profile: null }

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    setProfile: (state, action: PayloadAction<Profile>) => {
      state.profile = action.payload
    },
    updateProfile: (state, action: PayloadAction<Partial<Profile>>) => {
      if (state.profile) {
        state.profile = { ...state.profile, ...action.payload }
      }
    },
    updateFollowCounts: (
      state,
      action: PayloadAction<{ followerDelta?: number; followingDelta?: number }>
    ) => {
      if (state.profile) {
        state.profile = {
          ...state.profile,
          follower_count: state.profile.follower_count + (action.payload.followerDelta ?? 0),
          following_count: state.profile.following_count + (action.payload.followingDelta ?? 0)
        }
      }
    },
    clearProfile: (state) => {
      state.profile = null
    }
  }
})

export const { setProfile, updateProfile, updateFollowCounts, clearProfile } = profileSlice.actions
export default profileSlice.reducer
