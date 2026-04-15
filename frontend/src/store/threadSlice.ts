import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

interface Thread {
  id: number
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
  },
})

export const { setThreads, setLoading, addThread } = threadSlice.actions
export default threadSlice.reducer