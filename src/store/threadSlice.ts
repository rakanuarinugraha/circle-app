import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

interface Thread {
  id: number
  content: string
  image?: string | null
  images?: string[]
  user: {
    id: number
    full_name: string
    username: string
    photo_profile?: string
  }
  likes_count: number
  replies_count: number
  is_liked: boolean
}

interface ThreadState {
  threads: Thread[]
  loading: boolean
}

const initialState: ThreadState = {
  threads: [],
  loading: false,
}

const threadSlice = createSlice({
  name: 'thread',
  initialState,
  reducers: {
    setThreads: (state, action: PayloadAction<Thread[]>) => {
      state.threads = action.payload
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    },
    addThread: (state, action: PayloadAction<Thread>) => {
      state.threads.unshift(action.payload) 
    },
    toggleLikeInStore: (state, action: PayloadAction<number>) => {
      const thread = state.threads.find(t => t.id === action.payload)
      if (thread) {
        thread.is_liked = !thread.is_liked
        thread.likes_count += thread.is_liked ? 1 : -1
      }
    },
    incrementRepliesCount: (state, action: PayloadAction<number>) => {
      const thread = state.threads.find(t => t.id === action.payload)
      if (thread) thread.replies_count += 1
    }
  },
})

export const { setThreads, setLoading, addThread, toggleLikeInStore, incrementRepliesCount } = threadSlice.actions
export default threadSlice.reducer
