import React from "react";

type BadgeVariant = "success" | "destructive" | "secondary" | "outline";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  children: React.ReactNode;
}

export function Badge({ children, variant = "outline", className = "", ...props }: BadgeProps) {
  const base = "inline-block text-base px-2 py-0.5 rounded font-medium";

  const variantClasses: Record<BadgeVariant, string> = {
    success: "bg-green-600 text-white",
    destructive: "bg-red-600 text-white",
    secondary: "bg-gray-600 text-white",
    outline: "border border-gray-500 text-gray-300",
  };

  return (
    <span className={`${base} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </span>
  );
}
