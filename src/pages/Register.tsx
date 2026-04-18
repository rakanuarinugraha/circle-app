import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import Logo from "../components/TextLogo"
import { register } from "../services/authService"
import { setAuth } from "../store/authSlice"
import type { AppDispatch, RootState } from "../store"
import { Sun, Moon } from "lucide-react"
import { toggleTheme } from "../store/themeSlice"

function Register() {
    const navigate = useNavigate()
    const dispatch = useDispatch<AppDispatch>()
    const isDark = useSelector((state: RootState) => state.theme.isDark)
    const [fullname, setFullname] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError('')
        try {
            const res = await register(fullname, email, password)
            dispatch(setAuth({ user: res.user, token: res.token }))
            navigate('/login')
        } catch (err: any) {
            setError(err.response?.data?.message || 'Register failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <section className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-[#1d1d1d]' : 'bg-gray-50'}`}>
            <div className="container flex items-center justify-center min-h-screen px-6 mx-auto">

                <button onClick={() => dispatch(toggleTheme())} className={`absolute top-6 right-6 p-2 rounded-full transition ${isDark ? 'bg-zinc-700 text-yellow-400 hover:bg-zinc-600' : 'bg-gray-200 text-gray-700 hove:bg-gray-300'}`}>
                    {isDark ? <Sun size={20} /> : <Moon size={20} />}
                </button>

                <form className="w-full max-w-md" onSubmit={handleSubmit}>
                    <div className="flex flex-col items-center mx-auto">
                        <Logo />
                        <label className={`text-2xl font-extrabold w-full mt-4 ml-2 ${isDark ? 'text-white' : 'text-gray-800'}`}>
                            Create Circle account
                        </label>
                    </div>

                    {error && <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-2 rounded-lg text-sm mb-4">{error}</div>}

                    <div className="relative flex items-center mt-6">
                        <span className="absolute">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 mx-3 text-gray-300 dark:text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </span>
                        <input
                            type="text"
                            value={fullname}
                            onChange={(e) => setFullname(e.target.value)}
                            className={`block w-full py-3 border rounded-lg px-11 outline-none focus:ring-2 focus:ring-[#04a51e] transition ${isDark ? 'bg-zinc-800 border-zinc-700 text-white placeholder-zinc-500' : 'bg-white border-gray-300 text-gray-800 placeholder-gray-400'}`}
                            placeholder="Full Name"
                        />
                    </div>

                    <div className="relative flex items-center mt-4">
                        <span className="absolute">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 mx-3 text-gray-300 dark:text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </span>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className={`block w-full py-3 border rounded-lg px-11 outline-none focus:ring-2 focus:ring-[#04a51e] transition ${isDark ? 'bg-zinc-800 border-zinc-700 text-white placeholder-zinc-500' : 'bg-white border-gray-300 text-gray-800 placeholder-gray-400'}`}
                            placeholder="Email address"
                        />
                    </div>

                    <div className="relative flex items-center mt-4">
                        <span className="absolute">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 mx-3 text-gray-300 dark:text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                        </span>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className={`block w-full py-3 border rounded-lg px-11 outline-none focus:ring-2 focus:ring-[#04a51e] transition ${isDark ? 'bg-zinc-800 border-zinc-700 text-white placeholder-zinc-500' : 'bg-white border-gray-300 text-gray-800 placeholder-gray-400'}`}
                            placeholder="Password"
                        />
                    </div>

                    <div className="mt-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full px-6 py-3 text-sm font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-[#04a51e] rounded-lg hover:bg-[#038d1a] focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-50"
                        >
                            {loading ? 'Loading...' : 'Sign Up'}
                        </button>
                        <p className={`text-center text-sm mt-4 ${isDark ? 'text-zinc-400' : 'text-gray-500'}`}>
                            Already have an account?{' '}
                            <Link to="/login" className="text-[#04a51e] hover:underline font-semibold">Sign In</Link>
                        </p>
                    </div>
                </form>
            </div>
        </section>
    )
}

export default Register