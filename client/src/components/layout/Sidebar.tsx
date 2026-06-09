import { NavLink } from "react-router-dom";
import {  adminNavigation, candidateNavigation,  } from "../../config/navigation";

type SidebarProps = {
  userRole: string;
};

const Sidebar = ({ userRole }: SidebarProps) => {
  const isAdmin = userRole === "admin" || userRole === "interviewer";

  
   const activeNavigation = isAdmin ? adminNavigation : candidateNavigation

  return (
    <aside className="hidden md:flex flex-col w-[260px] h-[calc(100vh-64px)] sticky top-16 left-0 border-r border-white/[0.06] bg-[#05020a]/80 backdrop-blur-xl px-3 py-6 z-40 select-none">
      <nav className="flex flex-col gap-1.5 flex-1">
        {activeNavigation.map((item, index) => {
          return (
            <SidebarItem
              key={index}
              icon={item.icon}
              label={item.label}
              to={item.to}
            />
          );
        })}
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
      end
      className={({ isActive }) => `
      group relative flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium
      ${
        isActive
          ? "bg-gradient-to-r from-violet-500/10 to-fuchsia-500/5 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]"
          : "text-slate-400 hover:bg-white/[0.03] hover:text-slate-200"
      }
    `}
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <div className="absolute left-0 w-1 h-5 bg-gradient-to-b from-violet-500 to-fuchsia-500 rounded-r-full shadow-[0_0_10px_rgba(139,92,246,0.5)]" />
          )}
          <div
            className={`transition-transform duration-200 group-hover:scale-105 flex items-center justify-center ${isActive ? "text-violet-400" : "text-slate-400 group-hover:text-slate-200"}`}
          >
            {icon}
          </div>
          <span className="tracking-wide">{label}</span>
        </>
      )}
    </NavLink>
  );
};

export default Sidebar;
