export const CreateInterviewStyles = {
  // Completely unified container utilizing the layout's underlying background
  container: "relative min-h-screen w-full text-slate-100 p-6 sm:p-10 lg:p-12 overflow-x-hidden select-none",

  // Refined soft background accents that stretch across the entire layout fluidly
  glowLeft: "absolute top-[5%] left-[10%] w-[500px] h-[500px] bg-violet-600/10 blur-[150px] rounded-full pointer-events-none",
  glowRight: "absolute bottom-[15%] right-[5%] w-[600px] h-[600px] bg-fuchsia-500/8 blur-[160px] rounded-full pointer-events-none",

  wrapper: "relative z-10 max-w-6xl mx-auto space-y-12",

  // Header Elements
  badge: "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-violet-500/20 bg-violet-500/5 text-violet-300 text-xs sm:text-sm font-medium tracking-wide mb-3",
  heading: "text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-white",
  headingGlowText: "bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent",
  description: "text-slate-400 mt-3 text-base sm:text-lg max-w-2xl leading-relaxed",

  // Two-column layout that feels like one cohesive dashboard grid
  mainGrid: "grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12 lg:gap-16 items-start pt-4",

  // Clean, borderless transparent form container (removes the "separate card" feel)
  formContainer: "relative space-y-8 z-10 w-full",
  formRowGrid: "grid grid-cols-1 md:grid-cols-2 gap-6",

  // Inputs & Labels
  label: "flex items-center gap-2.5 mb-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-400/90",
  input: "w-full px-5 py-4 rounded-xl bg-white/[0.03] border border-white/[0.07] outline-none text-white placeholder:text-slate-600 focus:border-violet-500/70 focus:bg-white/[0.05] focus:ring-4 focus:ring-violet-500/5 transition-all duration-200 shadow-sm",
  inputHint: "text-xs text-slate-500 mt-2.5 ml-1 italic",

  // Difficulty Selection Row
  difficultyGrid: "grid grid-cols-3 gap-3",
  difficultyBtn: (isActive: boolean) => `py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all duration-200 border ${isActive
    ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white border-transparent shadow-lg shadow-violet-600/30 scale-[1.02]"
    : "bg-white/[0.02] border-white/[0.06] text-slate-400 hover:bg-white/[0.06] hover:text-slate-200 hover:border-white/[0.12]"
    }`,

  // Length Selection Row
  lengthGrid: "grid grid-cols-3 gap-3",
  lengthBtn: (isActive: boolean) => `rounded-xl py-3 text-sm font-semibold transition-all duration-200 ${isActive
    ? "bg-violet-600 text-white shadow-lg shadow-violet-600/20"
    : "bg-white/[0.03] text-slate-400 hover:bg-white/[0.06]"
    }`,

  // Actions
  submitBtn: "w-full py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white rounded-xl font-bold tracking-wide transition-all shadow-xl shadow-violet-600/15 active:scale-[0.99]",

  // Right Side Info Panel Elements
  asidePanel: "relative lg:pl-8 lg:border-l border-white/[0.05] space-y-6 w-full",
  infoCardWrapper: "group flex gap-4 items-start rounded-2xl p-4 transition-all duration-300 hover:bg-white/[0.02]",
  infoCardIcon: "flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-xl bg-white/[0.03] border border-white/[0.05] text-xl group-hover:scale-110 group-hover:bg-violet-500/10 group-hover:border-violet-500/20 transition-all duration-300",
  infoCardTitle: "text-sm font-bold text-slate-200 tracking-wide group-hover:text-white transition-colors",
  infoCardDesc: "text-slate-400 text-xs sm:text-sm leading-relaxed font-normal",
};

export const DetailsStyles = {
  container: "relative min-h-screen bg-[#040815] text-slate-100 pb-16 overflow-x-hidden select-none",
  globalGlowLeft: "absolute top-0 left-[-10%] w-[500px] h-[500px] rounded-full bg-fuchsia-500/5 blur-[130px] opacity-60 pointer-events-none",
  globalGlowRight: "absolute bottom-10 right-[-10%] w-[600px] h-[600px] rounded-full bg-violet-600/5 blur-[150px] opacity-60 pointer-events-none",
  contentBounds: "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 space-y-12",

  // Fullscreen Loading Skeleton
  loaderContainer: "flex items-center justify-center min-h-[80vh] bg-[#040815]",
  loaderWrapper: "flex flex-col items-center gap-4",
  loaderSpinner: "w-14 h-14 rounded-2xl border border-violet-500/30 bg-violet-500/10 flex items-center justify-center animate-spin",
  loaderIcon: "text-2xl text-violet-400",
  loaderText: "text-slate-400 font-medium tracking-wide animate-pulse",

  // Hero Section Panels & Layout Blocks
  heroCard: "relative overflow-hidden rounded-[32px] sm:rounded-[40px] border border-white/[0.06] bg-gradient-to-br from-slate-900/80 via-[#0a122c]/90 to-[#050b1a] backdrop-blur-2xl p-6 sm:p-10 lg:p-12 shadow-[0_30px_70px_rgba(0,0,0,0.6)]",
  heroMeshGlow: "absolute top-[-100px] right-[-50px] w-[350px] h-[350px] rounded-full bg-gradient-to-br from-violet-500/10 to-fuchsia-500/25 blur-[100px] pointer-events-none",
  heroLayoutGrid: "grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-8 xl:gap-12 relative z-10",
  heroMainContent: "flex flex-col justify-between",
  heroRoleTitle: "mt-6 text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-none",
  heroDescription: "mt-4 text-sm sm:text-base md:text-lg text-slate-400 max-w-2xl font-medium leading-relaxed",
  pillBadge: "inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/20 bg-violet-500/10 text-violet-300 text-xs sm:text-sm font-semibold backdrop-blur-md shadow-lg shadow-violet-500/5 animate-pulse",

  // Tech Stack Sub-layouts
  techStackWrapper: "mt-8 lg:mt-12",
  techStackLabel: "text-xs uppercase font-bold tracking-[0.2em] text-slate-500 mb-4",
  techStackGrid: "flex flex-wrap gap-2.5",
  techTag: "group relative overflow-hidden px-4 py-2.5 rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-md text-sm font-medium text-slate-300 hover:text-white hover:border-violet-500/40 hover:-translate-y-0.5 transition-all duration-300",
  techTagGlow: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10",

  // Side Metric Profiles
  miniCardContainer: "flex xl:flex-col gap-4 overflow-x-auto pb-2 xl:pb-0 xl:overflow-visible scrollbar-none snap-x",
  miniCardWrapper: "group relative overflow-hidden min-w-[200px] xl:min-w-full shrink-0 snap-center rounded-2xl sm:rounded-3xl border border-white/[0.05] bg-white/[0.02] hover:bg-white/[0.04] backdrop-blur-md p-5 transition-all duration-300 border-b-2 hover:border-b-violet-500/50 hover:-translate-y-1",
  miniCardHoverGlow: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-violet-500/5 to-transparent pointer-events-none",
  miniCardContentLayout: "relative z-10 flex flex-row xl:flex-col items-center xl:items-start gap-4 xl:gap-0",
  miniCardIconWrapper: "w-10 h-10 shrink-0 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 text-lg xl:mb-4",
  miniCardTitle: "text-slate-500 font-semibold tracking-wide text-xs uppercase",
  miniCardValue: "text-lg sm:text-xl font-black text-slate-200 mt-0.5 capitalize",

  // Section Control Header
  consoleHeaderLayout: "flex flex-col md:flex-row md:items-center md:justify-between gap-5 border-b border-white/[0.04] pb-6",
  sectionTitle: "text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white",
  sectionDesc: "text-sm sm:text-base text-slate-400 mt-2 font-medium max-w-xl",

  // Control Row Interaction Triggers
  actionTriggerLayout: "flex flex-col sm:flex-row gap-3 w-full sm:w-auto",
  generateBtnWrapper: "w-full sm:w-[220px]",
  launchSessionBtn: "w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-bold transition-all duration-300 shadow-xl shadow-purple-500/20 active:scale-[0.98]",

  // Dormant Placeholder Terminal
  emptyPlaceholder: "relative overflow-hidden rounded-3xl border border-dashed border-white/10 bg-white/[0.01] p-12 text-center max-w-4xl mx-auto mt-6",
  emptyPlaceholderGlow: "absolute top-0 left-1/2 -translate-x-1/2 w-[200px] h-[200px] bg-purple-500/5 blur-[80px] pointer-events-none",
  emptyPlaceholderContent: "relative z-10 space-y-4",
  emptyPlaceholderIconWrapper: "w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-violet-500/20 to-fuchsia-500/20 border border-violet-500/20 flex items-center justify-center text-3xl shadow-inner",
  emptyPlaceholderTitle: "text-xl font-bold text-white",
  emptyPlaceholderDesc: "text-sm text-slate-400 max-w-md mx-auto leading-relaxed",

  // Interactive Lists & Question Items
  questionsMatrixGrid: "grid grid-cols-1 gap-4",
  questionCard: "group relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/[0.05] bg-[#090f24]/80 backdrop-blur-xl p-5 sm:p-7 flex flex-col sm:flex-row items-start gap-4 sm:gap-6 transition-all duration-500 hover:border-violet-500/30 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(139,92,246,0.12)]",
  questionCardHoverGlow: "absolute top-0 right-0 w-32 h-32 rounded-full bg-violet-500/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none",
  questionIndexBox: "w-11 h-11 sm:w-14 sm:h-14 shrink-0 rounded-xl sm:rounded-2xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-pink-500 flex items-center justify-center text-base sm:text-lg font-black text-white shadow-lg shadow-violet-500/20",
  questionContentLayout: "flex-1 space-y-3.5 pt-1",
  questionText: "text-base sm:text-lg font-bold text-slate-200 leading-snug group-hover:text-white transition-colors",
  questionTypeBadge: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06] text-xs font-semibold text-violet-400",
};

export const ResultsSyles = {
  layoutWrapper: "min-h-screen bg-[#040815] text-slate-100 px-4 py-8 sm:py-12 relative overflow-x-hidden select-none",
  glowLeft: "absolute top-1/4 left-[-20%] w-[600px] h-[600px] rounded-full bg-violet-600/5 blur-[160px] pointer-events-none",
  glowRight: "absolute bottom-1/4 right-[-20%] w-[600px] h-[600px] rounded-full bg-fuchsia-600/5 blur-[160px] pointer-events-none",
  container: "max-w-6xl mx-auto relative z-10 space-y-8",

  // Full Screen States
  loaderContainer: "min-h-screen bg-[#040815] flex flex-col items-center justify-center text-slate-400 gap-3",
  loaderSpinner: "w-10 h-10 border-2 border-violet-500 border-t-transparent rounded-full animate-spin",
  loaderText: "text-sm font-medium tracking-wide animate-pulse",
  errorContainer: "min-h-screen bg-[#040815] text-slate-400 flex flex-col items-center justify-center font-medium gap-4",
  errorPanel: "p-4 bg-rose-500/5 border border-rose-500/10 text-rose-400 rounded-2xl max-w-md text-center text-sm",

  // Cards & Panels
  glassCard: "bg-gradient-to-br from-[#090f24]/90 via-[#060b1a]/95 to-[#030611] border border-white/[0.06] rounded-[32px] p-6 sm:p-10 shadow-[0_30px_70px_rgba(0,0,0,0.5)] backdrop-blur-2xl relative overflow-hidden",
  innerPanel: "rounded-2xl border border-slate-900 bg-slate-950/60 p-5 text-slate-200 leading-relaxed font-medium",
  feedbackPanel: "rounded-2xl border border-violet-500/10 bg-violet-500/5 p-5 text-slate-200 leading-relaxed",

  // Hero Section Header Specific Layout Nodes
  heroCardMeshGlow: "absolute top-0 right-0 w-80 h-80 bg-fuchsia-500/[0.03] blur-3xl pointer-events-none",
  heroCardContentLayout: "flex flex-col md:flex-row gap-8 items-center justify-between relative z-10",
  heroCardTextGroup: "text-center md:text-left space-y-4 max-w-2xl",
  heroCardTitle: "text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-none",
  heroCardDesc: "text-sm sm:text-base text-slate-400 leading-relaxed font-medium",
  heroCardBadgeWrapper: "flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2",
  heroCardMetaReference: "text-xs font-mono font-bold tracking-wider text-slate-500 uppercase",

  // Visual Target Dial Ring Layout
  dialRingOuterFrame: "relative shrink-0 flex items-center justify-center p-2 rounded-full border border-white/[0.03] bg-white/[0.01]",
  dialRingGlowMesh: "w-[180px] h-[180px] sm:w-[200px] sm:h-[200px] rounded-full bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 p-[3px] flex items-center justify-center shadow-[0_0_50px_rgba(139,92,246,0.15)] animate-fade-in",
  dialRingInnerCore: "w-full h-full rounded-full bg-[#050918] flex flex-col items-center justify-center",
  dialRingLabel: "text-slate-500 text-[11px] font-bold uppercase tracking-widest",
  dialRingScoreValue: "text-5xl sm:text-6xl font-black text-white font-mono mt-1 tracking-tighter",
  dialRingScoreScale: "text-slate-500 text-xs font-semibold mt-1",

  // Dynamic Telemetry Metrics Panel
  statsGrid: "grid grid-cols-1 sm:grid-cols-3 gap-5",
  statCardBox: "bg-gradient-to-br from-[#090f24]/90 via-[#060b1a]/95 to-[#030611] border border-white/[0.06] rounded-[32px] p-6 shadow-[0_30px_70px_rgba(0,0,0,0.5)] backdrop-blur-2xl relative overflow-hidden",
  statCardInnerFlex: "flex items-center justify-between gap-4",
  statCardLabelTitle: "text-[11px] font-bold text-slate-500 uppercase tracking-wider block",
  statCardValueText: "text-3xl font-black font-mono text-white tracking-tight",
  statCardVariantBadgeBase: "px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest border font-mono",
  statBadgeViolet: "bg-violet-500/10 border-violet-500/20 text-violet-400",
  statBadgeFuchsia: "bg-fuchsia-500/10 border-fuchsia-500/20 text-fuchsia-400",
  statBadgeEmerald: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",

  // Review Timeline Nodes Layouts
  timelineSectionWrapper: "space-y-6 pt-4",
  timelineHeaderLayout: "border-b border-white/[0.04] pb-4",
  timelineSectionTitle: "text-xl font-bold text-white tracking-tight",
  timelineSectionDesc: "text-xs text-slate-500 mt-1",
  nodeQuestionHeader: "flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-white/[0.04]",
  nodeQuestionLayout: "flex items-start gap-4",
  nodeIndexBadge: "w-10 h-10 rounded-xl bg-violet-600/10 border border-violet-500/20 flex items-center justify-center font-mono text-sm font-black text-violet-400 shrink-0 mt-1",
  nodeMetaLabel: "text-[11px] font-bold text-violet-400 uppercase tracking-widest block",
  nodeQuestionTitle: "text-base sm:text-lg font-bold leading-snug text-slate-100",
  nodeScoreBadge: (isHigh: boolean) => `p-3 rounded-xl border text-center shrink-0 min-w-[100px] ${isHigh
    ? "bg-emerald-500/5 border-emerald-500/10 text-emerald-400"
    : "bg-amber-500/5 border-amber-500/10 text-amber-400"}`,
  nodeScoreScaleLabel: "block text-[10px] font-bold uppercase tracking-wider opacity-60",
  nodeScoreValueText: "text-2xl font-black font-mono block mt-0.5",
  nodeScoreSubScale: "text-xs opacity-50 font-normal",

  // Evaluation Submission & Diagnostic Panels
  terminalPanelWrapper: "mt-5 space-y-2",
  terminalPanelLabel: "text-xs font-bold text-slate-500 uppercase tracking-wider",
  terminalPanelLabelWithIcon: "text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5",
  terminalPanelText: "whitespace-pre-wrap text-sm sm:text-base font-medium leading-relaxed text-slate-300",

  // Interactive Competency Skill Bars
  skillCardsSplitGrid: "grid grid-cols-2 md:grid-cols-4 gap-3.5 mt-6",
  skillCardContainer: "rounded-xl border border-white/[0.04] bg-slate-950/40 p-4 space-y-3",
  skillCardHeader: "flex items-center justify-between gap-2",
  skillCardTitle: "text-xs font-semibold text-slate-400 truncate",
  skillCardScoreText: "text-xs font-bold font-mono text-slate-200 shrink-0",
  skillCardProgressTrack: "w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-white/[0.01]",
  skillCardProgressBar: "h-full rounded-full transition-all duration-500",
  meterColorEmerald: "bg-emerald-500",
  meterColorAmber: "bg-amber-500",
  meterColorRose: "bg-rose-500",

  // Routing Action Bar Elements
  routingFooterActionRow: "flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 border-t border-white/[0.04]",

  // Interactive Controls
  btnSecondary: "flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold bg-white/[0.02] border border-white/10 text-slate-300 hover:text-white hover:bg-white/[0.05] transition-all duration-200 active:scale-[0.98] w-full sm:w-auto",
  btnPrimary: "flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white transition-all duration-300 shadow-xl shadow-purple-500/10 active:scale-[0.98] w-full sm:w-auto",

  // Badges
  badgeViolet: "inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-bold tracking-wide uppercase",
  badgeEmerald: "px-4 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm font-bold uppercase tracking-wider",
  badgeAmber: "px-4 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-sm font-bold uppercase tracking-wider",
  badgeRose: "px-4 py-1.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-sm font-bold uppercase tracking-wider",
};

export const SessionStyles = {
  layoutWrapper:
    "min-h-screen bg-[#040815] text-slate-100 flex flex-col justify-between items-center px-3 py-4 sm:px-4 sm:py-12 select-none relative overflow-x-hidden",
  glowLeft:
    "absolute top-0 left-0 -translate-x-1/3 -translate-y-1/3 w-[550px] h-[550px] rounded-full bg-violet-600/5 blur-[140px] pointer-events-none -z-10",
  glowRight:
    "absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-[550px] h-[550px] rounded-full bg-fuchsia-600/5 blur-[140px] pointer-events-none -z-10",
  container:
    "w-full max-w-4xl relative z-10 flex-1 flex flex-col justify-center",
  workspaceCard:
    "bg-gradient-to-br from-[#090f24]/90 via-[#060b1a]/95 to-[#030611] border border-white/[0.06] rounded-[24px] p-4 sm:p-10 shadow-[0_30px_70px_rgba(0,0,0,0.5)] backdrop-blur-2xl relative overflow-hidden mt-3 sm:mt-6",
  textarea:
    "w-full rounded-2xl bg-slate-950/60 border border-white/[0.08] p-4 sm:p-5 text-slate-100 placeholder-slate-600 outline-none resize-none transition-all duration-300 font-medium leading-relaxed focus:border-violet-500/50 focus:ring-4 focus:ring-violet-500/10 min-h-[160px] sm:min-h-[220px]",
  btnSecondary:
    "w-full sm:w-auto justify-center flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3.5 rounded-xl font-bold bg-white/[0.02] border border-white/10 text-slate-300 hover:text-white hover:bg-white/[0.05] disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-200 active:scale-[0.98] text-xs sm:text-sm",
  btnPrimary:
    "w-full sm:w-auto justify-center flex items-center gap-2 px-4 py-2.5 sm:px-6 sm:py-3.5 rounded-xl font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 shadow-xl shadow-purple-500/10 active:scale-[0.98] text-xs sm:text-sm",

  // Loader & Alternative Fallback States
  loaderContainer: "min-h-screen bg-[#040815] flex flex-col items-center justify-center text-slate-400 gap-3",
  loaderSpinner: "w-10 h-10 border-2 border-violet-500 border-t-transparent rounded-full animate-spin",
  loaderText: "text-sm font-medium tracking-wide animate-pulse",
  emptyContainer: "min-h-screen bg-[#040815] text-slate-400 flex items-center justify-center font-medium",

  // Structural Application Header Components
  headerActionRow: "flex items-center justify-between gap-4 mb-3 sm:mb-6",
  headerTitle: "text-lg sm:text-2xl font-black text-white tracking-tight",
  headerDesc: "text-[11px] sm:text-sm text-slate-500 mt-0.5",
  quitBtn: "flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs font-bold text-rose-400 hover:text-rose-300 bg-rose-500/5 hover:bg-rose-500/10 border border-rose-500/10 hover:border-rose-500/20 rounded-xl transition-all duration-200 disabled:opacity-30",

  // Metric Split Matrix Regions
  metaDiagnosticsGrid: "grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-4 items-stretch",
  progressPanelCard: "md:col-span-1 bg-white/[0.01] border border-white/[0.04] backdrop-blur-md rounded-2xl p-3 sm:p-4 flex flex-col justify-center",
  progressMetaLabels: "flex justify-between items-end text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 sm:mb-2.5",
  progressValueText: "text-slate-300 font-mono text-xs sm:text-sm",
  progressBarTrack: "w-full h-1.5 sm:h-2 bg-slate-900 rounded-full overflow-hidden border border-white/[0.02]",
  progressBarFill: "h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-500",
  timerColumnWrapper: "md:col-span-2",

  // Workspace Text Prompts & Textareas 
  workspaceMeshGlow: "absolute top-0 left-0 w-32 h-32 bg-purple-500/5 blur-2xl pointer-events-none",
  promptSubLabel: "inline-flex items-center text-[10px] sm:text-xs font-bold uppercase tracking-[0.15em] text-violet-400 mb-1.5 sm:mb-3",
  promptQuestionHeading: "text-base sm:text-xl md:text-2xl font-bold leading-relaxed text-slate-100 line-clamp-4 sm:line-clamp-none",
  terminalSectionWrapper: "mt-4 sm:mt-8 border-t border-white/[0.04] pt-4 sm:pt-6",
  terminalHeaderLayout: "flex justify-between items-center mb-2",
  terminalTextareaLabel: "block text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-500",
  terminalCompilerStatus: "text-[11px] text-slate-600 font-mono hidden sm:inline",
  terminalFooterMetaRow: "flex justify-between items-center mt-2 sm:mt-3",
  terminalShortcutsTip: "text-[11px] sm:text-xs text-slate-600 font-medium",
  kbdLabel: "bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded font-mono text-slate-400",
  terminalCharCounter: "text-[11px] sm:text-xs font-mono text-slate-500",

  // Toolbar & Interface Buttons
  workspaceActionToolbar: "flex flex-col-reverse sm:flex-row items-center justify-between gap-3 mt-5 sm:mt-8 border-t border-white/[0.04] pt-4 sm:pt-6",
  submittingBtnSpinner: "w-3.5 h-3.5 sm:w-4 sm:h-4 border-2 border-white border-t-transparent rounded-full animate-spin",

  // Overlays & Modal Confirmation Elements
  modalDimmerOverlay: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl",
  modalContentBox: "bg-[#090f24] border border-white/[0.08] rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative overflow-hidden",
  modalTitleText: "text-lg sm:text-xl font-bold text-white tracking-tight",
  modalDescriptionText: "text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed",
  modalButtonFlexGroup: "flex gap-3 mt-5 sm:mt-6",
  modalResumeBtn: "flex-1 py-2.5 sm:py-3 bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 rounded-xl font-bold text-slate-300 text-xs sm:text-sm transition",
  modalDiscardBtn: "flex-1 py-2.5 sm:py-3 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-bold text-xs sm:text-sm transition shadow-lg",
};

export const TimerStyles = {
  // Adaptive Master Box Layout Frame
  layoutCard: (isCritical: boolean, isCompact: boolean) => `
    flex select-none items-center justify-center sm:justify-between rounded-xl border transition-all duration-200 shrink-0
    ${
      isCompact 
        ? "px-2.5 py-1 bg-slate-950/90 border-white/[0.08]" 
        : "p-4 bg-slate-900/40 border-white/[0.04]"
    }
    ${isCritical ? "border-rose-500/30 bg-gradient-to-r from-rose-950/10 to-transparent" : ""}
  `,

  // Left Label Container
  iconTextContainer: (isCritical: boolean) => `
    flex items-center gap-1.5 text-left min-w-0
    ${isCritical ? "text-rose-400" : "text-slate-400"}
  `,

  iconGlyph: "text-base sm:text-lg md:text-xl shrink-0",

  // Hidden on mobile, pops back seamlessly from tablet viewports upward
  sessionLabel: "hidden sm:inline font-black uppercase tracking-widest text-[10px] md:text-[11px] text-slate-500 truncate leading-none mr-2 select-none",

  // Right Side Typography Countdown Segments
  countdownSegmentFrame: "flex items-center select-none font-mono font-black text-white shrink-0 gap-0.5 sm:gap-1 ml-1.5 sm:ml-0",

  digitCluster: "flex items-baseline text-left justify-start gap-0.5",

  timeValueText: "font-black tracking-tight leading-none text-sm sm:text-base md:text-xl",

  metricUnitSubscript: "font-sans font-black uppercase text-slate-500 text-left text-[9px] sm:text-[10px] select-none ml-px",

  timeSeparatorAnimation: (isCritical: boolean) => `
    font-bold leading-none self-center text-center text-xs sm:text-base px-0.5
    ${isCritical ? "text-rose-500 animate-pulse" : "text-slate-600"}
  `
};