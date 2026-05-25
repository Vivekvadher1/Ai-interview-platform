import type { ReactNode } from "react";
import { theme } from "../../styles/themeToken";

interface ButtonProps {
  label: ReactNode;
  type?: "button" | "submit";
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  loading?: boolean;
  variant?: "primary" | "secondary" | "danger";
}

const styles = {
  baseButton: "relative overflow-hidden w-full px-5 py-3 rounded-xl font-bold text-sm sm:text-base tracking-wide flex items-center justify-center transition-all duration-300 disabled:cursor-not-allowed select-none active:scale-[0.98] border border-white/[0.08] backdrop-blur-md hover:-translate-y-0.5",
  glowOverlay: "absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 bg-white/[0.06] pointer-events-none",
};

const Button = ({
  label,
  type = "button",
  onClick,
  className = "",
  disabled = false,
  loading = false,
  variant = "primary",
}: ButtonProps) => {

  const getBackground = () => {
    switch (variant) {
      case "secondary": return theme.colors.surfaceLight;
      case "danger": return theme.colors.danger;
      default: return theme.gradients.primary;
    }
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${styles.baseButton} ${className}`}
      style={{
        background: getBackground(),
        color: theme.colors.text,
        boxShadow: variant === "primary" ? theme.shadow.glow : theme.shadow.soft,
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <div className={styles.glowOverlay} />
      <span className="relative z-10 tracking-tight">
        {loading ? "Processing vector..." : label}
      </span>
    </button>
  );
};

export default Button;

