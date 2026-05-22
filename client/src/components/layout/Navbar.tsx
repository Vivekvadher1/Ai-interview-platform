
import { useState } from "react";

import { useNavigate } from "react-router-dom";

import {
    LuMenu,
    LuX,
    LuLayoutDashboard,
    LuMessageSquare,
    LuFileCode2,
    LuChartBar,
    LuSettings2,
    LuLogOut,
} from "react-icons/lu";

import { NavLink } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import Button from "../ui/Button";

const Navbar = () => {
    const navigate = useNavigate();

    const { user, logout } = useAuth();

    const [mobileOpen, setMobileOpen] = useState(false);

    const handleLogout = () => {
        logout();

        navigate("/login");
    };

    return (
        <>
            {/* NAVBAR */}

            <header
                className="
          sticky top-0 z-50

          h-[72px]

          border-b border-white/10

          bg-slate-950/70
          backdrop-blur-xl

          px-4 sm:px-6 lg:px-8
        "
            >
                <div className="h-full flex items-center justify-between">
                    {/* LEFT */}

                    <div className="flex items-center gap-4">
                        {/* MOBILE MENU BUTTON */}

                        <button
                            onClick={() => setMobileOpen(true)}
                            className="
                md:hidden

                w-11 h-11

                rounded-xl

                border border-white/10

                bg-white/5

                flex items-center justify-center

                text-white
              "
                        >
                            <LuMenu size={22} />
                        </button>

                        {/* LOGO */}

                        <div
                            onClick={() => navigate("/dashboard")}
                            className="
              absolute left-1/2 -translate-x-1/2
              md:static md:translate-x-0
                cursor-pointer

                text-2xl
                font-black
                tracking-tight

                bg-gradient-to-r
                from-violet-400
                via-fuchsia-400
                to-purple-500

                bg-clip-text
                text-transparent
              "
                        >
                            AI Interview
                        </div>
                    </div>

                    {/* RIGHT */}

                    <div className="flex items-center gap-3">
                        {/* DESKTOP BUTTON */}

                        {user && (
                            <Button
                                label="+ New Interview"
                                onClick={() => navigate("/interview")}
                                className="
                  !w-auto

                  hidden md:flex
                "
                            />
                        )}

                        {/* USER */}

                        {user ? (
                            <div className="flex items-center gap-3">
                                {/* USER INFO */}

                                <div className="hidden lg:block text-right">
                                    <p className="text-sm font-semibold">
                                        {user.name || "Developer"}
                                    </p>

                                    <p className="text-xs text-slate-400">{user.email}</p>
                                </div>

                                {/* AVATAR */}

                                <div
                                    className="
                    w-11 h-11

                    rounded-2xl

                    bg-gradient-to-br
                    from-violet-500
                    to-fuchsia-500

                    flex items-center justify-center

                    font-bold text-white

                    shadow-lg shadow-violet-500/20
                  "
                                >
                                    {user.email.charAt(0).toUpperCase()}
                                </div>

                                {/* LOGOUT */}

                                <button
                                    onClick={handleLogout}
                                    className="
                    hidden md:block

                    px-4 py-2

                    rounded-xl

                    border border-white/10

                    bg-white/5
                    hover:bg-red-500/10

                    text-sm
                    text-slate-300
                    hover:text-red-400

                    transition-all
                  "
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <Button
                                label="Login"
                                onClick={() => navigate("/login")}
                                className="!w-auto"
                            />
                        )}
                    </div>
                </div>
            </header>

            {/* MOBILE SIDEBAR OVERLAY */}

            <div
                className={`
          fixed inset-0 z-[100]

          bg-black/60
          backdrop-blur-sm

          transition-all duration-300

          ${mobileOpen ? "opacity-100 visible" : "opacity-0 invisible"}
        `}
            >
                {/* DRAWER */}

                <div
                    className={`
            absolute top-0 left-0

            w-[290px]
            h-full

            bg-slate-950

            border-r border-white/10

            p-5

            transition-transform duration-300

            ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          `}
                >
                    {/* TOP */}

                    <div className="flex items-center justify-between mb-8">
                        <h2
                            className="
                text-2xl
                font-black

                bg-gradient-to-r
                from-violet-400
                to-fuchsia-400

                bg-clip-text
                text-transparent
              "
                        >
                            AI Interview
                        </h2>

                        <button
                            onClick={() => setMobileOpen(false)}
                            className="
                w-10 h-10

                rounded-xl

                bg-white/5

                flex items-center justify-center
              "
                        >
                            <LuX size={20} />
                        </button>
                    </div>

                    {/* USER */}

                    {user && (
                        <div
                            className="
                mb-8

                p-4

                rounded-2xl

                border border-white/10

                bg-white/5
              "
                        >
                            <p className="font-semibold">{user.name || "Developer"}</p>

                            <p className="text-sm text-slate-400 mt-1">{user.email}</p>
                        </div>
                    )}

                    {/* CREATE BUTTON */}

                    <Button
                        label="+ Create Interview"
                        onClick={() => {
                            navigate("/interview");

                            setMobileOpen(false);
                        }}
                    />

                    {/* NAVIGATION */}

                    <nav className="flex flex-col gap-2 mt-8">
                        <MobileItem
                            icon={<LuLayoutDashboard size={20} />}
                            label="Dashboard"
                            to="/dashboard"
                            close={() => setMobileOpen(false)}
                        />

                        <MobileItem
                            icon={<LuMessageSquare size={20} />}
                            label="AI Interview"
                            to="/interview"
                            close={() => setMobileOpen(false)}
                        />

                        <MobileItem
                            icon={<LuFileCode2 size={20} />}
                            label="Coding"
                            to="/coding"
                            close={() => setMobileOpen(false)}
                        />

                        <MobileItem
                            icon={<LuChartBar size={20} />}
                            label="Analytics"
                            to="/analytics"
                            close={() => setMobileOpen(false)}
                        />

                        <MobileItem
                            icon={<LuSettings2 size={20} />}
                            label="Settings"
                            to="/settings"
                            close={() => setMobileOpen(false)}
                        />
                    </nav>

                    {/* LOGOUT */}

                    <button
                        onClick={handleLogout}
                        className="
              mt-10

              w-full

              flex items-center justify-center gap-2

              py-3

              rounded-2xl

              bg-red-500/10
              hover:bg-red-500/20

              text-red-400

              transition
            "
                    >
                        <LuLogOut />
                        Logout
                    </button>
                </div>
            </div>
        </>
    );
};

interface MobileItemProps {
    icon: React.ReactNode;

    label: string;

    to: string;

    close: () => void;
}

const MobileItem = ({ icon, label, to, close }: MobileItemProps) => {
    return (
        <NavLink
            to={to}
            onClick={close}
            className={({ isActive }) =>
                `
          flex items-center gap-3

          px-4 py-3

          rounded-2xl

          transition-all

          ${isActive
                    ? `
                bg-gradient-to-r
                from-violet-600
                to-fuchsia-600

                text-white
              `
                    : `
                text-slate-300

                hover:bg-white/5
              `
                }
        `
            }
        >
            {icon}

            <span>{label}</span>
        </NavLink>
    );
};

export default Navbar;
