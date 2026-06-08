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
  description: "text-slate-400 mt-3 text-base sm:text-lg max-w-2xl leading-relaxed",

  // Two-column layout that feels like one cohesive dashboard grid
  mainGrid: "grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12 lg:gap-16 items-start pt-4",

  // Clean, borderless transparent form container (removes the "separate card" feel)
  formContainer: "relative space-y-8 z-10 w-full",

  // Inputs & Labels
  label: "flex items-center gap-2.5 mb-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-400/90",
  input: "w-full px-5 py-4 rounded-xl bg-white/[0.03] border border-white/[0.07] outline-none text-white placeholder:text-slate-600 focus:border-violet-500/70 focus:bg-white/[0.05] focus:ring-4 focus:ring-violet-500/5 transition-all duration-200 shadow-sm",

  // Difficulty Selection Row
  difficultyGrid: "grid grid-cols-3 gap-3",
  difficultyBtn: (isActive: boolean) => `py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all duration-200 border ${isActive
    ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white border-transparent shadow-lg shadow-violet-600/30 scale-[1.02]"
    : "bg-white/[0.02] border-white/[0.06] text-slate-400 hover:bg-white/[0.06] hover:text-slate-200 hover:border-white/[0.12]"
    }`
};

export const DetailsStyles = {
  container: "relative min-h-screen bg-[#040815] text-slate-100 pb-16 overflow-x-hidden select-none",
  globalGlowLeft: "absolute top-0 left-[-10%] w-[500px] h-[500px] rounded-full bg-fuchsia-500/5 blur-[130px] opacity-60 pointer-events-none",
  globalGlowRight: "absolute bottom-10 right-[-10%] w-[600px] h-[600px] rounded-full bg-violet-600/5 blur-[150px] opacity-60 pointer-events-none",
  contentBounds: "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 space-y-12",
  
  // Hero Section Panels
  heroCard: "relative overflow-hidden rounded-[32px] sm:rounded-[40px] border border-white/[0.06] bg-gradient-to-br from-slate-900/80 via-[#0a122c]/90 to-[#050b1a] backdrop-blur-2xl p-6 sm:p-10 lg:p-12 shadow-[0_30px_70px_rgba(0,0,0,0.6)]",
  heroMeshGlow: "absolute top-[-100px] right-[-50px] w-[350px] h-[350px] rounded-full bg-gradient-to-br from-violet-500/10 to-fuchsia-500/25 blur-[100px] pointer-events-none",
  pillBadge: "inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/20 bg-violet-500/10 text-violet-300 text-xs sm:text-sm font-semibold backdrop-blur-md shadow-lg shadow-violet-500/5 animate-pulse",
  
  // Interactive Pill Tags
  techTag: "group relative overflow-hidden px-4 py-2.5 rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-md text-sm font-medium text-slate-300 hover:text-white hover:border-violet-500/40 hover:-translate-y-0.5 transition-all duration-300",
  techTagGlow: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10",
  
  // Section Blocks
  sectionTitle: "text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white",
  sectionDesc: "text-sm sm:text-base text-slate-400 mt-2 font-medium max-w-xl",
  
  // Interactive Lists & Question Items
  questionCard: "group relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/[0.05] bg-[#090f24]/80 backdrop-blur-xl p-5 sm:p-7 flex flex-col sm:flex-row items-start gap-4 sm:gap-6 transition-all duration-500 hover:border-violet-500/30 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(139,92,246,0.12)]",
  questionIndexBox: "w-11 h-11 sm:w-14 sm:h-14 shrink-0 rounded-xl sm:rounded-2xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-pink-500 flex items-center justify-center text-base sm:text-lg font-black text-white shadow-lg shadow-violet-500/20"
};

export const ResultsSyles = {
  layoutWrapper: "min-h-screen bg-[#040815] text-slate-100 px-4 py-8 sm:py-12 relative overflow-x-hidden select-none",
  glowLeft: "absolute top-1/4 left-[-20%] w-[600px] h-[600px] rounded-full bg-violet-600/5 blur-[160px] pointer-events-none",
  glowRight: "absolute bottom-1/4 right-[-20%] w-[600px] h-[600px] rounded-full bg-fuchsia-600/5 blur-[160px] pointer-events-none",
  container: "max-w-6xl mx-auto relative z-10 space-y-8",
  
  // Cards
  glassCard: "bg-gradient-to-br from-[#090f24]/90 via-[#060b1a]/95 to-[#030611] border border-white/[0.06] rounded-[32px] p-6 sm:p-10 shadow-[0_30px_70px_rgba(0,0,0,0.5)] backdrop-blur-2xl relative overflow-hidden",
  innerPanel: "rounded-2xl border border-slate-900 bg-slate-950/60 p-5 text-slate-200 leading-relaxed font-medium",
  feedbackPanel: "rounded-2xl border border-violet-500/10 bg-violet-500/5 p-5 text-slate-200 leading-relaxed",
  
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
};