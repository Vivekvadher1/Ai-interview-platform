export const PracticeHomeStyles = {
  container:
    "min-h-screen bg-[#040815] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-950/15 via-[#040815] to-[#040815] px-4 py-12 md:py-20 flex items-center justify-center select-none",
  wrapper:
    "max-w-3xl w-full mx-auto flex flex-col items-center justify-center text-center",

  // Header Blocks
  headerContainer: "mb-10 md:mb-14 max-w-xl flex flex-col items-center",
  headerTitle:
    "text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400",
  headerSubtitle:
    "text-sm sm:text-base text-slate-400 mt-3 font-medium leading-relaxed",

  // Base Card Panel Blocks
  cardContainer:
    "w-full bg-[#0b1020]/40 border border-white/[0.06] backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-2xl shadow-black/50 relative overflow-hidden flex flex-col items-center",
  cardGlowLine:
    "absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-violet-500/20 to-transparent",

  // Inner Forms Layout
  sectionBlock: "w-full mb-8 sm:mb-10 flex flex-col items-center",
  sectionHeaderRow:
    "flex flex-col sm:flex-row items-center gap-2 justify-center mb-5",
  sectionLabel:
    "text-xs sm:text-sm font-bold tracking-wider text-slate-400 uppercase",
  badgeCustom:
    "text-[10px] font-black tracking-wide text-violet-400 bg-violet-500/10 px-2 py-0.5 border border-violet-500/20 rounded-md",

  // Layout Grids
  skillsGrid:
    "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 w-full max-w-2xl justify-center",
  difficultyGrid: "grid grid-cols-3 gap-3.5 w-full max-w-md",

  // Reusable Buttons Subcomponents
  baseButton:
    "p-3.5 rounded-xl border text-center font-bold text-sm transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none w-full",
  inactiveButton:
    "bg-slate-900/40 border-white/[0.04] text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 hover:border-white/10",

  // Active Variants
  activeSkillButton:
    "bg-gradient-to-r from-violet-600 to-indigo-600 border-violet-500 text-white shadow-lg shadow-violet-600/20",
  activeDifficultyButton:
    "bg-fuchsia-600 border-fuchsia-500 text-white shadow-lg shadow-fuchsia-600/20",

  // Custom Interactive Item Styles
  customInput:
    "p-3.5 bg-slate-950 border-2 border-violet-500 rounded-xl text-center text-sm font-bold text-white focus:outline-none w-full shadow-[0_0_20px_rgba(139,92,246,0.15)] placeholder:text-slate-600 transition-all",
  inactiveCustomButton:
    "bg-transparent border-dashed border-slate-800 text-violet-400 hover:border-violet-500/30 hover:text-violet-300 flex items-center justify-center gap-1.5",
  activeCustomButton:
    "bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 border-transparent text-white shadow-lg shadow-purple-600/20 flex items-center justify-center gap-1.5",

  // CTA Action Button Elements
  actionButtonWrapper: "w-full max-w-md relative group/btn",
  actionButtonGlowPulse:
    "absolute inset-0 bg-violet-600/20 blur-xl rounded-2xl animate-pulse",
  actionButton:
    "w-full py-4 rounded-xl font-extrabold tracking-wide text-white text-sm sm:text-base bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 hover:opacity-95 active:scale-[0.995] transition-all duration-200 disabled:opacity-40 disabled:pointer-events-none shadow-xl shadow-violet-950/20 cursor-pointer",
};

export const PracticeSessionStyles = {
  // Main Canvas & Layout Rules
  pageBg: "min-h-screen bg-[#040815] bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-violet-950/10 via-[#040815] to-[#040815] px-4 py-6 sm:py-10 flex justify-center w-full relative overflow-x-hidden",
  pageWrapper: "max-w-4xl w-full mx-auto flex flex-col gap-6",

  // Edge Case Handling & Fallback Screens
  fallbackContainer: "min-h-screen bg-[#040815] flex items-center justify-center w-full px-4",
  fallbackButton: "px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-xs sm:text-sm tracking-wide shadow-md transition-all duration-200 active:scale-[0.98]",

  // Navigation and Metadata Headers
  headerMetadataRow: "w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/[0.04] pb-5",
  headerTextGroup: "flex flex-col gap-1 text-left w-full sm:max-w-[70%]",
  headerTitle: "text-2xl sm:text-3xl font-black text-white tracking-tight",
  headerSubtitle: "text-xs sm:text-sm text-slate-400 font-medium leading-normal",

  // Custom Badge Layout Assemblies
  badgeGroup: "flex items-center gap-2 self-start sm:self-center shrink-0 flex-wrap sm:flex-nowrap",
  badgeSkill: "px-2.5 py-1.5 rounded-lg text-xs font-bold bg-white/[0.03] border border-white/[0.08] text-slate-300 tracking-wide",
  badgeDifficultyBase: "px-2.5 py-1.5 rounded-lg text-xs font-black tracking-widest uppercase border",
  badgeEasy: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
  badgeMedium: "bg-amber-500/10 border-amber-500/20 text-amber-400",
  badgeHard: "bg-rose-500/10 border-rose-500/20 text-rose-400",

  // Real-time Session Statistics Grid
  metricsGrid: "grid grid-cols-1 sm:grid-cols-2 gap-4 w-full",
  metricsCard: "bg-[#0b1020]/40 border border-white/[0.05] backdrop-blur-xl rounded-xl p-5 shadow-lg flex flex-col text-left relative overflow-hidden",
  metricsHeaderRow: "w-full flex justify-between items-center",
  metricsLabel: "text-xs font-bold tracking-wider text-slate-400 uppercase",
  metricsCountViolet: "text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400 mt-1 tracking-tight",
  metricsCountCyan: "text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400 mt-1 tracking-tight",

  // Master Component Card Wrappers
  contentCard: "w-full bg-[#0b1020]/30 border border-white/[0.06] backdrop-blur-2xl rounded-2xl p-5 sm:p-6 md:p-8 shadow-xl flex flex-col text-left transition-all min-w-0",
  cardHeading: "text-sm sm:text-base font-extrabold text-white tracking-tight",
  questionInnerContainer: "w-full bg-slate-950/40 border border-white/[0.02] p-4 sm:p-5 rounded-xl mt-1 shadow-inner",
  questionBodyText: "text-sm sm:text-base text-slate-300 font-medium leading-relaxed whitespace-pre-wrap break-words overflow-hidden",

  // Input Workspaces and Core Action Interactive Elements
  responseTextArea: "w-full min-h-[160px] sm:min-h-[220px] bg-slate-950/60 border border-white/[0.06] rounded-xl mt-1 p-4 text-slate-200 font-sans text-sm leading-relaxed placeholder:text-slate-600 focus:outline-none focus:border-violet-500/40 focus:ring-1 focus:ring-violet-500/20 shadow-inner resize-y transition-colors",
  submitButtonPulseGlow: "absolute inset-0 max-w-md mx-auto rounded-xl bg-violet-600/10 blur-md animate-pulse pointer-events-none",

  // FIXED: Removed absolute disabled styles so this button doesn't look dark/dimmed when loadingNext is active
  submitButton: "w-full max-w-md mx-auto flex items-center justify-center h-11 px-5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold text-xs sm:text-sm tracking-wide shadow-md shadow-indigo-950/40 hover:shadow-lg transition-all duration-200 active:scale-[0.99] cursor-pointer disabled:cursor-not-allowed",

  // Detailed Analysis Performance Matrices
  scoreMetricBlock: "bg-slate-950/60 border border-white/[0.04] p-4 rounded-xl flex flex-col items-center justify-center text-center max-w-[180px] mx-auto shadow-inner mb-6 relative",
  scoreValue: "text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400 tracking-tighter",
  subMetricsGrid: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 w-full mb-8",
  metricPill: "bg-slate-950/40 border border-white/[0.03] rounded-xl px-4 py-3 flex justify-between items-center text-xs font-semibold shadow-sm",

  // Color-coded Feedback Systems
  feedbackVectorHeadingGreen: "text-[11px] font-black tracking-widest uppercase text-emerald-400 bg-emerald-500/10 border border-emerald-500/10 px-2.5 py-1 rounded-md inline-block mb-3",
  feedbackVectorHeadingRed: "text-[11px] font-black tracking-widest uppercase text-rose-400 bg-rose-500/10 border border-rose-500/10 px-2.5 py-1 rounded-md inline-block mb-3",
  feedbackVectorHeadingPlain: "text-[11px] font-black tracking-widest uppercase text-slate-400 mb-2.5 block",
  vectorListStyle: "space-y-2.5 mb-6 pl-1",
  narrativeTextBlock: "w-full border-t border-white/[0.04] pt-5 mt-2",
  narrativeParagraph: "text-sm text-slate-300 leading-relaxed font-medium whitespace-pre-wrap pl-1",

  // Lower Navigation Triggers Footer
  actionsFooterRow: "w-full flex flex-col sm:flex-row items-center justify-center gap-4 mt-6 border-t border-white/[0.04] pt-6",

  // FIXED: Expanded width dynamically up to sm:w-72 to safely contain the long text on one clean line
  ctaPrimaryButton: "w-full sm:w-72 flex items-center justify-center h-11 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-bold text-xs sm:text-sm tracking-wide shadow-md shadow-emerald-950/20 hover:shadow-lg transition-all duration-200 active:scale-[0.99] cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed",
  ctaSecondaryButton: "w-full sm:w-72 flex items-center justify-center h-11 px-4 rounded-xl bg-slate-900/60 hover:bg-slate-800/80 border border-white/[0.06] hover:border-white/[0.12] text-slate-400 hover:text-slate-200 font-semibold text-xs sm:text-sm tracking-wide shadow-sm transition-all duration-200 active:scale-[0.99] cursor-pointer whitespace-nowrap disabled:opacity-50"
};