export const CodingPracticeResultStyles = {
    // Page Main Wrapper Layout
    container: "min-h-screen bg-[#040815] bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-indigo-950/10 via-[#040815] to-[#040815] px-4 py-8 sm:py-12 select-none flex justify-center w-full",
    wrapper: "max-w-5xl w-full mx-auto flex flex-col gap-6",

    // Guard Clauses Fallbacks Elements
    fallbackContainer: "min-h-screen bg-[#040815] flex items-center justify-center w-full p-4",
    fallbackButton: "px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-sm shadow-xl tracking-wide",

    // Master Header Formattings
    headerContainer: "w-full text-left border-b border-white/[0.04] pb-5",
    headerTitle: "text-2xl sm:text-3xl font-black tracking-tight text-white",
    headerSubtitle: "text-xs sm:text-sm text-slate-400 mt-1 font-medium",

    // Top Metrics Split Layout Configs
    summarySplitGrid: "grid grid-cols-1 md:grid-cols-2 gap-5 w-full items-stretch",

    // Base Segmented Card Panel Elements
    cardContainer: "bg-[#0b1020]/40 border border-white/[0.06] backdrop-blur-xl rounded-2xl p-6 sm:p-8 shadow-2xl shadow-black/40 flex flex-col items-center justify-center text-center relative overflow-hidden w-full",
    cardGlowLine: "absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-violet-500/20 to-transparent",

    // Success Card Metadata Contexts
    statusSuccessHeading: "text-xl sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400 tracking-tight",
    statusSuccessSubtitle: "text-xs sm:text-sm text-slate-400 mt-2 font-medium max-w-sm leading-relaxed",

    // Numeric Scoring Evaluation Blocks 
    scoreMetricDisplay: "text-5xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400 tracking-tighter",
    scoreMetricLabel: "text-xs font-bold tracking-wider text-slate-400 uppercase mt-2",

    // Dynamic Conditionally Colored Pill State Variants
    casesPillBase: "mt-4 px-4 py-1.5 rounded-full text-xs font-extrabold tracking-wide border shadow-sm",
    casesPillFullPass: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
    casesPillPartialPass: "bg-amber-500/10 border-amber-500/20 text-amber-400",

    // Core Structured Section Panels
    blockPanelCard: "w-full bg-[#0b1020]/40 border border-white/[0.06] backdrop-blur-xl rounded-2xl p-5 sm:p-7 md:p-8 shadow-xl flex flex-col items-start text-left",
    panelHeading: "text-base sm:text-lg font-extrabold text-white tracking-tight mb-4",
    preTextWrapper: "w-full bg-slate-950/40 border border-white/[0.02] p-4 rounded-xl",
    narrativeParagraph: "text-sm sm:text-base text-slate-300 leading-relaxed font-medium whitespace-pre-wrap",

    // Interactive Live Terminals Trace Panels
    terminalContainer: "w-full bg-slate-950 border border-white/[0.06] rounded-xl p-4 min-h-[90px] shadow-inner",
    terminalOutputPre: "text-emerald-400 font-mono text-xs sm:text-sm leading-relaxed whitespace-pre-wrap",

    // Native Source Document Pre-Containers
    sourceCodeBlock: "w-full bg-slate-950 border border-white/[0.04] p-4 rounded-xl overflow-x-auto text-slate-300 font-mono text-xs sm:text-sm leading-relaxed shadow-inner max-h-[380px] overflow-y-auto",

    // Bottom Call-To-Action Layout Groupings
    actionsFooterRow: "w-full flex items-center justify-center sm:justify-start gap-4 flex-wrap mt-2",
    ctaPrimaryButton: "flex-1 sm:flex-initial px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-black text-sm shadow-xl shadow-violet-950/40 hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer text-center min-w-[160px]",
    ctaSecondaryButton: "flex-1 sm:flex-initial px-6 py-3.5 rounded-xl bg-slate-900 border border-white/[0.06] text-slate-300 hover:text-white font-bold text-sm shadow-lg hover:bg-slate-800/80 active:scale-[0.98] transition-all cursor-pointer text-center min-w-[160px]"
};