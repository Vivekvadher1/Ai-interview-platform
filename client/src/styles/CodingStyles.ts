// Coding Styles

// Coding Editor
export const CodeEditorStyles = {
  wrapper: "w-full h-full relative overflow-hidden bg-[#1e1e1e]",

  loadingOverlay:
    "absolute inset-0 flex items-center justify-center bg-[#1e1e1e] text-slate-400 gap-2.5",

  loadingSpinner:
    "w-4 h-4 border-2 border-violet-500 border-t-transparent rounded-full animate-spin",

  loadingText: "text-xs font-mono tracking-wide",
};

// Coding Console
export const consolePanelStyles = {
  wrapper: "h-full bg-[#0d1117] flex flex-col overflow-hidden",

  header:
    "px-4 py-2.5 border-b border-white/[0.06] bg-[#090d14] flex items-center justify-between shrink-0",

  headerTitle:
    "text-[10px] sm:text-xs uppercase font-bold tracking-widest text-slate-400 flex items-center gap-2",

  statusDot: "w-2 h-2 rounded-full bg-emerald-500 animate-pulse",

  windowControls: "flex items-center gap-1.5 opacity-40 hidden sm:flex",

  windowDot: "w-2 h-2 rounded-full bg-white/40",

  content:
    "flex-1 p-3 sm:p-4 overflow-y-auto font-mono bg-[#070a0f]/60 selection:bg-violet-500/30",

  output:
    "text-xs sm:text-sm text-emerald-400 whitespace-pre-wrap break-all leading-relaxed font-mono",

  emptyStateWrapper: "h-full flex items-center justify-center",

  emptyStateText:
    "text-xs sm:text-sm text-slate-500 italic font-sans tracking-wide",
};

// Coding Toolbar
export const codingToolbarStyles = {
  container: `
    min-h-14 sm:h-14
    py-2.5 sm:py-0
    border-b border-white/10
    bg-[#0d1117]
    flex flex-col sm:flex-row sm:items-center justify-between
    gap-3 sm:gap-0
    px-4
    shrink-0
  `,

  languageWrapper: `
    w-full sm:w-auto
  `,

  select: `
    w-full sm:w-auto
    bg-black/30
    border border-white/10
    rounded-lg
    px-3 py-2
    text-xs sm:text-sm
    text-white
    outline-none
    cursor-pointer
    focus:border-violet-500/50
    transition
  `,

  option: `
    bg-[#0d1117]
    text-white
  `,

  actions: `
    flex items-center justify-end
    gap-2.5 sm:gap-3
    w-full sm:w-auto
  `,

  runButton: `
    flex-1 sm:flex-none
    text-center
    px-3 py-2 sm:px-4 sm:py-2
    rounded-lg
    bg-white/5
    border border-white/10
    text-xs sm:text-sm
    font-semibold
    text-slate-200
    hover:bg-white/10
    transition
    active:scale-[0.98]
    disabled:opacity-40
    disabled:cursor-not-allowed
    disabled:active:scale-100
  `,

  runLoading: `
    flex items-center justify-center gap-2
  `,

  spinner: `
    w-3.5 h-3.5
    border-2 border-slate-400
    border-t-transparent
    rounded-full
    animate-spin
  `,

  submitButton: `
    flex-1 sm:flex-none
    text-center
    px-3 py-2 sm:px-4 sm:py-2
    rounded-lg
    bg-gradient-to-r
    from-violet-600
    to-fuchsia-600
    text-xs sm:text-sm
    font-bold
    text-white
    hover:opacity-90
    transition
    active:scale-[0.98]
    cursor-pointer
  `,
};
