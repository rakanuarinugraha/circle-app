import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../store/authSlice";
import Logo from "./Logo";
import type { AppDispatch } from "../store";
import { Home, Search, Heart, User, LifeBuoy, Settings, LogOut } from "lucide-react";

function LeftSidebar() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const navItems = [
    { name: "Home", path: "/", icon: Home },
    { name: "Search", path: "/search", icon: Search },
    { name: "Follows", path: "/follows", icon: Heart },
    { name: "Profile", path: "/profile", icon: User },
  ];

  const actionItems = [
    { name: "Help", icon: LifeBuoy, onClick: () => {} },
    { name: "Settings", icon: Settings, onClick: () => {} },
    { name: "Logout", icon: LogOut, onClick: handleLogout, color: "hover:text-red-400" },
  ];

  return (
    <aside
      className="group/sidebar fixed left-0 top-0 z-20 flex h-screen w-20 flex-col overflow-hidden border-r border-zinc-900 bg-[#0b1017] px-3 py-5 transition-[width] duration-300 ease-out hover:w-64"
    >
      <button
        type="button"
        className="mb-6 flex h-14 w-full items-center rounded-2xl px-2 text-left transition-colors duration-200 hover:bg-white/5 group-hover/sidebar:px-4"
        onClick={() => navigate("/")}
      >
        <div className="flex h-10 w-10 items-center justify-center flex-shrink-0">
          <Logo />
        </div>
        <span className="ml-0 max-w-0 overflow-hidden whitespace-nowrap text-xl font-semibold tracking-tight text-white opacity-0 transition-[max-width,margin,opacity] duration-200 ease-out group-hover/sidebar:ml-4 group-hover/sidebar:max-w-[140px] group-hover/sidebar:opacity-100">
          Circle
        </span>
      </button>

      <nav className="flex flex-1 flex-col gap-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex h-14 w-full items-center rounded-2xl px-2 text-[17px] font-medium transition-[background-color,color,padding,box-shadow] duration-200 ease-out group-hover/sidebar:px-4 ${
                isActive 
                  ? "bg-white/10 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]" 
                  : "text-zinc-200 hover:bg-white/5 hover:text-white"
              }`
            }
          >
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center">
              <item.icon size={28} strokeWidth={2.1} />
            </div>
            <span className="ml-0 max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-[max-width,margin,opacity] duration-200 ease-out group-hover/sidebar:ml-4 group-hover/sidebar:max-w-[160px] group-hover/sidebar:opacity-100">
              {item.name}
            </span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-4 flex flex-col gap-2">
        {actionItems.map((btn) => (
          <button
            key={btn.name}
            onClick={btn.onClick}
            className={`flex h-14 w-full items-center rounded-2xl px-2 text-[17px] font-medium text-zinc-200 transition-[background-color,color,padding] duration-200 ease-out group-hover/sidebar:px-4 hover:bg-white/5 hover:text-white ${btn.color || ""}`}
          >
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center">
              <btn.icon size={28} strokeWidth={2.1} />
            </div>
            <span className="ml-0 max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-[max-width,margin,opacity] duration-200 ease-out group-hover/sidebar:ml-4 group-hover/sidebar:max-w-[160px] group-hover/sidebar:opacity-100">
              {btn.name}
            </span>
          </button>
        ))}
      </div>
    </aside>
  );
}

export default LeftSidebar;
