import Link from "next/link";

export function ArrowButton({
  href,
  children,
  dark = false,
}: {
  href: string;
  children: string;
  dark?: boolean;
}) {
  return (
    <Link href={href} className={`btn t-learn ${dark ? "btn-dark" : "btn-light"}`}>
      {children}
      <span className="t-learn-chevron" aria-hidden>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path className="t-learn-arm t-learn-arm-top" d="M6 4L10 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path className="t-learn-arm t-learn-arm-bot" d="M10 8L6 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </span>
    </Link>
  );
}
