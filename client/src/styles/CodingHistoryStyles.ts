export const CodingHistoryStyles = {
  // Page Shell
  container: "min-h-screen bg-[#070a13] text-slate-100 p-6 lg:p-10",

  wrapper: "max-w-7xl mx-auto",

  textWrapper: "flex items-center justify-between",

  // Header
  header:
    "flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8",

  title: "text-4xl font-black tracking-tight text-white",

  subtitle: "text-slate-400 mt-2",

  // Stats
  statsGrid: "grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-10",

  statCard:
    "rounded-3xl border border-white/[0.06] bg-[#0d121f] p-6 transition-all hover:border-purple-500/20",

  statLabel: "text-slate-400 text-sm font-semibold uppercase tracking-wider",

  statValue: "text-5xl font-black text-white mt-3",

  // Varient
  totalCard:
    "rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-[#0d121f] p-6",

  acceptedCard:
    "rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-[#0d121f] p-6",

  rejectedCard:
    "rounded-3xl border border-red-500/20 bg-gradient-to-br from-red-500/10 to-[#0d121f] p-6",

  statNumber: "text-4xl md:text-5xl font-black text-white mt-4",

  statSubText: "text-xs text-slate-500 mt-2",

  submitIconWrapper:
    "h-12 w-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center",

  checkIconWrapper:
    "h-12 w-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center",

  closeIconWrapper:
    "h-12 w-12 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center",

  // Table Card
  tableCard:
    "rounded-3xl border border-white/[0.06] bg-[#0d121f] overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.5)]",

  tableHeader:
    "grid grid-cols-[3fr_120px_100px_150px_120px] gap-4 px-6 py-4 bg-white/[0.03] border-b border-white/[0.05] text-xs font-bold uppercase tracking-wider text-slate-500",

  row: "grid grid-cols-[3fr_120px_100px_150px_120px] gap-4 px-6 py-5 border-b border-white/[0.04] hover:bg-purple-500/[0.04] hover:border-purple-500/10 transition-all duration-200 cursor-pointer",

  question:
    "text-white font-medium leading-7 line-clamp-2 max-w-[500px] hover:text-cyan-400 transition-colors",

  language: "text-cyan-400 font-semibold",

  score: "font-bold text-white",

  passedScore :"text-xs text-slate-500 mt-1",

  date: "text-slate-400",

  empty:
    "rounded-3xl border border-white/[0.06] bg-[#0d121f] p-16 text-center text-slate-400",

  loading: "flex items-center justify-center min-h-[400px] text-slate-400",

  // Verdict Badges
  accepted:
    "inline-flex items-center justify-center px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 text-xs font-bold",

  partial:
    "inline-flex items-center justify-center px-3 py-1 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/20 text-xs font-bold",

  wrong:
    "inline-flex items-center justify-center px-3 py-1 rounded-full bg-red-500/15 text-red-400 border border-red-500/20 text-xs font-bold",

  // Desktop table
  desktopTable: "hidden md:block",

  // Mobile cards
  mobileList: "md:hidden space-y-4",

  mobileCard:
    "rounded-2xl border border-white/[0.06] bg-[#0d121f] p-5 cursor-pointer hover:border-purple-500/20 transition-all",

  mobileQuestion: "text-white font-medium leading-relaxed mb-4",

  mobileMeta: "flex items-center justify-between text-sm text-slate-400 mb-2",

  mobileScore: "font-bold text-white",

  mobileBottom: "flex items-center justify-between mt-4",

  mobileDate : "text-slate-400 text-sm",

  // View Analytics Button
  analyticsButton:
    "inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-semibold hover:bg-cyan-500/20 transition-all duration-200",

  // Filter
  filterWrapper: "flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 p-6 ",
  filterText: "text-xl font-bold text-white",
  filterSubtext: "text-sm text-slate-400 mt-1",
};
