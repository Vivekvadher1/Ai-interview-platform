export const theme = {
  colors: {
    // Base
    background: "#020617",
    surface: "#0f172a",
    surfaceLight: "#1e293b",

    // Brand
    primary: "#7c3aed",
    primaryHover: "#8b5cf6",

    // Text
    text: "#ffffff",
    textMuted: "#94a3b8",

    // Borders
    border: "#1e293b",

    // Status
    success: "#22c55e",
    danger: "#ef4444",
    warning: "#f59e0b",
  },

  typography: {
    fontFamily:
      "'Inter', sans-serif",

    size: {
      xs: "12px",
      sm: "14px",
      md: "16px",
      lg: "18px",
      xl: "24px",
      "2xl": "32px",
      "3xl": "40px",
    },

    weight: {
      regular: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },

    lineHeight: {
      normal: 1.5,
      relaxed: 1.7,
    },
  },

  radius: {
    sm: "8px",
    md: "14px",
    lg: "20px",
    xl: "28px",
    full: "999px",
  },

  spacing: {
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px",
    "2xl": "48px",
  },

  shadow: {
    soft:
      "0 4px 12px rgba(0,0,0,0.15)",

    card:
      "0 8px 30px rgba(0,0,0,0.25)",

    glow:
      "0 0 25px rgba(124,58,237,0.35)",

    intenseGlow:
      "0 0 40px rgba(124,58,237,0.55)",
  },

  glass: {
    background:
      "rgba(15,23,42,0.65)",

    blur: "blur(18px)",

    border:
      "1px solid rgba(255,255,255,0.08)",
  },

  gradients: {
    primary:
      "linear-gradient(135deg, #7c3aed 0%, #8b5cf6 100%)",

    dark:
      "linear-gradient(135deg, #020617 0%, #0f172a 100%)",

    card:
      "linear-gradient(145deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))",
  },

  transition: {
    fast:
      "all 0.2s ease",

    smooth:
      "all 0.3s ease",

    slow:
      "all 0.5s ease",
  },

  zIndex: {
    navbar: 100,
    sidebar: 90,
    modal: 1000,
    overlay: 999,
    dropdown: 200,
    tooltip: 300,
  },

  breakpoints: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
    "2xl": "1536px",
  },

  animations: {
    hoverScale:
      "scale(1.02)",

    pressScale:
      "scale(0.98)",

    floating:
      "translateY(-4px)",

    glowPulse:
      "0 0 25px rgba(124,58,237,0.45)",
  },
};

// --------------------------------
// interface DashboardStatProps {
//   title: string;

//   value: string;

//   icon: string;
// }

// const DashboardStat = ({
//   title,
//   value,
//   icon,
// }: DashboardStatProps) => {
//   return (
//     <div
//       className="
//         relative overflow-hidden

//         bg-slate-900/70
//         backdrop-blur-xl

//         border border-white/10

//         rounded-3xl

//         p-6

//         hover:border-violet-500/30

//         transition-all duration-300
//       "
//     >
//       {/* GLOW */}

//       <div className="absolute top-0 right-0 w-24 h-24 bg-violet-500/10 blur-3xl rounded-full" />

//       <div className="flex items-start justify-between relative z-10">

//         <div>
//           <p className="text-slate-400 text-sm">
//             {title}
//           </p>

//           <h2 className="text-4xl font-black mt-3">
//             {value}
//           </h2>
//         </div>

//         <div
//           className="
//             w-14 h-14

//             rounded-2xl

//             bg-gradient-to-br
//             from-violet-600
//             to-fuchsia-500

//             flex items-center justify-center

//             text-2xl

//             shadow-lg shadow-violet-500/20
//           "
//         >
//           {icon}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DashboardStat;