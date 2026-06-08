export const loginStyles = {
  // Rich midnight slate background layer for high contrast text readability
  container: "min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-[#0d121f] text-slate-100 p-4 select-none",

  // High-intensity electric atmospheric gradient glows
  glowTop: "absolute top-[-10%] left-[-10%] w-[550px] h-[550px] bg-indigo-600/20 blur-[120px] rounded-full pointer-events-none",
  glowBottom: "absolute bottom-[-10%] right-[-10%] w-[550px] h-[550px] bg-cyan-500/15 blur-[120px] rounded-full pointer-events-none",

  // High-contrast, deeply anchored card container
  card: "relative z-10 w-full max-w-md p-8 rounded-3xl border border-slate-800 bg-[#131926] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] overflow-hidden",
  cardInternalGlow: "absolute -top-20 -right-20 w-48 h-48 bg-cyan-500/10 blur-3xl rounded-full pointer-events-none",

  // Typography & Header Badges
  badge: "inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-bold tracking-wider uppercase mb-4",
  heading: "text-3xl font-black tracking-tight text-white sm:text-4xl",
  subheading: "text-sm text-slate-400 mt-2 mb-8 font-medium",

  // Ultra-visible High-Contrast Inputs
  inputWrapper: "relative flex items-center w-full",
  inputIcon: "absolute left-4 text-slate-400 text-lg transition-colors group-focus-within:text-cyan-400",
  inputField: "w-full pl-11 pr-12 py-4 rounded-xl bg-[#090d16] border border-slate-700 outline-none text-white font-medium placeholder:text-slate-500 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/10 transition-all duration-200 shadow-inner",
  passwordToggle: "absolute right-4 text-slate-400 hover:text-cyan-400 transition-colors text-lg"
};

export const registerStyles = {
  // Balanced high-contrast container
  container: "min-h-screen w-full flex items-center justify-center bg-[#070a13] p-4 sm:p-6 lg:p-8 text-slate-100 select-none",

  // Outer frame wrapping the split panels
  wrapper: "w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 bg-[#0d121f] rounded-3xl border border-white/[0.05] shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden p-3 gap-4",

  // Left Panel - Neon purple radial glow steps banner
  leftPanel: "hidden lg:flex lg:col-span-5 relative flex-col justify-between p-10 rounded-2xl overflow-hidden bg-gradient-to-b from-purple-950/40 to-black border border-white/[0.03]",
  radialGlow: "absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(147,51,234,0.35)_0%,transparent_65%)] pointer-events-none animate-pulse duration-[4000ms]",

  // Right Panel - Forms
  rightPanel: "col-span-12 lg:col-span-7 flex flex-col justify-center p-6 sm:p-10 lg:p-12",

  // Form controls & dividers
  socialBtn: "flex items-center justify-center gap-2.5 w-full py-3 px-4 rounded-xl bg-[#141b2e] border border-white/[0.06] hover:bg-[#1b243d] hover:border-purple-500/30 font-semibold text-sm text-slate-200 transition-all active:scale-[0.98]",
  dividerLine: "h-[1px] w-full bg-gradient-to-r from-transparent via-slate-800 to-transparent",

  // High visibility inputs
  label: "text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1.5",
  inputWrapper: "relative flex items-center w-full group",
  inputIcon: "absolute left-4 text-slate-500 text-base group-focus-within:text-purple-400 transition-colors",
  inputField: "w-full pl-11 pr-5 py-3.5 rounded-xl bg-[#090d16] border border-slate-800 outline-none text-white font-medium placeholder:text-slate-600 focus:border-purple-500/70 focus:ring-4 focus:ring-purple-500/10 transition-all duration-200 shadow-inner",
  passwordToggle: "absolute right-4 text-slate-500 hover:text-purple-400 transition-colors text-base"
};