// Admin Components Styles

// OverviewPanel
export const overviewPanelStyles = {
  // Main layout wrapper
  fadeIn: "space-y-8 animate-fadeIn w-full block box-border",

  // Grid system wrappers
  statsGrid: "grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6",

  // Stat Card Layout (Updated with flex alignment and structural tracking to fix alignment shifts)
  statCard: "p-6 rounded-2xl bg-white dark:bg-[#090f24] border border-slate-100 dark:border-slate-800/50 shadow-sm flex flex-col justify-between min-h-[140px] transition-colors duration-200",
  statLabelWrapper: "min-h-[36px] flex items-start",
  
  // Text & Labels
  statLabel: "text-[11px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 block mb-1 leading-tight",
  statValue: "text-xl sm:text-3xl font-black font-mono tracking-tight text-slate-900 dark:text-white mt-2 block",

  // Main Chart Section Card (Matches the updated soft border/shadow styles)
  sectionCard: "p-6 rounded-2xl bg-white dark:bg-[#090f24] border border-slate-100 dark:border-slate-800/50 shadow-sm transition-colors duration-200",
  sectionTitle: "text-sm font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase mb-6",

  // Recharts Content Canvas Window
  chartWrapper: "w-full max-w-full h-72 font-mono text-xs overflow-hidden box-border text-slate-600 dark:text-slate-400",
};

// ReportCardView
export const reportCardStyles = {
  wrapper:
    "w-full bg-white dark:bg-[#090f24]/90 border border-slate-200/60 dark:border-white/[0.06] rounded-2xl p-4 sm:p-6 shadow-md shadow-slate-100 dark:shadow-2xl backdrop-blur-2xl animate-fadeIn space-y-6 box-border block transition-all duration-200",

  header:
    "flex flex-row items-center justify-between border-b border-slate-200 dark:border-white/[0.06] pb-4 gap-2 w-full box-border",

  backButton:
    "text-xs text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white flex items-center gap-1 bg-slate-100 dark:bg-white/5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 transition shrink-0 cursor-pointer",

  badge:
    "px-2.5 py-1 text-[10px] sm:text-xs font-black uppercase tracking-wider rounded-lg border truncate inline-block max-w-[150px]",

  excellentBadge: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20",

  defaultBadge: "bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-200 dark:border-violet-500/20",

  contentGrid: "grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch w-full box-border",

  // 💡 FIX: Inner panels use a distinct off-white block layout to give depth within a white card wrapper
  competencyPanel:
    "w-full flex flex-col bg-slate-50 dark:bg-black/20 rounded-2xl border border-slate-200/50 dark:border-white/[0.02] p-4 sm:p-5 box-border",

  sectionTitle:
    "text-xs uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400 mb-3",

  metricsGrid: "grid grid-cols-2 gap-3 flex-1 w-full box-border",

  rightColumn: "flex flex-col gap-4 w-full justify-between box-border",

  infoCard:
    "space-y-2.5 flex-1 bg-slate-50/80 dark:bg-black/10 p-4 rounded-xl border border-slate-200/40 dark:border-white/[0.01] box-border w-full",

  strengthsTitle: "text-xs uppercase font-bold tracking-wider text-emerald-600 dark:text-emerald-400",

  weaknessesTitle: "text-xs uppercase font-bold tracking-wider text-rose-600 dark:text-rose-400",

  listContainer: "space-y-2 w-full block box-border",

  strengthItem:
    "text-xs text-slate-700 dark:text-slate-300 bg-emerald-500/[0.02] dark:bg-emerald-500/[0.01] border border-emerald-200 dark:border-emerald-500/5 px-3 py-2 rounded-lg block w-full leading-normal box-border break-words",

  weaknessItem:
    "text-xs text-slate-700 dark:text-slate-400 bg-rose-500/[0.02] dark:bg-rose-500/[0.01] border border-rose-200 dark:border-rose-500/5 px-3 py-2 rounded-lg block w-full leading-normal box-border break-words",

  emptyText: "text-xs text-slate-400 dark:text-slate-500 italic block pl-1",

  recommendationCard:
    "border border-violet-200 dark:border-violet-500/20 bg-violet-500/[0.02] dark:bg-violet-500/[0.01] rounded-xl p-4 box-border w-full",

  recommendationTitle:
    "text-xs uppercase font-bold tracking-wider text-violet-600 dark:text-violet-400 mb-1",

  recommendationText:
    "text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium break-words",
};

export const scoreDonutStyles = {
  wrapper:
    "flex flex-col items-center justify-center text-center p-4 bg-slate-100 dark:bg-slate-950/30 rounded-xl border border-slate-200/60 dark:border-white/[0.02] h-full transition-all duration-200 hover:border-slate-300 dark:hover:border-white/5 box-border w-full",

  chart: "w-20 h-20 sm:w-24 sm:h-24 relative shrink-0",

  center: "absolute inset-0 flex items-center justify-center flex-col",

  score: "text-xs sm:text-sm font-black font-mono text-slate-900 dark:text-white leading-none",

  scoreLabel: "text-[9px] text-slate-400 dark:text-slate-500 font-mono mt-0.5 scale-90",

  metricName:
    "text-[10px] sm:text-xs text-slate-600 dark:text-slate-400 font-semibold mt-2 tracking-tight line-clamp-1 w-full px-1 break-all",
};

// SessionFeed Table Component
export const sessionFeedStyles = {
  wrapper:
    "bg-white dark:bg-[#090f24]/80 border border-slate-200/60 dark:border-white/[0.06] rounded-2xl p-5 shadow-sm shadow-slate-100 dark:shadow-none backdrop-blur-xl animate-fadeIn box-border w-full block transition-all duration-200",

  title: "text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4",

  tableWrapper: "w-full max-w-full overflow-x-auto box-border block clear-both scrollbar-thin",

  table: "w-full min-w-[600px] text-left text-sm text-slate-600 dark:text-slate-300 table-auto border-collapse",

  tableHead:
    "text-xs uppercase text-slate-400 dark:text-slate-500 font-bold border-b border-slate-200 dark:border-white/[0.06]",

  tableHeaderCell: "pb-3 px-4 whitespace-nowrap",

  tableHeaderAction: "pb-3 px-4 text-right whitespace-nowrap",

  tableBody: "divide-y divide-slate-100 dark:divide-white/[0.04]",

  tableRow: "hover:bg-slate-50 dark:hover:bg-white/[0.01] transition-colors",

  tableCell: "py-4 px-4 align-middle whitespace-nowrap",

  candidateName: "font-bold text-slate-900 dark:text-white block",

  candidateEmail: "text-xs text-slate-400 dark:text-slate-500 font-mono block mt-0.5",

  roleCell: "py-4 px-4 align-middle text-slate-700 dark:text-slate-200 font-medium whitespace-nowrap",

  dateCell: "py-4 px-4 align-middle text-slate-500 dark:text-slate-400 font-mono text-xs whitespace-nowrap",

  actionCell: "py-4 px-4 align-middle text-right whitespace-nowrap",

  actionButton:
    "px-3 py-1.5 bg-violet-600 hover:bg-violet-500 text-white rounded-lg text-xs font-bold transition shadow-md cursor-pointer inline-block whitespace-nowrap",

  paginationWrapper: "mt-6 pt-4 border-t border-slate-200 dark:border-white/[0.06] w-full box-border"
};