// import {
//   LuChartBar,
//   LuLayoutDashboard,
//   LuMessageSquare,
//   LuSettings2,
// } from "react-icons/lu";
// import { NavLink } from "react-router-dom";

// type SidebarProps = {
//   userRole: string;
// };

// const Sidebar = ({ userRole }: SidebarProps) => {
//   const isAdmin = userRole === "admin" || userRole === "interviewer";

//   // 1. Core Links explicitly available to all standard candidates
//   const candidateNavigation = [
//     {
//       icon: <LuLayoutDashboard size={18} />,
//       label: "Dashboard",
//       to: "/dashboard",
//     },
//     {
//       icon: <LuMessageSquare size={18} />,
//       label: "AI Interview",
//       to: "/interview",
//     },
//     {
//       icon: <LuChartBar size={18} />,
//       label: "Analytics",
//       to: "/analytics",
//     },
//     {
//       icon: <LuSettings2 size={18} />,
//       label: "Settings",
//       to: "/settings",
//     },
//   ];

//   // 2. Multi-tenant administrative links appended ONLY for authorized managers
//   const adminNavigation = [
//     {
//       icon: <LuLayoutDashboard size={18} />,
//       label: "Admin Dashboard",
//       to: "/admin",
//     },
//   ];

//   // 3. Combine menus safely using spread syntax conditional check
//   const activeNavigationTree = isAdmin
//     ? adminNavigation
//     : candidateNavigation

//   return (
//     <aside
//       className="
//         hidden md:flex
//         flex-col
//         w-[260px]
//         /* Fix: Calculate height around the top navbar and lock sticky placement offset */
//         h-[calc(100vh-64px)]
//         sticky
//         top-16
//         left-0
//         border-r 
//         border-white/[0.06]
//         bg-[#05020a]/80
//         backdrop-blur-xl
//         px-3 
//         py-6
//         z-40
//         select-none
//       "
//     >
//       {/* NAVIGATION LAYER */}
//       <nav className="flex flex-col gap-1.5 flex-1">
//         {activeNavigationTree.map((item, index) => (
//           <SidebarItem
//             key={index}
//             icon={item.icon}
//             label={item.label}
//             to={item.to}
//           />
//         ))}
//       </nav>
//     </aside>
//   );
// };

// interface SidebarItemProps {
//   icon: React.ReactNode;
//   label: string;
//   to: string;
// }

// const SidebarItem = ({ icon, label, to }: SidebarItemProps) => {
//   return (
//     <NavLink
//       to={to}
//       className={({ isActive }) =>
//         `
//           group
//           relative
//           flex items-center gap-3.5
//           px-4 py-3
//           rounded-xl
//           transition-all duration-200
//           text-sm font-medium
//           ${isActive
//           ? `
//                 bg-gradient-to-r from-violet-500/10 to-fuchsia-500/5
//                 text-white
//                 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]
//               `
//           : `
//                 text-slate-400
//                 hover:bg-white/[0.03]
//                 hover:text-slate-200
//               `
//         }
//         `
//       }
//     >
//       {/* ACTIVE GLOW PILL INDICATOR */}
//       {({ isActive }) => (
//         <>
//           {isActive && (
//             <div className="absolute left-0 w-1 h-5 bg-gradient-to-b from-violet-500 to-fuchsia-500 rounded-r-full shadow-[0_0_10px_rgba(139,92,246,0.5)]" />
//           )}

//           {/* ICON SECTION */}
//           <div
//             className={`
//               transition-transform duration-200 
//               group-hover:scale-105 flex items-center justify-center
//               ${isActive ? "text-violet-400" : "text-slate-400 group-hover:text-slate-200"}
//             `}
//           >
//             {icon}
//           </div>

//           {/* LABEL */}
//           <span className="tracking-wide">
//             {label}
//           </span>
//         </>
//       )}
//     </NavLink>
//   );
// };

// export default Sidebar;

import {
  LuChartBar,
  LuLayoutDashboard,
  LuMessageSquare,
  LuSettings2,
  LuShieldCheck,
  LuUsers,
} from "react-icons/lu";
import { NavLink } from "react-router-dom";

type SidebarProps = {
  userRole: string;
};

const Sidebar = ({ userRole }: SidebarProps) => {
  const isAdmin = userRole === "admin" || userRole === "interviewer";

  const candidateNavigationItem = [
    {
      icon: <LuLayoutDashboard size={18} />,
      label: "Dashboard",
      to: "/dashboard",
      show: true,
    },
    {
      icon: <LuMessageSquare size={18} />,
      label: "AI Interview",
      to: "/interview",
      show: true,
    },
    {
      icon: <LuChartBar size={18} />,
      label: "Analytics",
      to: "/analytics",
      show: true,
    },
    {
      icon: <LuSettings2 size={18} />,
      label: "Settings",
      to: "/settings",
      show: true,
    },
  ];

  const adminNavigationItem = [ 
      {
      icon: <LuShieldCheck size={18} />,
      label: "Admin Overview",
      to: "/admin/overview",
      show: isAdmin,
    },
    {
      icon: <LuUsers size={18} />,
      label: "Evaluation Pipeline",
      to: "/admin/queue", 
      show: isAdmin,
    },
  ]

    const activeNavigation = isAdmin
    ? adminNavigationItem
    : candidateNavigationItem

  return (
    <aside className="hidden md:flex flex-col w-[260px] h-[calc(100vh-64px)] sticky top-16 left-0 border-r border-white/[0.06] bg-[#05020a]/80 backdrop-blur-xl px-3 py-6 z-40 select-none">
      <nav className="flex flex-col gap-1.5 flex-1">
        {activeNavigation.map((item, index) => {
          if (!item.show) return null;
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
      className={({ isActive }) => `
        group relative flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium
        ${isActive 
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
          <div className={`transition-transform duration-200 group-hover:scale-105 flex items-center justify-center ${isActive ? "text-violet-400" : "text-slate-400 group-hover:text-slate-200"}`}>
            {icon}
          </div>
          <span className="tracking-wide">{label}</span>
        </>
      )}
    </NavLink>
  );
};

export default Sidebar;