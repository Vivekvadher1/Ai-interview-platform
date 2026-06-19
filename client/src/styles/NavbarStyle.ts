export const navbarStyles = {
  // Main Header Frame
  header: "sticky top-0 z-50 h-16 border-b border-slate-200/80 dark:border-white/[0.04] bg-white/80 dark:bg-[#030014]/80 backdrop-blur-md w-full select-none transition-colors duration-200",
  headerContainer: "w-full h-full px-4 sm:px-6 mx-auto flex items-center justify-between relative",
  leftSection: "flex items-center gap-3 z-10 md:w-1/4 justify-start",
  rightSection: "flex items-center gap-3 sm:gap-4 z-10 md:w-3/4 justify-end",

  // Mobile Trigger Button
  mobileMenuBtn: "md:hidden flex w-9 h-9 rounded-xl border border-slate-200 dark:border-white/[0.06] bg-slate-50 dark:bg-white/[0.02] items-center justify-center text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.06] active:scale-95 transition-all cursor-pointer",

  // Branding Logo Configurations
  logoDesktop: "hidden md:block text-xl font-black tracking-tight bg-gradient-to-r from-violet-600 via-fuchsia-600 to-purple-600 dark:from-violet-400 dark:via-fuchsia-400 dark:to-purple-400 bg-clip-text text-transparent cursor-pointer hover:opacity-90 transition-opacity",
  logoMobileContainer: "md:hidden absolute inset-0 flex items-center justify-center pointer-events-none",
  logoMobile: "text-lg font-black tracking-tight bg-gradient-to-r from-violet-600 via-fuchsia-600 to-purple-600 dark:from-violet-400 dark:via-fuchsia-400 dark:to-purple-400 bg-clip-text text-transparent pointer-events-auto cursor-pointer",

  // Controls Row & Actions
  authControlsRow: "flex items-center gap-3 sm:gap-4",
  publicControlsRow: "flex items-center gap-4 sm:gap-5",
  newInterviewWrapper: "hidden md:block shrink-0",
  getStartedWrapper: "w-[100px] sm:w-[110px] shrink-0",

  // Desktop Theme Toggle Structural Wrapper
  themeToggleDesktopWrapper: "hidden sm:flex items-center shrink-0",
  themeTogglePublicWrapper: "flex items-center",

  // Navigation Links & Badges
  dashboardLink: "text-xs font-semibold text-violet-600 dark:text-violet-400 hover:text-violet-500 dark:hover:text-violet-300 transition-colors cursor-pointer",
  roleBadge: "hidden sm:inline-block px-2 py-0.5 text-[10px] uppercase tracking-wider font-black bg-violet-100 dark:bg-violet-500/10 text-violet-700 dark:text-violet-400 border border-violet-200 dark:border-violet-500/20 rounded-md",

  // User Info & Profile Identity Blocks
  profileBox: "flex items-center gap-3 md:pl-3 md:border-l border-slate-200 dark:border-white/[0.06]",
  profileTextGroup: "hidden lg:block text-right",
  profileName: "text-xs font-bold text-slate-700 dark:text-slate-200 leading-none truncate max-w-[120px]",
  avatar: "w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center font-black text-xs text-white shadow-lg shadow-violet-500/10 ring-1 ring-white/10 select-none uppercase",

  // Session Access Controls (Login/Logout)
  loginBtn: "text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer",
  logoutBtnDesktop: "hidden md:block px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/[0.04] bg-slate-50 dark:bg-white/[0.02] hover:bg-red-50 dark:hover:bg-red-500/10 text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-all duration-150 cursor-pointer",

  // Mobile Drawer Backdrop Overlay & Main Sheets
  mobileOverlay: "fixed inset-0 z-[100] bg-black/40 dark:bg-black/60 backdrop-blur-sm transition-all duration-300",
  mobileSidebar: "absolute top-0 left-0 w-[290px] h-full bg-white dark:bg-[#070514] border-r border-slate-200 dark:border-white/[0.04] p-6 flex flex-col justify-between transition-transform duration-300",
  mobileSidebarLayout: "flex flex-col h-full justify-between",
  mobileSidebarTopContent: "space-y-6",
  sidebarHeader: "flex items-center justify-between pb-4 border-b border-slate-200 dark:border-white/[0.04]",
  sidebarLogo: "text-lg font-black bg-gradient-to-r from-violet-600 to-fuchsia-600 dark:from-violet-400 dark:to-fuchsia-400 bg-clip-text text-transparent",
  sidebarCloseBtn: "w-8 h-8 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white cursor-pointer",
  sidebarUserCard: "p-4 rounded-xl border border-slate-200 dark:border-white/[0.04] bg-slate-50 dark:bg-white/[0.02]",
  sidebarUserCardContent: "flex items-center justify-between gap-2",
  sidebarUserName: "text-sm font-bold text-slate-700 dark:text-slate-200 truncate",
  sidebarRoleBadge: "text-[8px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-violet-100 dark:bg-violet-500/10 text-violet-700 dark:text-violet-400 border border-violet-200 dark:border-violet-500/20 shrink-0",
  mobileNavGroup: "flex flex-col gap-2 pt-2",

  // Mobile Sidebar Footer Block Controls
  mobileSidebarFooter: "space-y-4 pt-4 border-t border-slate-200 dark:border-white/[0.04]",
  mobileThemeToggleContainer: "flex sm:hidden items-center justify-between px-2 text-sm text-slate-500 dark:text-slate-400 font-semibold",
  logoutBtnMobile: "w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 text-xs font-bold hover:bg-red-100 dark:hover:bg-red-500/20 active:scale-[0.98] transition-all cursor-pointer mt-auto",

  // Navigation Item Link Properties
  navItemBase: "flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-semibold tracking-wide transition-all duration-200",
  navItemIcon: "shrink-0",
  navItemText: "truncate",
  navLinkActive: "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-md shadow-violet-600/10",
  navLinkInactive: "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5",
};