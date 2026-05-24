import type { ReactNode } from "react";
import { theme } from "../../styles/theme";

interface ButtonProps {
  label: ReactNode;

  type?: "button" | "submit";

  onClick?: () => void;

  className?: string;

  disabled?: boolean;

  loading?: boolean;

  variant?: "primary" | "secondary" | "danger";
}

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

      case "secondary":
        return theme.colors.surfaceLight;

      case "danger":
        return theme.colors.danger;

      default:
        return theme.gradients.primary;
    }
  };

  return (
    <button
      type={type}

      onClick={onClick}

      disabled={disabled || loading}

      className={`
        relative overflow-hidden

        w-full

        px-6 py-3

        rounded-2xl

        font-semibold

        text-sm md:text-base

        backdrop-blur-xl

        border border-white/10

        active:scale-[0.98]

        hover:-translate-y-0.5

        disabled:cursor-not-allowed

        ${className}
      `}

      style={{
        background:
          getBackground(),

        color:
          theme.colors.text,

        transition:
          theme.transition.smooth,

        boxShadow:
          variant === "primary"
            ? theme.shadow.glow
            : theme.shadow.soft,

        opacity:
          disabled ? 0.6 : 1,
      }}
    >

      {/* Glow Overlay */}

      <div
        className="
          absolute inset-0

          opacity-0 hover:opacity-100

          transition

          bg-white/10
        "
      />

      <span className="relative z-10">
        {loading
          ? "Loading..."
          : label}
      </span>
    </button>
  );
};

export default Button;