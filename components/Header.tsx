import Link from "next/link";
import { nav, site } from "@/lib/site";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="header">
      <div className="wrap">
        <Link href="/" className="brand" aria-label={`${site.name}, home`}>
          <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
            <rect width="32" height="32" rx="7" className="mark" />
            <path
              d="M9 23.5 16 8.5l7 15M12 18.5h8"
              fill="none"
              stroke="#fff"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>{site.name}</span>
        </Link>
        <nav aria-label="Main">
          {nav.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
