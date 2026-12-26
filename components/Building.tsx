/* The orange campus building from Achraf's portrait, redrawn so it can fill any width. */

export function Slots() {
  return (
    <svg className="slots" aria-hidden="true">
      <defs>
        <pattern id="slots" width="520" height="150" patternUnits="userSpaceOnUse">
          {[0, 260].map((x) => (
            <g key={x} transform={`translate(${x} 0)`}>
              <path className="wall-shade" d="M0 0h10v150H0z" />
              {[72, 116, 160].map((slot, i) => (
                <g key={slot}>
                  <path className="wall-deep" d={`M${slot} 22h24v106h-24z`} />
                  <path
                    className={x === 260 && i !== 1 ? "pane lit" : "pane"}
                    d={`M${slot + 7} 22h17v78h-17z`}
                  />
                </g>
              ))}
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="150" fill="url(#slots)" />
    </svg>
  );
}

export function Arcade({ id }: { id: string }) {
  return (
    <svg className="arcade" aria-hidden="true">
      <defs>
        <pattern id={id} width="520" height="170" patternUnits="userSpaceOnUse">
          {[0, 260].map((x) => (
            <g key={x} transform={`translate(${x} 0)`}>
              <path className="wall-deep" d="M54 14h206v156H54z" />
              <path className={x ? "glass lit" : "glass"} d="M76 30h184v140H76z" />
              <path className="mullion" d="M135 30h4v140h-4zM197 30h4v140h-4zM76 78h184v4H76z" />
              <path className="wall-shade" d="M42 0h12v170H42zM0 0h260v8H0z" />
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="170" fill={`url(#${id})`} />
    </svg>
  );
}

const PIECES = {
  pawn: (
    <>
      <circle cx="20" cy="50" r="10" />
      <path d="M11 60h18l-3 5c0 12 3 19 7 25H7c4-6 7-13 7-25z" />
    </>
  ),
  rook: (
    <path d="M7 28h7v6h4v-6h4v6h4v-6h7v16l-5 4c0 20 2 32 5 42H7c3-10 5-22 5-42l-5-4z" />
  ),
  king: (
    <path d="M18 0h4v5h5v4h-5v5h9l-5 22h5v6h-4c0 22 3 36 7 48H6c4-12 7-26 7-48H9v-6h5L9 14h9V9h-5V5h5z" />
  ),
};

/* The giant chess set that stands on the same square. */
export function Chess({
  pieces,
  side,
}: {
  pieces: (keyof typeof PIECES)[];
  side: "white" | "black";
}) {
  return (
    <svg
      className={`chess ${side}`}
      viewBox={`0 0 ${pieces.length * 46} 106`}
      aria-hidden="true"
    >
      {pieces.map((piece, i) => (
        <g key={i} transform={`translate(${i * 46 + 3} 0)`}>
          {PIECES[piece]}
          <rect x="2" y="90" width="36" height="13" rx="3" />
        </g>
      ))}
    </svg>
  );
}
