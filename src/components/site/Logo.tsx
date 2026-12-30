/** The BawdicSoft mark, redrawn from the original artwork so it stays sharp at any size. */
export function LogoMark({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 217 314" className={className} fill="currentColor" aria-hidden="true">
      <path d="M109 1 216 63 172 89 63 27Z" />
      <path d="M216 63V123L181 144 129 114 172 89Z" opacity=".72" />
      <path d="M1 64 216 188V251L109 313 1 251V199L109 261 172 224 1 124Z" />
    </svg>
  );
}

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-[30px] w-auto" />
      <span className="text-[1.3125rem] font-semibold tracking-[-0.03em] [font-stretch:106%]">BawdicSoft</span>
    </span>
  );
}
