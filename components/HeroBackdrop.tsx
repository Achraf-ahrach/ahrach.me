/* Data moving from left to right: the lines gather behind the portrait, then fan out again. */
const LINES = [
  "M-40 90C360 90 520 330 1010 400S1500 190 1960 120",
  "M-40 210C340 210 560 360 1010 410S1520 300 1960 260",
  "M-40 330C360 330 600 400 1010 420S1520 400 1960 390",
  "M-40 470C360 470 600 440 1010 430S1520 470 1960 500",
  "M-40 600C360 600 560 480 1010 440S1520 560 1960 620",
  "M-40 720C340 720 540 520 1010 450S1500 680 1960 760",
];

export default function HeroBackdrop() {
  return (
    <svg
      className="backdrop"
      viewBox="0 0 1920 800"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {LINES.map((d, i) => (
        <g key={d}>
          <path d={d} className="track" />
          <path
            d={d}
            className="pulse"
            pathLength={100}
            style={{ animationDelay: `${-i * 2.3}s`, animationDuration: `${8 + (i % 3) * 2}s` }}
          />
        </g>
      ))}
    </svg>
  );
}
