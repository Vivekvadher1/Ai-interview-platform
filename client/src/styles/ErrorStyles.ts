// Forbidden Styles
export const forbiddenStyles = {
  pageWrapper:
    "min-h-screen bg-[#040815] flex flex-col items-center justify-center text-slate-400 gap-4 p-4 relative overflow-hidden",
  ambientGlow:
    "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-rose-600/5 blur-[140px] pointer-events-none",

  errorCode:
    "text-7xl sm:text-9xl font-black bg-gradient-to-r from-white to-slate-500 bg-clip-text text-transparent tracking-tighter",

  textContainer: "text-center space-y-1 z-10",
  errorTitle: "text-xl font-bold text-rose-400",
  errorDescription: "text-xs text-slate-500 max-w-sm",

  returnButton:
    "mt-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 rounded-lg text-xs font-bold transition shadow-md z-10",
};

// NotFound Page Styles
export const NotFoundStyle = {
  // Structural layout components
  pageWrapper:
    "w-full h-full min-h-[75vh] flex flex-col items-center justify-center text-slate-400 gap-4 p-6 relative overflow-hidden rounded-2xl bg-[#070c21]/30 border border-white/[0.02]",
  contentContainer: "text-center flex flex-col items-center max-w-sm z-10",

  // Background technical graphics definitions
  cyberGrid:
    "absolute inset-0 opacity-[0.03] pointer-events-none select-none mix-blend-overlay",
  bgGlowTop:
    "absolute top-1/4 left-1/3 w-[350px] h-[350px] rounded-full bg-violet-600 blur-[120px] pointer-events-none",
  bgGlowBottom:
    "absolute bottom-1/4 right-1/3 w-[300px] h-[300px] rounded-full bg-fuchsia-500 blur-[120px] pointer-events-none",

  // Floating particle canvas definitions
  particleContainer: "absolute inset-0 pointer-events-none overflow-hidden",
  particleDot: "absolute w-1 h-1 bg-violet-400/50 rounded-full",

  // Typography and text treatments
  errorCode:
    "text-7xl sm:text-8xl font-black bg-gradient-to-b from-white via-slate-200 to-slate-500 bg-clip-text text-transparent tracking-tighter leading-none filter drop-shadow-sm select-none",
  errorTitle: "text-lg font-bold text-slate-200 tracking-tight",
  errorDescription: "text-xs text-slate-500 font-light leading-relaxed",

  // Interactive button actions
  returnButton:
    "px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white text-xs font-bold transition-all duration-300 shadow-lg shadow-violet-900/20 hover:shadow-violet-500/20 flex items-center gap-2 group",
};

export const Animations = {
  glowTop: {
    scale: [1, 1.15, 1],
    opacity: [0.05, 0.08, 0.05],
    x: [-20, 20, -20],
    y: [-10, 10, -10],
  },
  glowTransitionTop: {
    duration: 12,
    repeat: Infinity,
    ease: "easeInOut", // Now inferred explicitly as the literal "easeInOut"
  } as const, // <-- Add 'as const' here
  glowBottom: {
    scale: [1.1, 0.9, 1.1],
    opacity: [0.03, 0.06, 0.03],
    x: [20, -20, 20],
    y: [10, -10, 10],
  },
  glowTransitionBottom: {
    duration: 15,
    repeat: Infinity,
    ease: "easeInOut",
  } as const, // <-- Add 'as const' here
  contentInitial: {
    opacity: 0,
    y: 20,
  },
  contentAnimate: {
    opacity: 1,
    y: 0,
  },
  contentTransition: {
    duration: 0.6,
    ease: "easeOut",
  } as const, // <-- Add 'as const' here
  textShadowPulse: {
    textShadow: [
      "0 0 20px rgba(139,92,246,0)",
      "0 0 20px rgba(139,92,246,0.15)",
      "0 0 20px rgba(139,92,246,0)",
    ],
  },
  textShadowTransition: {
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut",
  } as const, // <-- Add 'as const' here
};
