export const dashboardStyles = {
  layoutContainer: "relative space-y-6 sm:space-y-8 px-1 sm:px-0",

  // Background Glow Accents
  glowTopLeft: "absolute top-0 left-0 w-[200px] sm:w-[300px] h-[200px] sm:h-[300px] bg-violet-600/10 blur-[80px] sm:blur-[120px] rounded-full pointer-events-none",
  glowBottomRight: "absolute bottom-0 right-0 w-[200px] sm:w-[300px] h-[200px] sm:h-[300px] bg-fuchsia-500/10 blur-[80px] sm:blur-[120px] rounded-full pointer-events-none",
  glowBannerAccent: "absolute top-0 right-0 w-[150px] sm:w-[220px] h-[150px] sm:h-[220px] bg-violet-500/15 blur-[60px] sm:blur-[100px] rounded-full pointer-events-none",
  glowModalAccent: "absolute -top-12 -right-12 w-32 h-32 bg-rose-500/10 blur-3xl rounded-full pointer-events-none",
  glowEmptyAccent: "absolute inset-0 bg-gradient-to-br from-violet-500/5 to-fuchsia-500/5 pointer-events-none",

  // Typography Header Section
  headerGroup: "flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-6",
  pageHeading: "text-3xl sm:text-4xl md:text-5xl font-black bg-gradient-to-r from-white via-violet-200 to-fuchsia-300 bg-clip-text text-transparent tracking-tight",
  pageSubheading: "text-slate-400 mt-1.5 sm:mt-3 text-sm sm:text-base md:text-lg",
  sectionHeading: "text-xl sm:text-2xl font-bold tracking-tight text-white",
  sectionSubheading: "text-slate-400 mt-0.5 sm:mt-1 text-xs sm:text-sm",

  // Layout Grids & Structural Compartments
  statsGrid: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6",
  interviewsGrid: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-5 sm:gap-5 max-w-[1400px] mx-auto w-full",
  shimmerSkeleton: "h-[210px] w-full rounded-[24px] sm:rounded-[28px] border border-white/[0.04] bg-[#0f172a]/40 animate-pulse",

  // Promotional Banner Component
  heroBanner: "relative overflow-hidden rounded-[24px] sm:rounded-[32px] border border-white/10 bg-gradient-to-br from-violet-600/15 via-slate-900 to-fuchsia-600/5 p-6 sm:p-8 backdrop-blur-2xl",
  bannerIconFrame: "w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-xl sm:text-2xl shadow-lg shadow-violet-500/20 text-white",
  bannerTitle: "text-2xl sm:text-3xl font-black mt-4 sm:mt-6 tracking-tight text-white",
  bannerDescription: "text-slate-300 mt-2 sm:mt-3 text-xs sm:text-sm md:text-base max-w-2xl leading-relaxed",
  bannerButton: "w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl bg-white hover:bg-slate-200 text-slate-900 text-xs sm:text-sm font-bold shadow-lg shadow-white/5 active:scale-[0.98] transition-all duration-200 cursor-pointer",

  // Empty State Layout
  emptyContainer: "relative overflow-hidden rounded-[24px] sm:rounded-[32px] border border-white/10 bg-slate-900/40 backdrop-blur-2xl p-8 sm:p-14 text-center",
  emptyIconFrame: "w-16 h-16 sm:w-24 sm:h-24 rounded-2xl sm:rounded-[28px] bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-2xl sm:text-4xl shadow-2xl shadow-violet-500/20 select-none",
  emptyTitle: "text-2xl sm:text-4xl font-black mt-6 sm:mt-8 tracking-tight",
  emptyDescription: "text-slate-400 mt-2 sm:mt-4 max-w-md text-xs sm:text-sm md:text-base leading-relaxed",

  // Pagination Element Controllers
  paginationWrapper: "flex items-center justify-between border-t border-white/[0.04] pt-5 select-none",
  paginationMetrics: "text-xs text-slate-400 font-medium font-mono",
  paginationBtn: "flex h-9 px-3 gap-1 rounded-xl border border-white/[0.06] bg-white/[0.02] items-center justify-center text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/[0.06] active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer",

  // Confirmation Overlays & Modals
  modalBackdrop: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md",
  modalCard: "w-full max-w-md border border-white/10 bg-slate-900 rounded-[24px] p-6 sm:p-8 shadow-2xl relative overflow-hidden",
  modalTitle: "text-xl sm:text-2xl font-black text-white tracking-tight",
  modalDescription: "text-slate-400 mt-2 text-sm leading-relaxed",
  modalActionRow: "mt-6 flex flex-col sm:flex-row items-center justify-end gap-3 w-full",
  modalCancelBtn: "w-full sm:w-auto px-5 py-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] text-xs sm:text-sm font-semibold text-slate-300 hover:text-white hover:bg-white/[0.06] active:scale-95 transition-all cursor-pointer text-center",
  modalConfirmBtn: "w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 text-xs sm:text-sm font-bold text-white shadow-lg shadow-rose-500/10 active:scale-[0.98] transition-all cursor-pointer text-center",

  // Toast Notification Banners
  toastNotification: "fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-200 text-sm font-medium shadow-xl backdrop-blur-xl flex items-center gap-2",
};