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
        w-[260px]
        /* Fix: Calculate height around the top navbar and lock sticky placement offset */
        h-[calc(100vh-64px)]
        sticky
        top-16
        left-0
        border-r 
        border-white/[0.06]
        bg-[#05020a]/80
        backdrop-blur-xl
        px-3 
        py-6
        z-40
        select-none
      "
    >
      {/* NAVIGATION LAYER */}
      <nav className="flex flex-col gap-1.5 flex-1">
        <SidebarItem
          icon={<LuLayoutDashboard size={18} />}
          label="Dashboard"
          to="/dashboard"
        />

        <SidebarItem
          icon={<LuMessageSquare size={18} />}
          label="AI Interview"
          to="/interview"
        />

        <SidebarItem
          icon={<LuFileCode2 size={18} />}
          label="Coding Round"
          to="/coding"
        />

        <SidebarItem
          icon={<LuChartBar size={18} />}
          label="Analytics"
          to="/analytics"
        />

        <SidebarItem
          icon={<LuSettings2 size={18} />}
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

const SidebarItem = ({ icon, label, to }: SidebarItemProps) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `
          group
          relative
          flex items-center gap-3.5
          px-4 py-3
          rounded-xl
          transition-all duration-200
          text-sm font-medium
          ${
            isActive
              ? `
                bg-gradient-to-r from-violet-500/10 to-fuchsia-500/5
                text-white
                shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]
              `
              : `
                text-slate-400
                hover:bg-white/[0.03]
                hover:text-slate-200
              `
          }
        `
      }
    >
      {/* ACTIVE GLOW PILL INDICATOR */}
      {({ isActive }) => (
        <>
          {isActive && (
            <div className="absolute left-0 w-1 h-5 bg-gradient-to-b from-violet-500 to-fuchsia-500 rounded-r-full shadow-[0_0_10px_rgba(139,92,246,0.5)]" />
          )}
          
          {/* ICON SECTION */}
          <div
            className={`
              transition-transform duration-200 
              group-hover:scale-105 flex items-center justify-center
              ${isActive ? "text-violet-400" : "text-slate-400 group-hover:text-slate-200"}
            `}
          >
            {icon}
          </div>

          {/* LABEL */}
          <span className="tracking-wide">
            {label}
          </span>
        </>
      )}
    </NavLink>
  );
};

export default Sidebar;