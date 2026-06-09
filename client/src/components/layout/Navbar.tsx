import { useState } from "react";
import { useNavigate, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Button from "../ui/Button";
import { adminNavigation, candidateNavigation, } from "../../config/navigation";
import { LuLogOut, LuMenu, LuX } from "react-icons/lu";

type NavbarProps = {
  userRole?: string;
};

const Navbar = ({ userRole }: NavbarProps) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const resolvedRole = user?.role || userRole || "candidate";
  const isAdmin = resolvedRole === "admin" || resolvedRole === "interviewer";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isHomePage = pathname === "/";


  const activeNavigation = isAdmin ? adminNavigation : candidateNavigation


  return (
    <>
      <header className="sticky top-0 z-50 h-16 border-b border-white/[0.04] bg-[#030014]/80 backdrop-blur-md w-full select-none">
        <div className={`w-full h-full px-4 sm:px-6 mx-auto flex items-center justify-between relative ${isHomePage ? "max-w-7xl" : "max-w-[1500px]"}`}>

          {/* LEFT SECTION (MOBILE SIDEBAR TRIGGER & DESKTOP LOGO) */}
          <div className="flex items-center gap-3 z-10 md:w-1/4 justify-start">
            {!isHomePage && (
              <button
                onClick={() => setMobileOpen(true)}
                className="md:hidden flex w-9 h-9 rounded-xl border border-white/[0.06] bg-white/[0.02] items-center justify-center text-slate-300 hover:text-white hover:bg-white/[0.06] active:scale-95 transition-all cursor-pointer"
              >
                <LuMenu size={18} />
              </button>
            )}

            <div
              onClick={() => navigate("/dashboard")}
              className="hidden md:block text-xl font-black tracking-tight bg-gradient-to-r from-violet-400 via-fuchsia-400 to-purple-400 bg-clip-text text-transparent cursor-pointer hover:opacity-90 transition-opacity"
            >
              AI Interview
            </div>
          </div>

          {/* MOBILE CENTER LOGO */}
          <div className="md:hidden absolute inset-0 flex items-center justify-center pointer-events-none">
            <div
              onClick={() => navigate("/dashboard")}
              className="text-lg font-black tracking-tight bg-gradient-to-r from-violet-400 via-fuchsia-400 to-purple-400 bg-clip-text text-transparent pointer-events-auto cursor-pointer"
            >
              AI Interview
            </div>
          </div>

          {/* RIGHT CONTROLS SECTION */}
          <div className="flex items-center gap-3 sm:gap-4 z-10 md:w-3/4 justify-end">
            {user ? (
              <div className="flex items-center gap-3 sm:gap-4">
                {isHomePage && (
                  <button
                    onClick={() => navigate("/dashboard")}
                    className="text-xs font-semibold text-violet-400 hover:text-violet-300 transition-colors cursor-pointer"
                  >
                    Go to Dashboard
                  </button>
                )}

                {isAdmin && !isHomePage && (
                  <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] uppercase tracking-wider font-black bg-violet-500/10 text-violet-400 border border-violet-500/20 rounded-md">
                    {userRole}
                  </span>
                )}

                {!isHomePage && (
                  <div className="hidden md:block">
                    <Button
                      label="+ New Interview"
                      onClick={() => navigate("/interview")}
                      className="!w-auto !py-1.5 !px-4 text-xs font-bold"
                    />
                  </div>
                )}

                {/* USER PROFILE BOX */}
                <div className="flex items-center gap-3 md:pl-3 md:border-l md:border-white/[0.06]">
                  <div className="hidden lg:block text-right">
                    <p className="text-xs font-bold text-slate-200 leading-none">{user.name || "Developer"}</p>
                    {/* <p className="text-[10px] text-slate-400 font-medium font-mono mt-0.5 max-w-[140px] truncate">{user.email}</p> */}
                  </div>

                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center font-black text-xs text-white shadow-lg shadow-violet-500/10 ring-1 ring-white/10 select-none uppercase">
                    {(user.name || user.email).charAt(0)}
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="hidden md:block px-3 py-1.5 rounded-lg border border-white/[0.04] bg-white/[0.02] hover:bg-red-500/10 text-xs font-bold text-slate-400 hover:text-red-400 transition-all duration-150 cursor-pointer"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4 sm:gap-5">
                <button
                  onClick={() => navigate("/login")}
                  className="text-xs font-bold text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  Login
                </button>
                <div className="w-[100px] sm:w-[110px]">
                  <Button label="Get Started" onClick={() => navigate("/register")} className="!py-1.5 text-xs font-bold" />
                </div>
              </div>
            )}
          </div>

        </div>
      </header>

      {/* MOBILE SIDEBAR OVERLAY DIRECTLY CONTROLLED BY THE HEADER */}
      <div className={`fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm transition-all duration-300 ${mobileOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}>
        <div onClick={() => setMobileOpen(false)} className="absolute inset-0" />

        <div className={`absolute top-0 left-0 w-[290px] h-full bg-[#070514] border-r border-white/[0.04] p-6 flex flex-col justify-between transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>

          <div className="space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.04]">
              <h2 className="text-lg font-black bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">AI Interview</h2>
              <button
                onClick={() => setMobileOpen(false)}
                className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center text-slate-400 hover:text-white cursor-pointer"
              >
                <LuX size={16} />
              </button>
            </div>

            {user && (
              <div className="p-4 rounded-xl border border-white/[0.04] bg-white/[0.02]">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-slate-200 truncate">{user.name || "Developer"}</p>
                  {isAdmin && (
                    <span className="text-[8px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-violet-500/10 text-violet-400 border border-violet-500/20 shrink-0">
                      {userRole}
                    </span>
                  )}
                </div>
                {/* <p className="text-xs text-slate-400 mt-1 font-mono truncate">{user.email}</p> */}
              </div>
            )}

            <nav className="flex flex-col gap-2 pt-2">
              {activeNavigation.map((link, idx) => (
                <MobileItem
                  key={idx}
                  icon={link.icon}
                  label={link.label}
                  to={link.to}
                  close={() => setMobileOpen(false)}
                />
              ))}
            </nav>
          </div>

          {user && (
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-red-500/10 text-red-400 text-xs font-bold hover:bg-red-500/20 active:scale-[0.98] transition-all cursor-pointer mt-auto"
            >
              <LuLogOut size={14} /> Logout
            </button>
          )}
        </div>
      </div>
    </>
  );
};

const MobileItem = ({ icon, label, to, close }: { icon: React.ReactNode; label: string; to: string; close: () => void }) => (
  <NavLink
    to={to}
    end
    onClick={close}
    className={({ isActive }) => `
      flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-semibold tracking-wide transition-all duration-200
      ${isActive
        ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-md shadow-violet-600/10"
        : "text-slate-400 hover:text-white hover:bg-white/5"
      }
    `}
  >
    <span className="shrink-0">{icon}</span>
    <span className="truncate">{label}</span>
  </NavLink>
);

export default Navbar;