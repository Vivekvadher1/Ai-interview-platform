export const AnalyticsStyles = {
  // Global State Wrappers
  loaderWrapper: "min-h-[70vh] w-full bg-transparent text-white flex flex-col items-center justify-center gap-3 box-border",
  loaderIcon: "w-10 h-10 text-violet-500 animate-spin",
  loaderText: "text-sm font-semibold tracking-wider text-slate-400 uppercase",
  
  errorWrapper: "min-h-[70vh] w-full bg-transparent text-white flex flex-col items-center justify-center gap-4 px-4 text-center box-border",
  errorIconBox: "w-14 h-14 rounded-full bg-red-500/10 flex items-center justify-center text-red-400 text-2xl border border-red-500/20",
  errorTitle: "text-lg font-bold text-white",
  errorDesc: "text-sm text-slate-400 max-w-sm",

  emptyStateWrapper: "min-h-[70vh] w-full bg-transparent text-white flex items-center justify-center box-border",
  emptyStateText: "text-sm font-medium text-slate-400",

  // Core Page Layout Structure
  pageWrapper: "relative w-full min-h-screen text-slate-100 px-4 py-6 sm:px-8 sm:py-10 overflow-x-hidden block box-border select-none m-0 top-0 left-0",
  contentContainer: "relative z-10 max-w-6xl mx-auto space-y-12 w-full box-border",
  
  bgGlowTop: "absolute top-[5%] left-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-violet-600/10 blur-[100px] sm:blur-[150px] rounded-full pointer-events-none overflow-hidden -z-10",
  bgGlowBottom: "absolute bottom-[10%] right-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-fuchsia-500/5 blur-[100px] sm:blur-[150px] rounded-full pointer-events-none overflow-hidden -z-10",

  // Dashboard Heading Banner
  header: "flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-white/[0.05] w-full box-border",
  headerIconContainer: "w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 border border-violet-500/20 flex items-center justify-center shadow-inner shrink-0",
  headerIcon: "text-2xl text-violet-400",
  headerTitle: "text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-none",
  headerSubtitle: "text-slate-400 mt-2 text-sm sm:text-base font-normal",
  liveEngineBadge: "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/[0.06] bg-white/[0.02] text-slate-400 text-xs font-semibold tracking-wider uppercase whitespace-nowrap",
  liveEngineDot: "w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0",

  // Summary Information Deck Components
  metricsGrid: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 w-full box-border",
  
  cardWrapper: "group relative overflow-hidden rounded-2xl border border-white/[0.04] bg-slate-900/20 backdrop-blur-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-slate-900/40 hover:border-white/[0.08] shadow-sm box-border w-full",
  cardContent: "relative z-10 flex flex-col justify-between h-full space-y-6 w-full box-border",
  cardHeader: "flex items-center justify-between w-full box-border",
  cardTitle: "text-xs sm:text-sm font-semibold tracking-wider uppercase text-slate-400/90 truncate",
  cardIconContainer: "w-10 h-10 flex items-center justify-center rounded-xl bg-white/[0.03] border border-white/[0.05] text-lg group-hover:scale-110 group-hover:bg-white/[0.06] transition-all duration-300 shrink-0",
  cardValue: "text-3xl sm:text-4xl font-black text-white tracking-tight break-all block",

  // Main Dataviz Area Structures
  chartSection: "relative rounded-3xl border border-white/[0.05] bg-slate-900/10 backdrop-blur-3xl p-6 sm:p-8 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.8)] overflow-hidden w-full box-border block",
  chartCornerGlow: "absolute -top-24 -right-24 w-72 h-72 bg-violet-600/10 blur-3xl rounded-full pointer-events-none overflow-hidden",
  chartTitle: "text-xl sm:text-2xl font-black tracking-tight text-white block",
  chartSubtitle: "text-slate-400 text-xs sm:text-sm mt-1.5 font-normal block",
  
  chartCanvasContainer: "h-[280px] sm:h-[360px] lg:h-[400px] w-full max-w-full overflow-hidden block box-border mt-6",
};

// Recharts inline CSS style overrides configurations
export const CHART_TOOLTIP_STYLES = {
  container: {
    backgroundColor: "#0f172a",
    borderRadius: "16px",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5)",
    padding: "12px 16px",
  },
  item: { 
    color: "#f8fafc", 
    fontWeight: 700 
  },
  label: {
    color: "#94a3b8",
    fontSize: "11px",
    textTransform: "uppercase" as const,
    letterSpacing: "0.05em",
    fontWeight: 600,
    marginBottom: "4px",
  },
};