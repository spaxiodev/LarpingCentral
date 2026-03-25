"use client";

import Link from "next/link";
import * as React from "react";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "ghost" | "metal";
type ButtonSize = "sm" | "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 whitespace-nowrap select-none outline-none transition-[transform,box-shadow,background,color,border-color] duration-200 will-change-transform disabled:pointer-events-none disabled:opacity-50";

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-4 text-sm",
  lg: "h-12 px-5 text-[15px]",
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "text-black bg-[color:var(--lx-gold)] hover:bg-[color:var(--lx-gold-2)] shadow-[0_10px_40px_rgba(215,195,154,0.18)] hover:shadow-[0_14px_52px_rgba(215,195,154,0.24)]",
  metal:
    "text-[color:var(--lx-text)] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.12)] hover:bg-[rgba(255,255,255,0.09)] shadow-[0_10px_34px_rgba(0,0,0,0.35)]",
  ghost:
    "text-[color:var(--lx-text)] bg-transparent hover:bg-[rgba(255,255,255,0.06)] border border-transparent hover:border-[rgba(255,255,255,0.10)]",
};

function InnerGlow() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 rounded-[14px] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
      style={{
        background:
          "radial-gradient(650px 120px at 50% -20%, rgba(255,255,255,0.34), transparent 60%)",
      }}
    />
  );
}

type CommonProps = {
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
};

type ButtonAsButtonProps = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLinkProps = CommonProps &
  Omit<React.ComponentProps<typeof Link>, "href" | "className" | "children"> & {
    href: string;
  };

function isLinkProps(
  p: ButtonAsButtonProps | ButtonAsLinkProps,
): p is ButtonAsLinkProps {
  return typeof (p as { href?: unknown }).href === "string";
}

export function Button(props: ButtonAsButtonProps | ButtonAsLinkProps) {
  const { className, variant = "metal", size = "md", children } = props;

  return (
    <>
      {isLinkProps(props) ? (
        <Link
          href={props.href}
          {...(() => {
            const { href, variant, size, className, children, ...rest } = props;
            void href;
            void variant;
            void size;
            void className;
            void children;
            return rest;
          })()}
          className={cn(
            base,
            "rounded-[14px] active:translate-y-[1px] hover:-translate-y-[0.5px]",
            sizes[size],
            variants[variant],
            className,
          )}
        >
          <InnerGlow />
          <span className="relative z-[1]">{children}</span>
        </Link>
      ) : (
        <button
          {...(() => {
            const { variant, size, className, children, ...rest } = props;
            void variant;
            void size;
            void className;
            void children;
            return rest;
          })()}
          className={cn(
            base,
            "rounded-[14px] active:translate-y-[1px] hover:-translate-y-[0.5px]",
            sizes[size],
            variants[variant],
            className,
          )}
        >
          <InnerGlow />
          <span className="relative z-[1]">{children}</span>
        </button>
      )}
    </>
  );
}

