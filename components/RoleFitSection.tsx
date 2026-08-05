import { RoleFit } from "@/lib/types";

interface RoleFitSectionProps {
  roles: RoleFit[];
}

function colorFor(pct: number): string {
  if (pct >= 55) return "var(--good)";
  if (pct >= 30) return "var(--warn)";
  return "var(--muted)";
}

export default function RoleFitSection({ roles }: RoleFitSectionProps) {
  if (!roles || roles.length === 0) {
    return (
      <p className="text-sm text-[var(--muted)]">
        Not enough role-specific keywords detected to make a confident recommendation.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {roles.map((r, i) => (
        <div
          key={r.role}
          className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              {i === 0 && (
                <span className="text-[10px] font-display font-semibold px-2 py-0.5 rounded-full bg-[var(--good-soft)] text-[var(--good)] uppercase tracking-wide">
                  Best fit
                </span>
              )}
              <span className="font-display font-semibold text-[15px]">{r.role}</span>
            </div>
            <span
              className="font-display font-bold text-lg tabular-nums"
              style={{ color: colorFor(r.fit_percentage) }}
            >
              {r.fit_percentage}%
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-[var(--border)] overflow-hidden mb-3">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{ width: `${r.fit_percentage}%`, background: colorFor(r.fit_percentage) }}
            />
          </div>
          <p className="text-xs text-[var(--muted)] leading-relaxed">
            Based on:{" "}
            <span className="text-[var(--ink)]">{r.matched_keywords.join(", ")}</span>
          </p>
        </div>
      ))}
    </div>
  );
}
