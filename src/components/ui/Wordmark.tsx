import Link from "next/link";

type WordmarkProps = {
  href?: string;
  size?: "sm" | "md" | "lg";
  animated?: boolean;
  className?: string;
};

const sizeClasses = {
  sm: { dev: "px-1.5 py-0.5 text-xs", connect: "text-base" },
  md: { dev: "px-2 py-0.5 text-sm", connect: "text-lg" },
  lg: { dev: "px-2.5 py-1 text-base", connect: "text-2xl" },
};

export function Wordmark({
  href = "/",
  size = "md",
  animated = false,
  className = "",
}: WordmarkProps) {
  const classes = sizeClasses[size];
  const content = (
    <span
      className={`inline-flex items-center gap-1.5 ${animated ? "animate-logo-entrance" : ""} ${className}`}
    >
      <span
        className={`rounded-md bg-navy-900 font-bold tracking-tight text-cream ${classes.dev}`}
      >
        DEV
      </span>
      <span className={`font-bold tracking-tight text-navy-900 ${classes.connect}`}>
        CONNECT
      </span>
    </span>
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-label="Dev Connect home"
        className="inline-flex items-center"
      >
        {content}
      </Link>
    );
  }

  return content;
}
