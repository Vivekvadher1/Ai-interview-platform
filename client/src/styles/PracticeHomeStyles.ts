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