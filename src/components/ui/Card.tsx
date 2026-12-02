import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
  hover?: boolean;
};

export function Card({ children, className = "", hover = false }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-slate-200 bg-white p-6 shadow-sm ${
        hover
          ? "transition-shadow duration-200 hover:shadow-md"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
