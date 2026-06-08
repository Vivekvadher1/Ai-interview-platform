export const SettingStyles = {
  layoutWrapper: "min-h-screen bg-[#040815] text-slate-100 px-4 py-8 sm:py-12 relative overflow-x-hidden select-none",
  glowLeft: "absolute top-1/4 left-[-20%] w-[600px] h-[600px] rounded-full bg-violet-600/5 blur-[160px] pointer-events-none -z-10",
  glowRight: "absolute bottom-1/4 right-[-20%] w-[600px] h-[600px] rounded-full bg-fuchsia-600/5 blur-[160px] pointer-events-none -z-10",
  container: "max-w-5xl mx-auto relative z-10 flex flex-col md:flex-row gap-8 items-start",
  
  // Sidebar Tabs Layout
  sidebar: "w-full md:w-64 flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-x-visible pb-3 md:pb-0 border-b md:border-b-0 md:border-r border-white/[0.04] shrink-0 scrollbar-none",
  tabButton: "flex items-center gap-2.5 px-4 py-3 rounded-xl font-bold text-xs sm:text-sm bg-violet-500/10 border border-violet-500/20 text-violet-400 shrink-0 whitespace-nowrap text-left",
  
  // Cards & Form Components
  glassCard: "flex-1 w-full bg-gradient-to-br from-[#090f24]/90 via-[#060b1a]/95 to-[#030611] border border-white/[0.06] rounded-[24px] p-5 sm:p-8 shadow-[0_30px_70px_rgba(0,0,0,0.5)] backdrop-blur-2xl relative overflow-hidden",
  sectionTitle: "text-xs font-bold text-violet-400 uppercase tracking-widest block mb-4",
  inputGroup: "flex flex-col gap-2 mb-5",
  label: "text-[11px] font-bold text-slate-500 uppercase tracking-wider",
  select: "w-full rounded-xl bg-slate-950/60 border border-white/[0.08] p-3 text-slate-100 outline-none transition-all duration-300 font-medium text-sm focus:border-violet-500/50 focus:ring-4 focus:ring-violet-500/10 cursor-pointer appearance-none",
  toggleContainer: "flex items-center justify-between p-4 bg-slate-950/40 border border-white/[0.04] rounded-xl mb-3",

  // Interactive Buttons
  btnPrimary: "flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white transition-all duration-300 shadow-xl shadow-purple-500/10 active:scale-[0.98] text-sm cursor-pointer",
};
