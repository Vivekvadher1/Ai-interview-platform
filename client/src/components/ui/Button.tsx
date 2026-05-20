// import { theme } from "../../styles/theme";

// interface ButtonProps {
//   children: React.ReactNode;

//   variant?: "primary" | "secondary" | "danger";

//   size?: "sm" | "md" | "lg";

//   disabled?: boolean;

//   loading?: boolean;

//   onClick?: () => void;
// }

// const Button = ({
//   children,
//   variant = "primary",
//   size = "md",
//   disabled = false,
//   loading = false,
//   onClick,
// }: ButtonProps) => {
//   const getBackground = () => {
//     switch (variant) {
//       case "secondary":
//         return theme.colors.surfaceLight;

//       case "danger":
//         return theme.colors.danger;

//       default:
//         return theme.colors.primary;
//     }
//   };

//   const getPadding = () => {
//     switch (size) {
//       case "sm":
//         return "10px 16px";

//       case "lg":
//         return "16px 28px";

//       default:
//         return "12px 20px";
//     }
//   };

//   return (
//     <button
//       onClick={onClick}
//       disabled={disabled || loading}
//       style={{
//         background: getBackground(),
//         padding: getPadding(),
//         borderRadius: theme.radius.md,
//         color: theme.colors.text,
//         border: "none",
//         cursor: disabled ? "not-allowed" : "pointer",
//         opacity: disabled ? 0.6 : 1,
//         transition: theme.transition.smooth,
//         fontWeight: 600,
//       }}
//     >
//       {loading ? "Loading..." : children}
//     </button>
//   );
// };

// export default Button;
import { theme } from "../../styles/theme";

interface ButtonProps {
  label: string;

  type?: "button" | "submit";

  onClick?: () => void;

  className?: string;

  disabled?: boolean;
}

const Button = ({
  label,
  type = "button",
  onClick,
  className = "",
  disabled = false,
}: ButtonProps) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`px-5 py-3 font-medium w-full ${className}`}
      style={{
        background: theme.colors.primary,

        borderRadius:
          theme.radius.md,

        color: theme.colors.text,

        border: "none",

        cursor: "pointer",

        transition:
          theme.transition.smooth,

        opacity: disabled
          ? 0.6
          : 1,
      }}
    >
      {label}
    </button>
  );
};

export default Button;