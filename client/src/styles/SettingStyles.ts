export const SettingStyles = {
  // Page boundaries and ambient backgrounds
  // FIXED: Added relative layout rules and tight tracking to wipe out canvas overflow
  layoutWrapper: "w-full min-h-screen bg-[#040815] text-slate-100 px-4 py-8 sm:py-12 relative overflow-hidden select-none m-0 top-0 left-0 block",
  
  // FIXED: Rebalanced sizing layers to prevent viewport width bleeding
  glowLeft: "absolute top-1/4 left-[-10%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] rounded-full bg-violet-600/5 blur-[120px] sm:blur-[160px] pointer-events-none -z-10",
  glowRight: "absolute bottom-1/4 right-[-10%] w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] rounded-full bg-fuchsia-600/5 blur-[120px] sm:blur-[160px] pointer-events-none -z-10",
  
  // Header section
  headerSection: "max-w-3xl mx-auto mb-6 text-left w-full relative block clear-both",
  headerTitle: "text-2xl sm:text-3xl font-black text-white tracking-tight leading-none",
  headerSubtitle: "text-xs text-slate-500 mt-1.5",

  // 1-COLUMN GLOBAL STACK: Row 1 (Sidebar Tab) -> Row 2 (Form Card)
  container: "max-w-3xl mx-auto relative z-10 flex flex-col gap-6 w-full box-border",
  
  // ROW 1: Top navigation block stretching full width
  sidebar: "w-full flex flex-row gap-2 pb-2 border-b border-white/[0.04]",
  tabButton: "flex items-center gap-2.5 px-5 py-3 rounded-xl font-bold text-xs sm:text-sm bg-violet-500/10 border border-violet-500/20 text-violet-400 whitespace-nowrap text-left",
  
  // ROW 2: Core configuration panel spanning full width beneath the tab
  glassCard: "w-full bg-gradient-to-br from-[#090f24]/90 via-[#060b1a]/95 to-[#030611] border border-white/[0.06] rounded-[24px] p-5 sm:p-8 shadow-[0_30px_70px_rgba(0,0,0,0.5)] backdrop-blur-2xl relative overflow-hidden box-border",
  cardWrapper: "text-left w-full block",
  sectionTitle: "text-xs font-bold text-violet-400 uppercase tracking-widest block mb-5 text-left",
  
  // Form elements inside the card following a stacked layout sequence
  formStack: "flex flex-col gap-5 w-full",
  inputGroup: "flex flex-col gap-2 w-full relative",
  label: "text-[11px] font-bold text-slate-500 uppercase tracking-wider text-left",
  selectContainer: "relative w-full block",
  select: "w-full rounded-xl bg-slate-950/60 border border-white/[0.08] p-3.5 pr-10 text-slate-100 outline-none transition-all duration-300 font-medium text-sm focus:border-violet-500/50 focus:ring-4 focus:ring-violet-500/10 cursor-pointer appearance-none text-left",
  selectChevronIcon: "w-4 h-4",
  
  // Chevron position centered dynamically relative to the dropdown select box
  selectChevron: "absolute right-4 top-1/2 -translate-y-1/2 flex items-center pointer-events-none text-slate-500",
  
  // Toggle layout rules
  toggleContainer: "flex items-center justify-between p-4 bg-slate-950/40 border border-white/[0.04] rounded-xl mt-2 w-full text-left box-border",
  toggleTextContainer: "pr-4",
  toggleHeading: "text-sm font-bold text-slate-200",
  toggleDescription: "text-[11px] text-slate-500 mt-0.5 leading-normal",
  toggleCheckbox: "w-4 h-4 accent-violet-500 cursor-pointer rounded bg-slate-900 border-white/10 shrink-0",

  // Actions footer
  actionsRow: "flex justify-end pt-4 mt-6 border-t border-white/[0.04] w-full",
  btnPrimary: "flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white transition-all duration-300 shadow-xl shadow-purple-500/10 active:scale-[0.98] text-sm cursor-pointer whitespace-nowrap",
};