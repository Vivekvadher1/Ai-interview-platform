// Analytics
export const CodingAnalyticsStyles = {
    // Global View Layout Framing Structure
    // Default handles Light Mode background/text; dark: restores your premium dark color tones
    container: "w-full min-h-screen bg-slate-50 dark:bg-[#070a13] text-slate-800 dark:text-slate-100 px-4 py-6 sm:px-6 lg:px-10 select-none box-border block overflow-x-hidden m-0 left-0 top-0 transition-colors duration-200",
    wrapper: "max-w-7xl mx-auto flex flex-col gap-8 w-full box-border",

    // Load Handling Layout Containers
    loaderContainer: "min-h-[75vh] w-full bg-slate-50 dark:bg-[#070a13] flex flex-col items-center justify-center text-slate-400 gap-3 box-border",
    loaderSpinner: "w-10 h-10 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin",
    loaderText: "text-sm font-medium tracking-wide animate-pulse",
    emptyContainer: "min-h-[75vh] w-full bg-slate-50 dark:bg-[#070a13] text-slate-400 flex items-center justify-center font-medium box-border",

    // Header Typography Formats
    header: "flex flex-col gap-2 w-full box-border",
    title: "text-4xl font-black tracking-tight text-slate-900 dark:text-white block",
    subtitle: "text-slate-500 dark:text-slate-400 text-sm md:text-base max-w-2xl leading-relaxed block",

    // Core Overview Metric Panel Component
    overviewCard: "w-full rounded-3xl border border-slate-200 dark:border-cyan-500/15 bg-white dark:bg-[#0d121f] p-6 sm:p-8 shadow-md dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)] box-border block overflow-hidden transition-colors duration-200",
    overviewLabel: "text-slate-500 dark:text-slate-400 text-sm uppercase tracking-wider font-bold block",
    overviewValue: "text-5xl font-black text-slate-900 dark:text-white mt-2 tracking-tight block",
    progressTrack: "h-4 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden mt-6 border border-slate-300/10 dark:border-white/[0.02] box-border",
    progressFill: "h-full bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full transition-all duration-500",
    overviewBottom: "flex flex-col md:flex-row gap-4 md:gap-8 mt-6 text-sm text-slate-600 dark:text-slate-300 font-medium w-full box-border",

    // Highlight Performance Panels Row Grid Configurations
    statsGrid: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full box-border items-stretch",

    // Cards mix clean subtle background tints for light mode with your ambient blur states for dark mode
    totalCard: "min-w-0 w-full rounded-3xl border border-cyan-500/30 dark:border-cyan-500/20 bg-cyan-500/[0.03] dark:bg-cyan-500/5 p-6 backdrop-blur-md transition-all duration-300 flex flex-col justify-between box-border shadow-sm dark:shadow-lg",
    acceptedCard: "min-w-0 w-full rounded-3xl border border-emerald-500/30 dark:border-emerald-500/20 bg-emerald-500/[0.03] dark:bg-emerald-500/5 p-6 backdrop-blur-md transition-all duration-300 flex flex-col justify-between box-border shadow-sm dark:shadow-lg",
    rateCard: "min-w-0 w-full rounded-3xl border border-purple-500/30 dark:border-purple-500/20 bg-purple-500/[0.03] dark:bg-purple-500/5 p-6 backdrop-blur-md transition-all duration-300 flex flex-col justify-between box-border shadow-sm dark:shadow-lg",

    cardTop: "flex items-center justify-between mb-4 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider w-full gap-2 box-border",
    cardValueText: "text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-none mb-1 block max-w-full truncate",
    cardSubscriptLabel: "text-xs font-medium text-slate-400 dark:text-slate-500 block truncate max-w-full",

    // Card nested custom mini-metrics (from the prior optimization step)
    cardSubscriptRow: "flex items-center gap-2 mt-4 pt-3 border-t border-slate-200/60 dark:border-white/[0.03] w-full box-border overflow-hidden",
    microBadge: "inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-200/50 dark:bg-white/[0.03] border border-slate-300/40 dark:border-white/[0.05] text-[10px] font-medium text-slate-600 dark:text-slate-400 font-mono tracking-wide whitespace-nowrap",
    microBadgeValue: "text-slate-900 dark:text-white font-bold",

    // Graphic Icons
    iconCyan: "h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-600 dark:text-cyan-400 shrink-0",
    iconGreen: "h-10 w-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0",
    iconPurple: "h-10 w-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0",

    // Metric Section Allocation Distribution Layouts
    analyticsGrid: "grid grid-cols-1 xl:grid-cols-2 gap-6 w-full box-border",
    distributionCard: "w-full rounded-3xl border border-slate-200 dark:border-white/[0.06] bg-white dark:bg-[#0d121f] p-6 shadow-md dark:shadow-xl box-border block transition-colors duration-200",
    distributionItem: "mb-5 last:mb-0 w-full block box-border",
    distributionHeader: "flex items-center justify-between mb-2 w-full box-border gap-4",
    distributionLabel: "text-slate-700 dark:text-slate-300 text-sm font-semibold tracking-wide truncate",
    distributionValue: "text-slate-500 dark:text-slate-400 font-mono text-sm font-bold shrink-0",
    distributionTrack: "h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-300/10 dark:border-white/[0.01] box-border",
    distributionFill: "h-full bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full transition-all duration-500",

    // Lower Container Recent Submissions Block Card Component
    activityCard: "w-full rounded-3xl border border-slate-200 dark:border-white/[0.06] bg-white dark:bg-[#0d121f] p-6 shadow-md dark:shadow-2xl box-border block transition-colors duration-200",
    sectionTitle: "text-xl font-black text-slate-900 dark:text-white tracking-tight block",
    textWrapper: "flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pb-6 mb-6 border-b border-slate-200 dark:border-white/[0.04] w-full box-border",
    recentHeaderTitleGroup: "space-y-1 flex-shrink-0",
    recentSubmissionsHeaderTitle: "text-xl font-black text-slate-900 dark:text-white tracking-tight mb-1 block",
    text: "text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 block",

    // Dynamic Recent Cards Feed Rows Grid
    recentGrid: "grid grid-cols-1 md:grid-cols-2 gap-5 w-full box-border",

    recentCard: (verdict: string) => `
        group relative rounded-2xl border bg-slate-50 dark:bg-[#090d16] p-6 hover:bg-slate-100 dark:hover:bg-[#0e1424] 
        transition-all duration-300 flex flex-col justify-between gap-4 border-slate-200 dark:border-white/[0.04] border-l-4
        w-full box-border overflow-hidden min-w-0
        ${verdict === "Accepted"
            ? "hover:border-emerald-500/40 dark:hover:border-emerald-500/30 border-l-emerald-500"
            : verdict === "Partially Accepted"
                ? "hover:border-amber-500/40 dark:hover:border-amber-500/30 border-l-amber-500"
                : "hover:border-red-500/40 dark:hover:border-red-500/30 border-l-red-500"
        }
    `,

    recentQuestion: "text-base font-bold text-slate-800 dark:text-slate-100 leading-snug line-clamp-2 tracking-wide flex-grow break-words",
    recentMeta: "flex items-center justify-between pt-3 border-t border-slate-200 dark:border-white/[0.03] mt-2 w-full box-border gap-4",
    date: "flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-xs font-medium font-mono shrink-0",

    // Badges & Micro Labels
    badgeWrapper: "flex items-center justify-between gap-2 shrink-0",
    badge: "inline-flex items-center px-2.5 py-1 rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-bold tracking-wide border border-cyan-500/10 whitespace-nowrap",
    scoreBadge: "inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 text-xs font-mono font-bold border border-slate-300/50 dark:border-white/[0.02] whitespace-nowrap",

    verdictBadge: (verdict: string) => `
        px-2.5 py-0.5 rounded-md text-xs font-bold tracking-wide border whitespace-nowrap shrink-0
        ${verdict === "Accepted"
            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
            : verdict === "Partially Accepted"
                ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
                : "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20"
        }
    `,

    paginationToolbarWrapper: "mt-8 pt-6 border-t border-slate-200 dark:border-white/[0.04] w-full flex justify-center overflow-hidden box-border",
};

// History
export const CodingHistoryStyles = {
    // Main Layout Layout Rules
    container:
        "min-h-screen bg-[#040815] bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-indigo-950/10 via-[#040815] to-[#040815] px-4 py-8 sm:py-12 select-none flex justify-center w-full font-sans",
    wrapper: "max-w-6xl w-full mx-auto flex flex-col gap-6",

    // Header View Layout Configurations
    header:
        "w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.04] pb-6 text-left",
    title: "text-2xl sm:text-3xl font-black tracking-tight text-white",
    subtitle:
        "text-xs sm:text-sm text-slate-400 mt-1 font-medium leading-relaxed",
    analyticsButton:
        "inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-white/[0.06] hover:border-violet-500/40 text-slate-300 hover:text-white text-xs sm:text-sm font-bold tracking-wide transition-all active:scale-[0.98] cursor-pointer shadow-lg hover:bg-slate-800/50 shrink-0 self-start sm:self-center",

    // Dashboard Stats Core Metrics Matrix Cards
    statsGrid: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full",
    totalCard:
        "bg-[#0b1020]/30 border border-white/[0.04] p-5 rounded-2xl flex flex-col text-left relative overflow-hidden shadow-xl",
    acceptedCard:
        "bg-[#0b1020]/30 border border-[#10b981]/10 p-5 rounded-2xl flex flex-col text-left relative overflow-hidden shadow-xl",
    rejectedCard:
        "bg-[#0b1020]/30 border border-[#f43f5e]/10 p-5 rounded-2xl flex flex-col text-left relative overflow-hidden shadow-xl",
    textWrapper: "flex items-center justify-between w-full mb-2",
    statLabel: "text-xs font-bold uppercase tracking-widest text-slate-400",
    submitIconWrapper: "p-2 rounded-lg bg-cyan-500/5 border border-cyan-500/10",
    checkIconWrapper:
        "p-2 rounded-lg bg-emerald-500/5 border border-emerald-500/10",
    closeIconWrapper: "p-2 rounded-lg bg-rose-500/5 border border-rose-500/10",
    statNumber: "text-3xl font-black text-white font-mono tracking-tight",
    statSubText: "text-xs text-slate-500 font-medium mt-1 tracking-wide",

    // Filters Controls Toolbars Row
    filterWrapper:
        "w-full bg-[#0b1020]/40 border border-white/[0.06] rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 text-left backdrop-blur-xl",
    filterText:
        "text-sm sm:text-base font-black tracking-tight text-white uppercase",
    filterSubtext: "text-xs font-semibold text-slate-500 mt-0.5 tracking-wider",

    // Global Sync Status Progress Animations Fallbacks
    loaderFrame:
        "min-h-screen bg-[#040815] flex flex-col items-center justify-center gap-4 w-full p-4 font-sans",
    loaderRing:
        "w-8 h-8 rounded-full border-2 border-t-violet-500 border-r-transparent border-b-transparent border-l-transparent animate-spin",
    loaderLabel:
        "text-xs font-bold tracking-widest text-slate-400 uppercase animate-pulse",
    empty:
        "w-full py-16 text-center text-slate-500 border border-dashed border-white/[0.06] rounded-2xl text-sm font-medium tracking-wide bg-[#0b1020]/10",

    // Desktop Responsive Log Layout Viewport
    logDisplayWrapperFrame: "w-full flex flex-col gap-4",
    tableCard:
        "w-full bg-[#0b1020]/20 border border-white/[0.06] rounded-2xl overflow-hidden backdrop-blur-md shadow-2xl flex flex-col",
    desktopTable: "hidden md:flex",
    tableHeader:
        "grid grid-cols-[2fr_1fr_1.2fr_1fr_1fr] gap-4 px-6 py-4 bg-slate-950/60 border-b border-white/[0.04] text-[11px] font-black uppercase tracking-widest text-slate-500 text-left items-center select-none",

    row: (verdict: string) => `
    grid grid-cols-[2fr_1fr_1.2fr_1fr_1fr] gap-4 px-6 py-4.5 border-b border-white/[0.02] last:border-none text-left items-center transition-all duration-150 cursor-pointer hover:bg-white/[0.02]
    ${verdict === "Accepted" ? "hover:border-l-2 hover:border-l-emerald-500" : "hover:border-l-2 hover:border-l-rose-500"}
  `,
    question: "text-sm font-semibold text-slate-200 tracking-wide truncate pr-2",
    language:
        "text-xs font-bold font-mono text-cyan-400 tracking-wide bg-cyan-500/5 px-2.5 py-1 rounded-md border border-cyan-500/10 inline-block justify-self-start",
    score: "flex flex-col gap-0.5 text-left",
    passedScore: "text-[10px] text-slate-500 font-bold uppercase tracking-wider",
    date: "text-xs text-slate-500 font-mono font-medium",

    // Responsive Mobile Layout Stack View
    mobileList: "flex flex-col gap-4 md:hidden w-full",
    mobileCard: (verdict: string) => `
    bg-[#0b1020]/40 border border-white/[0.06] rounded-2xl p-5 flex flex-col gap-3.5 text-left transition-all active:scale-[0.99] cursor-pointer
    ${verdict === "Accepted" ? "border-l-4 border-l-emerald-500" : "border-l-4 border-l-rose-500"}
  `,
    mobileQuestion: "text-sm font-black text-white tracking-wide leading-snug",
    mobileMeta:
        "flex items-center justify-between text-xs font-medium border-b border-white/[0.02] pb-2 text-slate-500",
    mobileScore:
        "font-mono font-bold text-slate-300 bg-white/[0.02] px-2 py-0.5 rounded border border-white/[0.04]",
    mobileBottom: "flex items-center justify-between pt-1",
    mobileDate: "text-[10px] text-slate-500 font-mono font-medium",

    // Evaluated System Execution Status Badges
    verdictBadge: (verdict: string) => `
    px-2.5 py-1 rounded-full text-[10px] font-black tracking-wider uppercase inline-block text-center shadow-sm select-none
    ${verdict === "Accepted"
            ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
            : verdict === "Partially Accepted"
                ? "bg-amber-500/10 border border-amber-500/20 text-amber-400"
                : "bg-rose-500/10 border border-rose-500/20 text-rose-400"
        }
  `,

    // Core Footer Component Wrappers
    paginationLayoutWrapperContainer:
        "w-full flex items-center justify-center pt-2",
};

// Home
export const CodingPracticeHomeStyle = {
    // Global Shell View Layout Definitions
    container:
        "min-h-screen bg-[#040815] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-950/15 via-[#040815] to-[#040815] px-4 py-12 md:py-20 flex items-center justify-center select-none font-sans",
    wrapper: "max-w-4xl w-full mx-auto flex flex-col items-center justify-center",

    // Title Typographic Header Layout Section
    headerContainer:
        "mb-10 md:mb-14 max-w-xl text-center flex flex-col items-center",
    headerTitle:
        "text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400",
    headerSubtitle:
        "text-sm sm:text-base text-slate-400 mt-3 font-medium leading-relaxed max-w-md",

    // Base Card Dashboard Container Styling Frame
    cardContainer:
        "w-full bg-[#0b1020]/40 border border-white/[0.06] backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-2xl shadow-black/50 relative overflow-hidden flex flex-col items-center",
    cardGlowLine:
        "absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-violet-500/20 to-transparent",

    // Structural Form Component Block Wrappers
    sectionBlock: "w-full mb-8 sm:mb-10 flex flex-col items-center last:mb-6",
    sectionLabel:
        "text-xs sm:text-sm font-bold tracking-widest text-slate-400 uppercase mb-5",

    // Responsive Dynamic Balancing Grid Alignment Classes
    skillsGrid: "grid grid-cols-2 md:grid-cols-4 gap-3 w-full justify-center",
    languagesGrid: "grid grid-cols-2 md:grid-cols-4 gap-3 w-full justify-center",
    difficultyGrid: "grid grid-cols-3 gap-3 w-full max-w-md",

    // Selection Buttons Interface Modifiers Matrix
    baseButton:
        "p-3 rounded-xl border text-center font-bold text-xs sm:text-sm transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none w-full truncate cursor-pointer",
    inactiveButton:
        "bg-slate-900/40 border-white/[0.04] text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 hover:border-white/10",

    // Interactive Custom Option Accent Highlights
    activeSkillButton:
        "bg-gradient-to-r from-violet-600 to-indigo-600 border-violet-500 text-white shadow-lg shadow-violet-600/20",
    activeLanguageButton:
        "bg-gradient-to-r from-cyan-600 to-blue-600 border-cyan-500 text-white shadow-lg shadow-cyan-600/20",
    activeDifficultyButton:
        "bg-fuchsia-600 border-fuchsia-500 text-white shadow-lg shadow-fuchsia-600/20",

    // Main System Submission Control Node Core Hooks
    actionButtonWrapper: "w-full max-w-md relative group/btn mt-2",
    actionButtonGlowPulse:
        "absolute inset-0 bg-violet-600/20 blur-xl rounded-2xl animate-pulse",
    actionButton:
        "w-full py-4 rounded-xl font-extrabold tracking-wide text-white text-sm sm:text-base bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 hover:opacity-95 active:scale-[0.995] transition-all duration-200 disabled:opacity-40 disabled:pointer-events-none shadow-xl shadow-violet-950/20 cursor-pointer flex items-center justify-center",

    // Interactive Loader Inline Processing Feedback Elements
    loadingSpinnerWrapper:
        "flex items-center justify-center gap-2 text-xs sm:text-sm tracking-wide font-bold uppercase",
    loadingSpinnerIcon: "animate-spin h-5 w-5 text-white shrink-0",
};

// Result
export const CodingPracticeResultStyles = {
    // Page Shell Layout Containers
    container:
        "min-h-screen bg-[#040815] bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-indigo-950/10 via-[#040815] to-[#040815] px-4 py-8 sm:py-12 select-none flex justify-center w-full font-sans",
    wrapper: "max-w-5xl w-full mx-auto flex flex-col gap-6",

    // Guard Clause Protected Error Route Fallbacks
    fallbackContainer:
        "min-h-screen bg-[#040815] flex items-center justify-center w-full p-4 font-sans",
    fallbackButton:
        "px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-extrabold text-sm shadow-xl tracking-wider uppercase cursor-pointer hover:opacity-95 transition-all",

    // Master Layout Headers Formattings
    headerContainer: "w-full text-left border-b border-white/[0.04] pb-5",
    headerTitle: "text-2xl sm:text-3xl font-black tracking-tight text-white",
    headerSubtitle:
        "text-xs sm:text-sm text-slate-400 mt-1 font-medium tracking-wide",

    // Metrics Layout Component Dashboard Split Configurations
    summarySplitGrid:
        "grid grid-cols-1 md:grid-cols-2 gap-5 w-full items-stretch",
    cardContainer:
        "bg-[#0b1020]/40 border border-white/[0.06] backdrop-blur-xl rounded-2xl p-6 sm:p-8 shadow-2xl shadow-black/40 flex flex-col items-center justify-center text-center relative overflow-hidden w-full",
    cardGlowLine:
        "absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-violet-500/20 to-transparent",

    // Dynamic Content Color Evaluation States Accent Headers
    statusHeading: (verdict: string) => `
    text-xl sm:text-2xl font-black tracking-tight uppercase
    ${verdict === "Accepted"
            ? "text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400"
            : verdict === "Partially Accepted"
                ? "text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400"
                : "text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-red-500"
        }
  `,
    statusSubtitle:
        "text-xs sm:text-sm text-slate-400 mt-2 font-medium max-w-xs leading-relaxed",

    // Numeric Score Assessment Metrics Data Nodes
    scoreMetricDisplay:
        "text-5xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400 tracking-tighter font-mono",
    scoreMetricLabel:
        "text-[11px] font-bold tracking-widest text-slate-400 uppercase mt-2",

    // State Dependent Evaluator Assertions Badges Framework
    casesPillBase:
        "mt-4 px-4 py-1.5 rounded-full text-xs font-black tracking-wider uppercase border shadow-sm",
    casesPillFullPass: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
    casesPillPartialPass: "bg-amber-500/10 border-amber-500/20 text-amber-400",

    // Static Section Group Panel Component Architectures
    blockPanelCard:
        "w-full bg-[#0b1020]/40 border border-white/[0.06] backdrop-blur-xl rounded-2xl p-5 sm:p-7 md:p-8 shadow-xl flex flex-col items-start text-left",
    panelHeading:
        "text-sm sm:text-base font-black uppercase tracking-wider text-slate-400 mb-4",
    preTextWrapper:
        "w-full bg-slate-950/40 border border-white/[0.02] p-5 rounded-xl",
    narrativeParagraph:
        "text-sm sm:text-base text-slate-200 leading-relaxed font-medium whitespace-pre-wrap tracking-wide",

    // Assertions Mapping Framework Columns Templates
    assertionsMatrixGrid:
        "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full",

    assertionItemRow: (passed: boolean) => `
    flex items-center justify-between rounded-xl border px-4 py-3.5 w-full transition-all duration-200
    ${passed
            ? "border-emerald-500/20 bg-emerald-500/[0.03]"
            : "border-rose-500/20 bg-rose-500/[0.03]"
        }
  `,

    assertionBadgeLabel: (passed: boolean) => `
    text-xs font-black tracking-wider uppercase font-sans
    ${passed ? "text-emerald-400" : "text-rose-400"}
  `,

    // Native File Pre-Container Formatting Framework Rules
    sourceCodeBlock:
        "w-full bg-slate-950 border border-white/[0.04] p-5 rounded-xl overflow-x-auto text-slate-300 font-mono text-xs sm:text-sm leading-relaxed shadow-inner max-h-[400px] overflow-y-auto custom-scrollbar",

    // Global Context Control Footer Elements Wrapper
    actionsFooterRow:
        "w-full flex items-center justify-center sm:justify-start gap-4 flex-wrap mt-2",
    ctaPrimaryButton:
        "flex-1 sm:flex-initial px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-extrabold text-xs sm:text-sm tracking-wider uppercase shadow-xl shadow-violet-950/40 hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer text-center min-w-[180px]",
    ctaSecondaryButton:
        "flex-1 sm:flex-initial px-6 py-3.5 rounded-xl bg-slate-900 border border-white/[0.06] text-slate-400 hover:text-white font-bold text-xs sm:text-sm tracking-wider uppercase shadow-lg hover:bg-slate-800/80 active:scale-[0.98] transition-all cursor-pointer text-center min-w-[180px]",
};

// PracticeSession
export const CodingPracticeSessionStyles = {
    // Global Shell View Layout Definitions
    container:
        "min-h-screen bg-[#040815] bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-violet-950/10 via-[#040815] to-[#040815] p-4 sm:p-6 md:p-8 select-none flex justify-center w-full font-sans",
    wrapper: "max-w-7xl w-full mx-auto flex flex-col gap-6",

    // Workspace Header Block
    headerRow:
        "w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.04] pb-5 text-left",
    headerTitle: "text-2xl sm:text-3xl font-black tracking-tight text-white",
    headerSubtitle:
        "text-xs sm:text-sm text-slate-400 mt-1 font-medium max-w-xl leading-relaxed",

    // Custom Metadata Badges
    difficultyBadgeBase:
        "px-3.5 py-1.5 rounded-lg text-xs font-black tracking-widest uppercase border inline-block",
    difficultyEasy: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
    difficultyMedium: "bg-amber-500/10 border-amber-500/20 text-amber-400",
    difficultyHard: "bg-rose-500/10 border-rose-500/20 text-rose-400",

    // Responsive Master Split Grid Layout
    workspaceGrid: "grid grid-cols-1 lg:grid-cols-2 gap-6 items-start w-full",

    // Guard Clause Route Fallbacks Intermediates
    fallbackContainer:
        "min-h-screen bg-[#040815] flex items-center justify-center w-full p-4 font-sans",
    fallbackButton:
        "px-6 py-3 rounded-xl bg-violet-600 text-white font-extrabold text-sm tracking-wider uppercase transition-transform active:scale-95 cursor-pointer hover:bg-violet-700",

    // Left Section Card Panels Architecture
    panelCard:
        "w-full bg-[#0b1020]/40 border border-white/[0.06] backdrop-blur-xl rounded-2xl p-5 sm:p-8 shadow-2xl shadow-black/40 flex flex-col items-start text-left lg:min-h-[720px]",
    panelHeading:
        "text-sm sm:text-base font-black uppercase tracking-wider text-slate-400 mb-4",
    questionContainer:
        "w-full bg-slate-950/40 border border-white/[0.02] p-4 sm:p-5 rounded-xl",
    questionText:
        "text-sm sm:text-base text-slate-200 leading-relaxed font-medium whitespace-pre-wrap tracking-wide",
    subHeading: "text-xs font-bold tracking-widest text-slate-400 uppercase mb-4",
    examplesStack: "space-y-3 w-full",
    examplePill:
        "bg-slate-950/80 border border-white/[0.04] rounded-xl p-4 flex flex-col gap-2 w-full shadow-inner",
    exampleInputRow: "flex items-start text-sm font-medium w-full",
    exampleOutputRow:
        "flex items-start text-sm font-medium border-t border-white/[0.02] pt-2 mt-1 w-full",

    // Right Section IDE Control Containers
    editorFrame:
        "overflow-hidden rounded-2xl border border-white/[0.06] shadow-2xl shadow-black/60 w-full bg-[#1e1e1e]",
    controlsRow: "flex items-center gap-3 w-full",
    runButton:
        "flex-1 py-3.5 rounded-xl bg-slate-950 border border-white/[0.06] hover:bg-slate-900 text-slate-400 hover:text-white font-bold text-xs sm:text-sm tracking-wider uppercase transition-all active:scale-[0.98] cursor-pointer shadow-lg text-center truncate",
    submitButton:
        "flex-1 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:opacity-95 text-white font-black text-xs sm:text-sm tracking-wider uppercase shadow-xl shadow-violet-950/40 transition-all active:scale-[0.98] cursor-pointer text-center truncate",

    // Terminal Integration Logging Node Interfaces
    terminalContainer:
        "w-full bg-slate-950 border border-white/[0.06] rounded-xl overflow-hidden shadow-inner flex flex-col items-start",
    terminalHeader:
        "w-full bg-slate-900/60 border-b border-white/[0.04] px-4 py-2.5 text-[11px] font-black uppercase tracking-widest text-slate-500 flex items-center gap-2 text-left select-none",
    terminalIndicatorCircle: "w-2 h-2 rounded-full bg-indigo-500 animate-pulse",
    terminalTerminalScreen:
        "p-4 w-full text-left min-h-[120px] max-h-[180px] overflow-y-auto custom-scrollbar",
    terminalPreformattedText:
        "text-emerald-400 font-mono text-xs sm:text-sm leading-relaxed whitespace-pre-wrap",
};

// Submission Detail
export const CodingSubmissionDetailsStyles = {
    // Page
    container: "min-h-screen bg-[#070a13] text-slate-100 p-6 lg:p-10",

    wrapper: "max-w-6xl mx-auto flex flex-col gap-6",

    // Loading
    loadingContainer:
        "min-h-screen flex items-center justify-center bg-[#070a13] text-slate-400 text-lg font-medium",

    emptyContainer:
        "min-h-screen flex flex-col items-center justify-center gap-6 bg-[#070a13] text-slate-300",

    // Header
    header:
        "flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-2",

    title: "text-4xl font-black tracking-tight text-white",

    subtitle: "text-slate-400 mt-2",

    // Verdict Badge
    verdictBadge: "px-4 py-2 rounded-full text-sm font-bold border shrink-0",

    accepted: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",

    partial: "bg-amber-500/15 text-amber-400 border-amber-500/30",

    failed: "bg-red-500/15 text-red-400 border-red-500/30",

    // Stats
    statsGrid: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",

    statCard:
        "bg-[#0d121f] border border-white/[0.06] rounded-3xl p-5 hover:border-cyan-500/20 transition-all duration-200",

    card: "bg-[#0d121f] border border-white/[0.06] rounded-3xl p-6 lg:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.35)]",

    question: "text-slate-200 text-lg leading-8",

    // Progress
    progressTrack: "h-4 rounded-full bg-slate-800 overflow-hidden mt-4",

    progressFill:
        "h-full rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500 transition-all duration-700",

    // Button
    backButton:
        "px-5 py-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-semibold hover:bg-cyan-500/20 transition-all duration-200",

    // Problem Card
    problemHeader:
        "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4",

    problemTitle: "text-xl font-bold text-white",

    questionWrapper: "border-l-4 border-cyan-500 pl-5",

    infoGrid: "grid grid-cols-1 md:grid-cols-2 gap-4 mt-6",

    infoCard: "bg-white/[0.02] border border-white/[0.05] rounded-2xl p-4",

    infoLabel: "text-xs uppercase tracking-wider text-slate-500 mb-2",

    infoValue: "text-slate-200 font-medium",

    languageValue: "text-cyan-400 font-semibold",

    // Code Section
    codeHeader: "flex items-center justify-between mb-4",

    sectionTitle: "text-xl font-bold text-white",

    readOnlyText: "text-sm text-slate-500",

    editorWrapper: "overflow-hidden rounded-2xl border border-white/[0.06]",

    // Stats
    statLabel: "text-slate-500 text-sm mb-2",

    statValue: "text-3xl font-black text-white",

    languageStatValue: "text-lg md:text-2xl font-bold text-cyan-400 break-words",

    // Footer
    buttonWrapper: "flex justify-start",
};
