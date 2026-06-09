export const CodingPracticeSessionStyles = {
    container: "min-h-screen bg-[#040815] bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-violet-950/10 via-[#040815] to-[#040815] p-4 sm:p-6 md:p-8 select-none flex justify-center w-full",
    wrapper: "max-w-7xl w-full mx-auto flex flex-col gap-6",

    // Header Blocks
    headerRow: "w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.04] pb-5 text-left",
    headerTitle: "text-2xl sm:text-3xl font-black tracking-tight text-white",
    headerSubtitle: "text-xs sm:text-sm text-slate-400 mt-1 font-medium max-w-xl",

    // Custom Metadata Badges
    difficultyBadgeBase: "px-3.5 py-1.5 rounded-lg text-xs font-black tracking-widest uppercase border",
    difficultyEasy: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
    difficultyMedium: "bg-amber-500/10 border-amber-500/20 text-amber-400",
    difficultyHard: "bg-rose-500/10 border-rose-500/20 text-rose-400",

    // Master Layout Splits
    workspaceGrid: "grid grid-cols-1 lg:grid-cols-2 gap-6 items-start w-full",

    // Fallback Setup Intermediates
    fallbackContainer: "min-h-screen bg-[#040815] flex items-center justify-center w-full p-4",
    fallbackButton: "px-6 py-3 rounded-xl bg-violet-600 text-white font-bold text-sm transition-transform active:scale-95",

    // Left Blueprint Panels Components
    panelCard: "w-full bg-[#0b1020]/40 border border-white/[0.06] backdrop-blur-xl rounded-2xl p-5 sm:p-8 shadow-2xl shadow-black/40 flex flex-col items-start text-left h-full lg:min-h-[720px]",
    panelHeading: "text-lg font-extrabold text-white tracking-tight mb-4",
    questionContainer: "w-full bg-slate-950/40 border border-white/[0.02] p-4 sm:p-5 rounded-xl",
    questionText: "text-sm sm:text-base text-slate-300 leading-relaxed font-medium whitespace-pre-wrap",
    subHeading: "text-xs font-bold tracking-wider text-slate-400 uppercase mb-4",
    examplesStack: "space-y-3 w-full",
    examplePill: "bg-slate-950/80 border border-white/[0.04] rounded-xl p-4 flex flex-col gap-2 w-full shadow-inner",
    exampleInputRow: "flex items-start text-sm font-medium",
    exampleOutputRow: "flex items-start text-sm font-medium border-t border-white/[0.02] pt-2 mt-1",

    // Right Code IDE Components
    editorFrame: "overflow-hidden rounded-2xl border border-white/[0.06] shadow-2xl shadow-black/60 w-full bg-[#1e1e1e]",
    controlsRow: "flex items-center gap-3 w-full",
    runButton: "flex-1 py-3.5 rounded-xl bg-slate-950 border border-white/[0.06] hover:bg-slate-900 text-slate-300 hover:text-white font-bold text-sm transition-all active:scale-[0.98] cursor-pointer shadow-lg text-center",
    submitButton: "flex-1 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:opacity-95 text-white font-black text-sm shadow-xl shadow-violet-950/40 transition-all active:scale-[0.98] cursor-pointer text-center",

    // Terminal Dashboard Log Nodes
    terminalContainer: "w-full bg-slate-950 border border-white/[0.06] rounded-xl overflow-hidden shadow-inner flex flex-col items-start",
    terminalHeader: "w-full bg-slate-900/60 border-b border-white/[0.04] px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2 text-left",
    terminalIndicatorCircle: "w-2 h-2 rounded-full bg-indigo-500 animate-pulse",
    terminalTerminalScreen: "p-4 w-full text-left min-h-[110px] max-h-[180px] overflow-y-auto",
    terminalPreformattedText: "text-emerald-400 font-mono text-xs leading-relaxed whitespace-pre-wrap"
};