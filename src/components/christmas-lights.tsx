const SWAGS = [
  { x: 32, color: "#d94b3d", delay: "0s" },
  { x: 96, color: "#f2c14e", delay: "0.4s" },
  { x: 160, color: "#1f8a4c", delay: "0.9s" },
  { x: 224, color: "#f4f7fb", delay: "1.3s" },
] as const;

function Bulb({ x, y, color, delay }: { x: number; y: number; color: string; delay: string }) {
  return (
    <g>
      <line x1={x} y1={y - 16} x2={x} y2={y - 6} stroke="#234033" strokeWidth="1.4" />
      <circle cx={x} cy={y} r="9" fill={color} opacity="0.28" />
      <circle className="xmas-bulb" style={{ animationDelay: delay }} cx={x} cy={y} r="5.5" fill={color} />
      <circle cx={x - 1.6} cy={y - 2} r="1.5" fill="#fff" opacity="0.75" />
    </g>
  );
}

function HorizontalStrand({ id, className }: { id: string; className: string }) {
  const wire = SWAGS.map((swag) => `M${swag.x - 32} 8 Q ${swag.x} 40 ${swag.x + 32} 8`).join(" ");
  return (
    <svg className={className} aria-hidden>
      <defs>
        <pattern id={id} width="256" height="64" patternUnits="userSpaceOnUse">
          <path d={wire} fill="none" stroke="#234033" strokeWidth="2" />
          {SWAGS.map((swag) => (
            <Bulb key={swag.x} x={swag.x} y={34} color={swag.color} delay={swag.delay} />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

function VerticalStrand({ id, className }: { id: string; className: string }) {
  return (
    <svg className={className} aria-hidden>
      <defs>
        <pattern id={id} width="40" height="160" patternUnits="userSpaceOnUse">
          <path d="M8 0 Q 30 40 8 80 M8 80 Q 30 120 8 160" fill="none" stroke="#234033" strokeWidth="2" />
          <Bulb x={28} y={40} color="#d94b3d" delay="0.2s" />
          <Bulb x={28} y={120} color="#1f8a4c" delay="1.1s" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** Christmas lights framing the homepage. Clicks pass through. */
export function ChristmasLights() {
  return (
    <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden" aria-hidden>
      <HorizontalStrand id="xmas-top" className="absolute inset-x-0 top-0 h-16 w-full" />
      <VerticalStrand id="xmas-left" className="absolute inset-y-0 left-0 h-full w-8 sm:w-10" />
      <VerticalStrand
        id="xmas-right"
        className="absolute inset-y-0 right-0 h-full w-8 origin-center -scale-x-100 sm:w-10"
      />
      <HorizontalStrand id="xmas-bottom" className="absolute inset-x-0 bottom-0 h-14 w-full" />
    </div>
  );
}
