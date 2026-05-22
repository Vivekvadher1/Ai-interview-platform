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
    <aside
      className="
        hidden md:flex

        flex-col

        w-[270px]

        min-h-[calc(100vh-72px)]

        border-r border-white/10

        bg-slate-950/70
        backdrop-blur-xl

        px-4 py-6
      "
    >
      {/* NAVIGATION */}

      <nav className="flex flex-col gap-2">

        <SidebarItem
          icon={<LuLayoutDashboard size={20} />}
          label="Dashboard"
          to="/dashboard"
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
    <NavLink
      to={to}
      className={({ isActive }) =>
        `
          group

          flex items-center gap-4

          px-4 py-3

          rounded-2xl

          transition-all duration-300

          ${
            isActive
              ? `
                bg-gradient-to-r
                from-violet-600
                to-fuchsia-600

                text-white

                shadow-lg
                shadow-violet-500/20
              `
              : `
                text-slate-400

                hover:bg-white/5
                hover:text-white
              `
          }
        `
      }
    >
      <div
        className="
          transition-transform duration-300

          group-hover:scale-110
        "
      >
        {icon}
      </div>

      <span className="font-medium">
        {label}
      </span>
    </NavLink>
  );
};

export default Sidebar;