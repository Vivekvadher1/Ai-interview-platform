export const sidebarStyles = {
    // Main structural containers
    // 💡 FIX: Added adaptive bg-white/80 dark:bg-[#05020a]/80 and adaptive slate borders
    sidebar: "hidden md:flex flex-col w-[260px] h-[calc(100vh-64px)] sticky top-16 left-0 border-r border-slate-200/60 dark:border-white/[0.06] bg-white/80 dark:bg-[#05020a]/80 backdrop-blur-xl px-3 py-6 z-40 select-none transition-colors duration-200",
    navContainer: "flex flex-col gap-1.5 flex-1",

    // Sidebar item states
    itemBase: "group relative flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium",

    // 💡 FIX: Adjusted shadow overlays so active tabs render beautifully in both light and dark mode states
    itemActive: "bg-gradient-to-r from-violet-500/10 to-fuchsia-500/5 text-violet-600 dark:text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]",
    itemInactive: "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/[0.03] hover:text-slate-800 dark:hover:text-slate-200",

    // Inner decoration & layouts
    activeIndicator: "absolute left-0 w-1 h-5 bg-gradient-to-b from-violet-500 to-fuchsia-500 rounded-r-full shadow-[0_0_10px_rgba(139,92,246,0.3)] dark:shadow-[0_0_10px_rgba(139,92,246,0.5)]",
    label: "tracking-wide",

    // Icon styling states
    iconContainer: "transition-transform duration-200 group-hover:scale-105 flex items-center justify-center",
    iconActive: "text-violet-500 dark:text-violet-400",
    iconInactive: "text-slate-400 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200",
};