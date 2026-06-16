import {
  LuLayoutDashboard,
  LuMessageSquare,
  LuChartBar,
  LuSettings2,
  LuShieldCheck,
  LuUsers,
  LuCodesandbox,
  LuCodeXml,
  LuClipboardList,
  LuChartColumn,
} from "react-icons/lu";

export interface NavigationItem {
  icon: React.ReactNode;
  label: string;
  to: string;
  isAdminOnly: boolean;
}

export const candidateNavigation: NavigationItem[] = [
  // Candidate Scope
  {
    icon: <LuLayoutDashboard size={18} />,
    label: "Dashboard",
    to: "/dashboard",
    isAdminOnly: false,
  },
  {
    icon: <LuMessageSquare size={18} />,
    label: "AI Interview",
    to: "/interview",
    isAdminOnly: false,
  },
  {
    icon: <LuChartBar size={18} />,
    label: "Analytics",
    to: "/analytics",
    isAdminOnly: false,
  },
  {
    icon: <LuSettings2 size={18} />,
    label: "Settings",
    to: "/settings",
    isAdminOnly: false,
  },
  {
    icon: <LuCodesandbox size={18} />,
    label: "Practice",
    to: "/practice",
    isAdminOnly: false,
  },
  {
    icon: <LuCodeXml size={18} />,
    label: "PracticeCoding",
    to: "/practice/coding",
    isAdminOnly: false,
  },
  {
    icon: <LuClipboardList size={18} />,
    label: "History",
    to: "/practice/coding-history",
    isAdminOnly: false,
  },
  {
    icon: <LuChartColumn  size={18} />,
    label: "Coding Analytics",
    to: "/practice/coding-analytics",
    isAdminOnly: false,
  },
 
];

export const adminNavigation: NavigationItem[] = [
  // Admin Scope
  {
    icon: <LuShieldCheck size={18} />,
    label: "Admin Overview",
    to: "/admin/overview",
    isAdminOnly: true,
  },
  {
    icon: <LuUsers size={18} />,
    label: "Evaluation Pipeline",
    to: "/admin/queue",
    isAdminOnly: true,
  },
];
