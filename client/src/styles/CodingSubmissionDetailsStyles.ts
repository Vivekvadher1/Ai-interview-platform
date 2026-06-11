export const CodingSubmissionDetailsStyles = {
  // Page
  container:
    "min-h-screen bg-[#070a13] text-slate-100 p-6 lg:p-10",

  wrapper:
    "max-w-6xl mx-auto flex flex-col gap-6",

  // Loading
  loadingContainer:
    "min-h-screen flex items-center justify-center bg-[#070a13] text-slate-400 text-lg font-medium",

  emptyContainer:
    "min-h-screen flex flex-col items-center justify-center gap-6 bg-[#070a13] text-slate-300",

  // Header
  header:
    "flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-2",

  title:
    "text-4xl font-black tracking-tight text-white",

  subtitle:
    "text-slate-400 mt-2",

  // Verdict Badge
  verdictBadge:
    "px-4 py-2 rounded-full text-sm font-bold border shrink-0",

  accepted:
    "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",

  partial:
    "bg-amber-500/15 text-amber-400 border-amber-500/30",

  failed:
    "bg-red-500/15 text-red-400 border-red-500/30",

  // Stats
  statsGrid:
    "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",

  statCard:
    "bg-[#0d121f] border border-white/[0.06] rounded-3xl p-5 hover:border-cyan-500/20 transition-all duration-200",

  card:
    "bg-[#0d121f] border border-white/[0.06] rounded-3xl p-6 lg:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.35)]",

  question:
    "text-slate-200 text-lg leading-8",

  // Progress
  progressTrack:
    "h-4 rounded-full bg-slate-800 overflow-hidden mt-4",

  progressFill:
    "h-full rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500 transition-all duration-700",

  // Button
  backButton:
    "px-5 py-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-semibold hover:bg-cyan-500/20 transition-all duration-200",

    // Problem Card
problemHeader:
  "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4",

problemTitle:
  "text-xl font-bold text-white",

questionWrapper:
  "border-l-4 border-cyan-500 pl-5",

infoGrid:
  "grid grid-cols-1 md:grid-cols-2 gap-4 mt-6",

infoCard:
  "bg-white/[0.02] border border-white/[0.05] rounded-2xl p-4",

infoLabel:
  "text-xs uppercase tracking-wider text-slate-500 mb-2",

infoValue:
  "text-slate-200 font-medium",

languageValue:
  "text-cyan-400 font-semibold",

// Code Section
codeHeader:
  "flex items-center justify-between mb-4",

sectionTitle:
  "text-xl font-bold text-white",

readOnlyText:
  "text-sm text-slate-500",

editorWrapper:
  "overflow-hidden rounded-2xl border border-white/[0.06]",

// Stats
statLabel:
  "text-slate-500 text-sm mb-2",

statValue:
  "text-3xl font-black text-white",

languageStatValue:
  "text-lg md:text-2xl font-bold text-cyan-400 break-words",

// Footer
buttonWrapper:
  "flex justify-start",
};