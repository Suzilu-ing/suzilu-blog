import Link from "next/link";

interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 22, className }: BrandMarkProps) {
  return (
    <Link
      href="/"
      aria-label="suzilu home"
      className={className ? `dbx-brand ${className}` : "dbx-brand"}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 256 256"
        width={size}
        height={size}
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M 92 32 H 216 V 72 H 96 A 20 20 0 0 0 76 92 V 96 A 20 20 0 0 0 96 116 H 126 L 86 156 A 60 60 0 0 1 32 96 V 92 A 60 60 0 0 1 92 32 Z"
        />
        <path
          fill="var(--dbx-accent-ink)"
          d="M 164 224 H 40 V 184 H 160 A 20 20 0 0 0 180 164 V 160 A 20 20 0 0 0 160 140 H 130 L 170 100 A 60 60 0 0 1 224 160 V 164 A 60 60 0 0 1 164 224 Z"
        />
      </svg>
    </Link>
  );
}
