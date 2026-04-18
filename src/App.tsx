import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Provider, useDispatch, useSelector } from "react-redux";
import { store } from "./store";
import type { AppDispatch, RootState } from "./store";
import { setAuth } from "./store/authSlice";
import { setProfile } from "./store/profileSlice";
import api from "./lib/api";
import { getProfile } from "./services/profileService";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import ThreadDetail from "./pages/ThreadDetail";
import MyProfile from "./pages/MyProfile";
import Follows from "./pages/Follows";
import Search from "./pages/Search";
import UserProfile from "./pages/UserProfile";

function AppRoutes() {
  const dispatch = useDispatch<AppDispatch>()
  const { token, user } = useSelector((state: RootState) => state.auth)
  const profile = useSelector((state: RootState) => state.profile.profile)

  const location = useLocation()
  const state = location.state as { background?: Location }

  useEffect(() => {
    if (token && !user) {
      api.get('/auth/me').then(res => {
        const u = res.data.user
        dispatch(setAuth({
          user: {
            id: u.id,
            username: u.username,
            email: u.email,
            fullName: u.full_name,
          },
          token
        }))
      }).catch(() => {
      })
    }
  }, [dispatch, token, user])

  useEffect(() => {
    if (!token || profile) return

    getProfile()
      .then((data) => dispatch(setProfile(data)))
      .catch(() => {})
  }, [dispatch, profile, token])

  return (
    <>
      <Routes location={state?.background || location}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        <Route path="/" element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        } />

        <Route path="/profile" element={
          <ProtectedRoute>
            <MyProfile />
          </ProtectedRoute>
        } />

        <Route path="/profile/:id" element={
          <ProtectedRoute>
            <UserProfile />
          </ProtectedRoute>
        } />

        <Route path="/follows" element={
          <ProtectedRoute>
            <Follows />
          </ProtectedRoute>
        } />

        <Route path="/search" element={
          <ProtectedRoute>
            <Search />
          </ProtectedRoute>
        } />

        <Route path="/thread/:id" element={
          <ProtectedRoute>
            <ThreadDetail />
          </ProtectedRoute>
        } />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      {state?.background && (
        <Routes>
          <Route path="/thread/:id" element={
            <ProtectedRoute>
              <ThreadDetail />
            </ProtectedRoute>
          } />
        </Routes>
      )}
    </>
  )
}

function App() {
  return (
    <Provider store={store}>
      <Router>
        <AppRoutes />
      </Router>
    </Provider>
  );
}

export default App
