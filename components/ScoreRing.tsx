"use client";

interface ScoreRingProps {
  percentage: number;
  size?: number;
}

function colorFor(pct: number): { stroke: string; text: string; label: string } {
  if (pct >= 85) return { stroke: "var(--good)", text: "var(--good)", label: "Strong — this resume is in great shape" };
  if (pct >= 65) return { stroke: "var(--warn)", text: "var(--warn)", label: "Decent — a few fixes will meaningfully help" };
  return { stroke: "var(--bad)", text: "var(--bad)", label: "Needs work — follow the suggestions below" };
}

export default function ScoreRing({ percentage, size = 200 }: ScoreRingProps) {
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  const { stroke, text, label } = colorFor(percentage);

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--border)"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={stroke}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            className="animate-ring"
            style={
              {
                "--ring-circumference": circumference,
                "--ring-offset": offset,
              } as React.CSSProperties
            }
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="font-display font-bold text-5xl tabular-nums"
            style={{ color: text }}
          >
            {percentage}
          </span>
          <span className="text-xs text-[var(--muted)] tracking-wide mt-1">
            OUT OF 100
          </span>
        </div>
      </div>
      <p className="font-display font-semibold text-lg mt-5 text-center" style={{ color: text }}>
        {label}
      </p>
    </div>
  );
}
