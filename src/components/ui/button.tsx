import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export function Button({ children, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className="inline-flex items-center px-4 py-2 text-sm font-medium bg-primary text-white rounded hover:bg-primary/90 transition"
    >
      {children}
    </button>
  );
}
