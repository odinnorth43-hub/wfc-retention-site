import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = "", hover = true }: CardProps) {
  return (
    <div
      className={[
        "bg-white rounded-2xl p-6 shadow-sm border border-slate-200",
        hover ? "hover:shadow-md transition-shadow duration-200" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  );
}
