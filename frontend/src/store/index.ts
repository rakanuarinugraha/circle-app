import { configureStore } from '@reduxjs/toolkit'
import authReducer from './authSlice'
import themeReducer from './themeSlice'
import threadReducer from './threadSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    theme: themeReducer,
    thread: threadReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch