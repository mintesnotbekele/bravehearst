import { forwardRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg" | "xl";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  className?: string;
  children: React.ReactNode;
}

interface ButtonAsButton
  extends ButtonBaseProps,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> {
  href?: undefined;
}

interface ButtonAsLink
  extends ButtonBaseProps,
    Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> {
  href: string;
}

type ButtonProps = ButtonAsButton | ButtonAsLink;

const VARIANTS: Record<ButtonVariant, string> = {
  primary: cn(
    "bg-gradient-brand text-white shadow-md shadow-brand-500/25",
    "hover:shadow-lg hover:shadow-brand-500/35 hover:scale-[1.02]",
    "focus-visible:ring-brand-500"
  ),
  secondary: cn(
    "bg-health-600 text-white shadow-md shadow-health-500/25",
    "hover:bg-health-700 hover:shadow-lg hover:scale-[1.02]",
    "focus-visible:ring-health-500"
  ),
  outline: cn(
    "border-2 border-border bg-transparent text-text",
    "hover:border-brand-400 hover:text-brand-600 hover:bg-brand-50",
    "dark:hover:bg-brand-900/20",
    "focus-visible:ring-brand-500"
  ),
  ghost: cn(
    "bg-transparent text-text-muted",
    "hover:bg-neutral-100 hover:text-text dark:hover:bg-neutral-800",
    "focus-visible:ring-brand-500"
  ),
  danger: cn(
    "bg-error text-white shadow-md",
    "hover:bg-red-600 hover:shadow-lg hover:scale-[1.02]",
    "focus-visible:ring-error"
  ),
};

const SIZES: Record<ButtonSize, string> = {
  sm: "h-8 px-4 text-xs gap-1.5 rounded-full",
  md: "h-10 px-5 text-sm gap-2 rounded-full",
  lg: "h-12 px-7 text-base gap-2.5 rounded-full",
  xl: "h-14 px-9 text-lg gap-3 rounded-full font-bold",
};

const baseClass = cn(
  "inline-flex items-center justify-center font-semibold",
  "transition-all duration-200 ease-out",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
  "disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none",
  "no-underline cursor-pointer select-none"
);

export const Button = forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps
>(function Button(
  {
    variant = "primary",
    size = "md",
    loading = false,
    leftIcon,
    rightIcon,
    fullWidth = false,
    className,
    children,
    href,
    ...props
  },
  ref
) {
  const classes = cn(
    baseClass,
    VARIANTS[variant],
    SIZES[size],
    fullWidth && "w-full",
    className
  );

  const content = (
    <>
      {loading ? (
        <svg
          className="h-4 w-4 animate-spin"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden
        >
          <circle
            className="opacity-25"
            cx="12" cy="12" r="10"
            stroke="currentColor" strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      ) : leftIcon ? (
        <span aria-hidden>{leftIcon}</span>
      ) : null}
      {children}
      {!loading && rightIcon && <span aria-hidden>{rightIcon}</span>}
    </>
  );

  if (href !== undefined) {
    return (
      <Link
        href={href}
        className={classes}
        ref={ref as React.Ref<HTMLAnchorElement>}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      disabled={loading}
      ref={ref as React.Ref<HTMLButtonElement>}
      {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  );
});