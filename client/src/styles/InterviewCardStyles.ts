export const styles = {
  // Main structural wrapper with an active transition scale - Responsive Padding
  cardContainer: `
    group relative h-full flex flex-col justify-between overflow-hidden 
    rounded-[24px] sm:rounded-[28px] p-5 sm:p-6 cursor-pointer select-none
    transition-all duration-500 ease-out active:scale-[0.98]
  `,
  // Premium animated gradient background layer
  animatedBg: `
    absolute inset-0 bg-[linear-gradient(135deg,rgba(15,23,42,0.95),rgba(3,7,18,0.98))] z-0
  `,
  // Shifting mesh gradient border that illuminates on hover
  gradientBorder: `
    absolute inset-0 rounded-[24px] sm:rounded-[28px] p-[1px] pointer-events-none z-10
    bg-gradient-to-br from-white/10 via-white/[0.03] to-white/[0.02]
    group-hover:bg-[linear-gradient(135deg,rgba(139,92,246,0.4),rgba(217,70,239,0.2),rgba(255,255,255,0.05))]
    transition-all duration-500
  `,
  // Floating soft radial light tracker that wakes up on hover
  cursorGlow: `
    absolute -top-20 -right-20 w-48 h-48 rounded-full pointer-events-none z-0
    bg-gradient-to-br from-violet-500/15 to-fuchsia-500/0 blur-2xl
    opacity-0 group-hover:opacity-100 group-hover:scale-125
    transition-all duration-700 ease-out
  `,
  // Enhanced glassmorphic container layout for the icon - Scaled for Mobile
  avatarBox: `
    w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl sm:rounded-2xl flex items-center justify-center text-lg sm:text-xl
    bg-gradient-to-br from-violet-500 to-fuchsia-500
    shadow-[0_8px_20px_rgba(139,92,246,0.3)]
    group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300
  `,
  // Clean custom pill tags for technology stacks - Compact on Mobile
  techTag: `
    px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-medium text-slate-300 backdrop-blur-md
    bg-white/[0.03] border border-white/[0.06]
    hover:bg-violet-500/10 hover:border-violet-500/30 hover:text-white
    transition-all duration-300
  `,
  // Overflow indicator badge counter
  tagCounter: `
    px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-bold font-mono
    bg-violet-500/10 border border-violet-500/20 text-violet-300
  `,
  deleteBtn: `
    w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl flex items-center justify-center text-xs sm:text-sm
    bg-white/[0.02] border border-white/[0.06] backdrop-blur-md text-slate-400
    hover:bg-rose-500/10 hover:border-rose-500/30 hover:text-rose-400
    transition-all duration-200 active:scale-90
  `,
};

export const difficultyBadges = {
  Easy: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.05)]",
  Medium: "bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.05)]",
  Hard: "bg-rose-500/10 text-rose-400 border border-rose-500/20 shadow-[0_0_15px_rgba(244,63,94,0.05)]",
};
