// export const PracticeSessionStyles = {
//     // Page Shell Setup Contexts
//     pageBg: "min-h-screen bg-[#040815] bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-indigo-950/10 via-[#040815] to-[#040815] px-4 py-8 sm:py-12 flex justify-center w-full",
//     pageWrapper: "max-w-4xl w-full mx-auto flex flex-col items-center gap-6",

//     // Direct Redirect Fallback Mode Sub-Block
//     fallbackContainer: "min-h-screen bg-[#040815] flex items-center justify-center w-full p-4",
//     fallbackButton: "px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-sm shadow-xl shadow-violet-600/10 active:scale-95 transition-all cursor-pointer",

//     // Horizontal Metadata Tag Nodes
//     headerMetadataRow: "w-full flex items-center justify-center sm:justify-start gap-2.5 flex-wrap mb-2",
//     badgeSkill: "px-3.5 py-1.5 rounded-lg bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-bold tracking-wide uppercase",
//     badgeDifficulty: "px-3.5 py-1.5 rounded-lg bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-xs font-bold tracking-wide uppercase",

//     // Consolidated Master Grid Layout Containers
//     contentCard: "w-full bg-[#0b1020]/40 border border-white/[0.06] backdrop-blur-xl rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-10 shadow-2xl shadow-black/40 flex flex-col items-center",
//     cardHeading: "w-full text-left text-lg sm:text-xl font-extrabold text-white tracking-tight mb-4",

//     // Interactive Typography & Code Text Shells
//     questionBodyText: "w-full text-left text-sm sm:text-base text-slate-300 leading-relaxed font-medium bg-slate-950/40 p-4 sm:p-5 rounded-xl border border-white/[0.02]",
//     responseTextArea: "w-full min-h-[280px] rounded-xl bg-slate-950 border border-white/[0.04] focus:border-violet-500/80 p-4 sm:p-5 text-sm sm:text-base text-slate-200 resize-none outline-none transition-all placeholder:text-slate-600 font-medium shadow-inner",

//     // Global Interactive Call-To-Action Element Sets
//     submitButtonWrapper: "w-full relative",
//     submitButtonPulseGlow: "absolute inset-0 bg-gradient-to-r from-violet-600 to-fuchsia-600 blur-lg opacity-40 rounded-xl animate-pulse",
//     submitButton: "w-full py-4 rounded-xl font-extrabold tracking-wide text-white text-sm sm:text-base bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 hover:opacity-95 active:scale-[0.995] transition-all disabled:opacity-40 disabled:pointer-events-none shadow-xl cursor-pointer flex items-center justify-center",

//     // Score Matrix Layout Elements
//     scoreMetricBlock: "my-4 flex flex-col items-center justify-center p-6 bg-slate-950/60 border border-white/[0.02] rounded-2xl min-w-[160px] text-center shadow-lg",
//     scoreValue: "text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400 tracking-tighter",
//     subMetricsGrid: "grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full mb-8 mt-4",
//     metricPill: "bg-slate-950/40 border border-white/[0.04] px-4 py-3.5 rounded-xl flex items-center justify-between text-xs sm:text-sm font-semibold tracking-wide",

//     // Qualitative Feedback Vector Structural Blocks
//     feedbackVectorHeadingGreen: "text-xs sm:text-sm font-bold tracking-wider text-green-400 uppercase mb-3",
//     feedbackVectorHeadingRed: "text-xs sm:text-sm font-bold tracking-wider text-red-400 uppercase mb-3",
//     feedbackVectorHeadingPlain: "text-xs sm:text-sm font-bold tracking-wider text-slate-300 uppercase mb-3",
//     vectorListStyle: "space-y-2 text-sm text-slate-300 leading-relaxed font-medium text-left bg-slate-950/20 p-4 rounded-xl border border-white/[0.02]",

//     // Narrative Extended Descriptions Sections
//     narrativeTextBlock: "border-t border-white/[0.04] pt-5 w-full text-left",
//     narrativeParagraph: "text-sm text-slate-300 leading-relaxed font-medium bg-slate-950/10 p-3 rounded-lg"
// };
export const PracticeSessionStyles = {
  // Main Container & Backdrop Layer Context
  pageBg: "min-h-screen bg-[#040815] bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-violet-950/15 via-[#040815] to-[#040815] px-4 py-6 sm:py-10 flex justify-center w-full relative",
  pageWrapper: "max-w-4xl w-full mx-auto flex flex-col gap-6",

  // Guard Clauses Fallback Setup Styles
  fallbackContainer: "min-h-screen bg-[#040815] flex items-center justify-center w-full",
  fallbackButton: "px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-sm tracking-wide shadow-xl active:scale-[0.98] transition-transform",

  // Flex Metadata Headers Row Elements
  headerMetadataRow: "w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.04] pb-5",
  badgeGroup: "flex items-center gap-2.5 self-start sm:self-center shrink-0",
  badgeSkill: "px-3 py-1.5 rounded-lg text-xs font-bold bg-white/[0.03] border border-white/[0.08] text-slate-300 tracking-wide",
  
  // Custom Difficulty Badging Matrices
  badgeDifficultyBase: "px-3 py-1.5 rounded-lg text-xs font-black tracking-widest uppercase border",
  badgeEasy: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
  badgeMedium: "bg-amber-500/10 border-amber-500/20 text-amber-400",
  badgeHard: "bg-rose-500/10 border-rose-500/20 text-rose-400",

  // Top Session Status Panel Counters
  metricsGrid: "grid grid-cols-1 sm:grid-cols-2 gap-4 w-full",
  metricsCard: "bg-[#0b1020]/40 border border-white/[0.05] backdrop-blur-xl rounded-xl p-5 shadow-lg flex flex-col text-left relative overflow-hidden",
  metricsHeaderRow: "w-full flex justify-between items-center",
  metricsLabel: "text-xs font-bold tracking-wider text-slate-400 uppercase",
  metricsCountViolet: "text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400 mt-2 tracking-tight",
  metricsCountCyan: "text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400 mt-2 tracking-tight",

  // Unified Blueprint Card Layout Components
  contentCard: "w-full bg-[#0b1020]/30 border border-white/[0.06] backdrop-blur-2xl rounded-2xl p-5 sm:p-7 md:p-8 shadow-xl flex flex-col text-left transition-all",
  cardHeading: "text-base font-extrabold text-white tracking-tight",
  questionInnerContainer: "w-full bg-slate-950/40 border border-white/[0.02] p-4 sm:p-5 rounded-xl mt-1 shadow-inner",
  questionBodyText: "text-sm sm:text-base text-slate-300 font-medium leading-relaxed whitespace-pre-wrap",

  // Interactive Code Playground Elements
  responseTextArea: "w-full min-h-[180px] sm:min-h-[240px] bg-slate-950/60 border border-white/[0.06] rounded-xl mt-1 p-4 text-slate-200 font-sans text-sm leading-relaxed placeholder:text-slate-600 focus:outline-none focus:border-violet-500/40 focus:ring-1 focus:ring-violet-500/20 shadow-inner resize-y transition-colors",
  submitButtonPulseGlow: "absolute inset-0 rounded-xl bg-violet-600/10 blur-md animate-pulse",
  submitButton: "w-full py-4 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:opacity-95 text-white font-black text-sm shadow-xl shadow-indigo-950/30 transition-all active:scale-[0.99] cursor-pointer text-center tracking-wide disabled:opacity-50 disabled:pointer-events-none",

  // Metric Evaluation Blocks
  scoreMetricBlock: "bg-slate-950/60 border border-white/[0.04] p-5 rounded-xl flex flex-col items-center justify-center text-center max-w-[200px] mx-auto shadow-inner mb-6 relative",
  scoreValue: "text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400 tracking-tighter",
  subMetricsGrid: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 w-full mb-8",
  metricPill: "bg-slate-950/40 border border-white/[0.03] rounded-xl px-4 py-3.5 flex justify-between items-center text-xs font-semibold shadow-sm",

  // Diagnostic Status Headers Framework
  feedbackVectorHeadingGreen: "text-xs font-black tracking-widest uppercase text-emerald-400 bg-emerald-500/10 border border-emerald-500/10 px-3 py-1.5 rounded-md inline-block mb-3",
  feedbackVectorHeadingRed: "text-xs font-black tracking-widest uppercase text-rose-400 bg-rose-500/10 border border-rose-500/10 px-3 py-1.5 rounded-md inline-block mb-3",
  feedbackVectorHeadingPlain: "text-xs font-black tracking-widest uppercase text-slate-400 mb-2.5 block",
  vectorListStyle: "space-y-2.5 mb-6 pl-1",
  
  // Text Presentation Paragraph Structural Configurations
  narrativeTextBlock: "w-full border-t border-white/[0.04] pt-5 mt-2",
  narrativeParagraph: "text-sm text-slate-300 leading-relaxed font-medium whitespace-pre-wrap pl-1",

  // System Utility Navigation Call Action Triggers Footer
  actionsFooterRow: "w-full flex flex-col sm:flex-row items-center gap-3 mt-4",
  ctaPrimaryButton: "w-full sm:flex-1 py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-black text-sm shadow-xl shadow-emerald-950/20 hover:opacity-95 active:scale-[0.99] transition-all cursor-pointer text-center tracking-wide",
  ctaSecondaryButton: "w-full sm:flex-1 py-4 rounded-xl bg-slate-900 border border-white/[0.06] text-slate-400 hover:text-white font-bold text-sm shadow-lg hover:bg-slate-800/80 active:scale-[0.99] transition-all cursor-pointer text-center"
};