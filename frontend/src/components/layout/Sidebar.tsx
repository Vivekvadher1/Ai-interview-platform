import {
    LuChartBar,
    LuLayoutDashboard,
    LuMessageSquare,
    LuFileCode2,
    LuSettings2,
} from "react-icons/lu";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
    return (
        <aside className="w-64 min-h-[calc(100vh-64px)] border-r border-slate-800 bg-slate-900 p-4 hidden md:block">
            <nav className="flex flex-col gap-2 ">
                <SidebarItem
                    icon={<LuLayoutDashboard size={20} />}
                    label="Dashboard"
                    to="/"
                />

                <SidebarItem
                    icon={<LuMessageSquare size={20} />}
                    label="AI Interview"
                    to="/interview"
                />

                <SidebarItem
                    icon={<LuFileCode2 size={20} />}
                    label="Coding Round"
                    to="/coding"
                />

                <SidebarItem
                    icon={<LuChartBar size={20} />}
                    label="Analytics"
                    to="/analytics"
                />

                <SidebarItem
                    icon={<LuSettings2 size={20} />}
                    label="Settings"
                    to="/settings"
                />
            </nav>
        </aside>
    );
};

// Dynamic resuable props
interface SidebarItemProps {
    icon: React.ReactNode;
    label: string;
    to: string;
}

const SidebarItem = ({
    icon,
    label,
    to,
}: SidebarItemProps) => {
    return (
        <NavLink to={to}
            className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition ${isActive
                    ? "bg-violet-600 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }`
            }>
            {icon}
            <span>{label}</span>
        </NavLink>
    );
};

export default Sidebar;