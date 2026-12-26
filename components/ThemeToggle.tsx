"use client";

function toggle() {
  const root = document.documentElement;
  const next = root.dataset.theme === "night" ? "day" : "night";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage can be blocked. The choice then lasts for this page only.
  }
}

export default function ThemeToggle() {
  return (
    <button type="button" className="toggle" onClick={toggle} aria-label="Switch between day and night">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path className="moon" d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z" />
        <g className="sun">
          <circle cx="12" cy="12" r="4.5" />
          <path
            d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </button>
  );
}
