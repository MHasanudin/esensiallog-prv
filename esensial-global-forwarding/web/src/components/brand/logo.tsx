import Link from "next/link";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-3" aria-label="Esensial Global Forwarding">
      <svg className="h-8 w-8 shrink-0" viewBox="0 0 96 96" aria-hidden="true">
        <rect width="26" height="96" fill="#F5A524" />
        <polygon points="0,0 74,0 96,22 0,22" fill="#F5A524" />
        <polygon points="0,37 62,37 78,59 0,59" fill="#F5A524" />
        <polygon points="0,74 74,74 96,96 0,96" fill="#F5A524" />
      </svg>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-[17px] font-extrabold tracking-[-0.025em] text-white">ESENSIAL</span>
          <span className="mt-1.5 text-[8px] font-semibold tracking-[0.24em] text-[#9aadc2]">
            GLOBAL FORWARDING
          </span>
        </span>
      )}
    </Link>
  );
}
