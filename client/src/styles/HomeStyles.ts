export const homeStyles = {
  mainLayout: "min-h-screen bg-[#030014] text-slate-100 overflow-hidden flex flex-col justify-between relative font-sans selection:bg-violet-500/30",
  
  // Ambient Dynamic Glow Elements
  glowTopLeft: "absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-violet-600/10 blur-[120px] rounded-full mix-blend-screen animate-pulse pointer-events-none",
  glowBottomRight: "absolute bottom-[10%] right-[-10%] w-[45vw] h-[45vw] bg-fuchsia-500/10 blur-[140px] rounded-full mix-blend-screen animate-pulse pointer-events-none",
  glowMeshCenter: "absolute w-[350px] h-[350px] bg-gradient-to-tr from-violet-500/10 to-fuchsia-500/10 blur-[100px] rounded-full animate-pulse pointer-events-none",

  // Section Framing 
  heroSection: "relative z-10 max-w-7xl mx-auto px-6 sm:px-8 pt-24 lg:pt-32 pb-24",
  featuresSection: "relative z-10 max-w-7xl mx-auto px-6 sm:px-8 pb-32",
  featuresHeader: "text-center mb-16 space-y-3",
  featuresGrid: "grid sm:grid-cols-2 lg:grid-cols-4 gap-6",

  // Left Content Sub-layout
  contentColumn: "lg:col-span-7 space-y-8 text-center lg:text-left flex flex-col items-center lg:items-start",
  accentBadge: "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs font-semibold uppercase tracking-wider shadow-[0_0_20px_rgba(139,92,246,0.15)] animate-fade-in",
  heroHeading: "text-4xl sm:text-6xl xl:text-7xl font-black tracking-tight leading-[1.05] bg-gradient-to-b from-white via-slate-200 to-slate-400 bg-clip-text text-transparent",
  heroHeadingAccent: "bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent filter drop-shadow-[0_2px_20px_rgba(168,85,247,0.3)]",
  heroDescription: "text-slate-400 text-base sm:text-lg max-w-xl leading-relaxed font-light",
  actionRow: "flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full sm:w-auto pt-2",
  workspaceBtn: "w-full sm:w-auto px-8 py-3.5 rounded-xl border border-white/10 hover:border-violet-500/40 bg-white/[0.02] hover:bg-violet-500/5 transition-all duration-300 text-sm font-bold text-slate-200 backdrop-blur-sm shadow-sm flex items-center justify-center gap-2 group",
  
  // Grid Metrics Rows
  metricsContainer: "grid grid-cols-3 gap-6 sm:gap-12 pt-10 border-t border-white/[0.06] w-full max-w-md lg:max-w-none",
  metricValue: "text-2xl sm:text-3xl font-black tracking-tight text-white",
  metricLabel: "text-[10px] sm:text-xs font-medium tracking-wider uppercase text-slate-500",

  // Right Graphic Interactive Elements 
  graphicColumn: "lg:col-span-5 relative h-[480px] hidden lg:flex items-center justify-center",
  mockCard: "absolute bg-gradient-to-br from-white/[0.05] to-white/[0.01] border border-white/[0.08] rounded-2xl p-5 backdrop-blur-md shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] transition-all duration-300",
  mockCardLabel: "text-slate-400 text-[11px] font-semibold tracking-wider uppercase flex items-center gap-1.5",
  
  // Card-Specific Inner Details
  progressBarTrack: "mt-4 h-1.5 rounded-full bg-white/5 overflow-hidden",
  progressBarFill: "w-[92%] h-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 rounded-full",
  frameworkTag: "px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.06] text-slate-300 font-medium hover:bg-white/[0.08] transition-colors",
  growthBadge: "inline-flex items-center gap-1 mt-1 px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-md text-[10px] font-bold",
  agentIconFrame: "w-9 h-9 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-lg shadow-[0_0_15px_rgba(139,92,246,0.2)]",

  // Feature Component Sub-styles
  featCard: "group bg-gradient-to-br from-white/[0.03] to-white/[0.005] border border-white/[0.05] rounded-2xl p-6 hover:border-violet-500/20 hover:-translate-y-1 transition-all duration-300 backdrop-blur-sm shadow-sm",
  featIconFrame: "p-3 bg-white/[0.03] border border-white/[0.05] rounded-xl w-fit mb-5 group-hover:scale-105 group-hover:bg-violet-500/10 group-hover:border-violet-500/20 transition-all duration-300",
  featTitle: "text-base font-bold mb-2 text-slate-200 tracking-tight",
  featDescription: "text-slate-400 text-xs sm:text-sm leading-relaxed font-light",
};