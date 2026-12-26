import Link from "next/link";
import { nav, site } from "@/lib/site";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="header">
      <div className="wrap">
        <Link href="/" className="brand" aria-label={`${site.name}, home`}>
          <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
            <rect width="32" height="32" rx="4" className="wall" />
            <path d="M7 8h4v16H7zM14 8h4v16h-4zM21 8h4v16h-4z" className="pane" />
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
