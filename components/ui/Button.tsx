import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";

type ButtonVariant = "primary" | "secondary" | "lime" | "ghost" | "link";

interface BaseButtonProps {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseButtonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseButtonProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 text-xs font-mono tracking-widest uppercase transition-all duration-200 select-none disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

  const variantStyles: Record<ButtonVariant, string> = {
    primary:
      "bg-ink text-canvas hover:bg-ink/90 active:scale-[0.98] px-5 py-3 border border-ink shadow-sm",
    secondary:
      "bg-surface text-ink hover:bg-surface-hover active:scale-[0.98] px-5 py-3 border border-hairline hover:border-hairline-strong",
    lime:
      "bg-lime text-lime-ink hover:brightness-105 active:scale-[0.98] px-5 py-3 font-medium border border-ink/20 shadow-sm",
    ghost:
      "bg-transparent text-ink hover:bg-surface active:scale-[0.98] px-4 py-2 border border-transparent",
    link:
      "bg-transparent text-ink underline underline-offset-4 decoration-hairline-strong hover:decoration-ink p-0",
  };

  if ("href" in props && props.href) {
    const { href, external, ...linkProps } = props as ButtonAsLink;
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(baseStyles, variantStyles[variant], className)}
          {...linkProps}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        href={href}
        className={cn(baseStyles, variantStyles[variant], className)}
        {...linkProps}
      >
        {children}
      </Link>
    );
  }

  const buttonProps = props as ButtonAsButton;
  return (
    <button
      className={cn(baseStyles, variantStyles[variant], className)}
      {...buttonProps}
    >
      {children}
    </button>
  );
}

