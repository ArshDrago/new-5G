import React from "react";
import { cn } from "@/lib/utils"; // utility for combining classes

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?:
    | "primary"
    | "secondary"
    | "outline"
    | "ghost"
    | "destructive"
    | "success";
  size?: "sm" | "md" | "lg";
}

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "bg-primary text-white hover:bg-primary/90",
  secondary:
    "bg-gray-3 text-dark hover:bg-gray-4 dark:bg-dark-3 dark:text-white dark:hover:bg-dark-4",
  outline:
    "border border-stroke bg-transparent text-dark hover:bg-gray-2 hover:text-dark dark:border-dark-3 dark:text-white dark:hover:bg-dark-3",
  ghost:
    "bg-transparent hover:bg-gray-2 text-dark-5 dark:text-dark-6 dark:hover:bg-dark-3",
  destructive: "bg-red-500 text-white hover:bg-red-600",
  success: "bg-green-500 text-white hover:bg-green-600",
};

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-3 py-1 text-sm",
  md: "px-4 py-2 text-sm",
  lg: "px-5 py-3 text-base",
};

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={cn(
        "inline-flex items-center rounded font-medium transition duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
    >
      {children}
    </button>
  );
}
