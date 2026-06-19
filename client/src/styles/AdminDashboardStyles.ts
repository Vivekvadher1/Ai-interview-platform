export const adminDashboardStyles = {
  // Top-Level Layout Wrappers
  dashboardWrapper: "w-full min-h-screen text-slate-800 dark:text-slate-100 px-4 py-6 sm:px-8 sm:py-8 bg-transparent transition-colors duration-200",

  contentContainer: "max-w-6xl mx-auto space-y-6 w-full box-border",

  // Typography Header UI
heading: "text-xl sm:text-2xl lg:text-3xl font-black bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-400 bg-clip-text text-transparent tracking-tight leading-tight",
  subheading: "text-xs text-slate-500 dark:text-slate-400 mt-1",

  // Initial Full-Screen Dashboard Loader Style Block
  globalLoaderWrapper: "w-full min-h-screen bg-slate-50 dark:bg-[#040815] flex flex-col items-center justify-center text-slate-500 dark:text-slate-400 gap-3 box-border transition-colors duration-200",
  globalLoaderSpinner: "w-8 h-8 border-2 border-violet-600 dark:border-violet-500 border-t-transparent rounded-full animate-spin",
  globalLoaderText: "text-xs font-mono uppercase tracking-widest animate-pulse",

  // Contextual Report Evaluation Parsing Loader Style Block
  reportLoaderWrapper: "bg-white/80 dark:bg-[#090f24]/80 border border-slate-200 dark:border-white/[0.06] shadow-md shadow-slate-100 dark:shadow-none rounded-2xl p-20 flex flex-col items-center justify-center text-slate-500 dark:text-slate-400 gap-3 backdrop-blur-xl box-border w-full transition-all duration-200",
  reportLoaderSpinner: "w-6 h-6 border-2 border-fuchsia-600 dark:border-fuchsia-500 border-t-transparent rounded-full animate-spin",
  reportLoaderText: "text-[10px] font-mono uppercase tracking-widest text-slate-400 dark:text-slate-500",
};