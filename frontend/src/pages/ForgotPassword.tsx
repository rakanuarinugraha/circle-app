import { Link } from "react-router-dom";
import logoCircle from "../assets/circle-app.png";

function ForgotPassword() {
    return (
        <section className="bg-white dark:bg-[#1d1d1d]">
            <div className="container flex items-center justify-center min-h-screen px-6 mx-auto">
                <form className="w-full max-w-md">
                    <div className="flex flex-col items-center mx-auto">
                        <img className="w-auto h-12 sm:h-26" src={logoCircle} alt="" />

                        <label className="text-2xl text-white capitalize font-extrabold text-justify block w-full mt-4 ml-2">
                            Forgot Password
                        </label>
                    </div>

                    <div className="relative flex items-center mt-4">
                        <span className="absolute">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 mx-3 text-gray-300 dark:text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </span>

                        <input type="email" className="block w-full py-3 text-gray-700 bg-white border rounded-lg px-11 dark:bg-gray-900 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 dark:focus:border-blue-300 focus:ring-blue-300 focus:outline-none focus:ring focus:ring-opacity-40" placeholder="Email address" />
                    </div>

                    <div className="mt-4">
                        <button className="w-full px-6 py-3 text-sm font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-[#04a51e] rounded-lg hover:bg-[#038d1a] focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-50">
                            Send Instruction
                        </button>

                        <div className="mt-6 text-center ">
                            <Link to="/login" className="text-sm text-blue-500 hover:underline dark:text-white">
                                Sign In
                            </Link>
                        </div>
                    </div>
                </form>
            </div>
        </section>
    );
}

export default ForgotPassword;