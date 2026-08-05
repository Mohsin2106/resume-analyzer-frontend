"use client";

import { useState } from "react";
import { Check, X, ChevronDown } from "lucide-react";
import { CategoryBreakdown } from "@/lib/types";
import { CATEGORY_QUESTIONS, CATEGORY_EXPLAINERS } from "@/lib/api";

interface CategoryCardProps {
  category: CategoryBreakdown;
  defaultOpen?: boolean;
}

export default function CategoryCard({ category, defaultOpen }: CategoryCardProps) {
  const [open, setOpen] = useState(!!defaultOpen);
  const pct = Math.round((category.score / category.max_score) * 100);
  const question = CATEGORY_QUESTIONS[category.category] || category.category;
  const explainer = CATEGORY_EXPLAINERS[category.category] || "";

  const barColor =
    pct >= 85 ? "var(--good)" : pct >= 50 ? "var(--warn)" : "var(--bad)";

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left p-5 flex flex-col gap-3"
      >
        <div className="flex items-center justify-between">
          <span className="font-display font-semibold text-[15px]">{question}</span>
          <div className="flex items-center gap-2 shrink-0">
            <span className="font-display text-sm text-[var(--muted)] tabular-nums">
              {category.score}/{category.max_score}
            </span>
            <ChevronDown
              size={16}
              className={`text-[var(--muted)] transition-transform ${open ? "rotate-180" : ""}`}
            />
          </div>
        </div>
        <div className="h-1.5 rounded-full bg-[var(--border)] overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{ width: `${pct}%`, background: barColor }}
          />
        </div>
      </button>

      {open && (
        <div className="px-5 pb-5 animate-fade-up">
          {explainer && (
            <p className="text-[13px] text-[var(--muted)] leading-relaxed mb-4 pb-4 border-b border-[var(--border)]">
              {explainer}
            </p>
          )}
          <div className="flex flex-col divide-y divide-[var(--border)]">
            {category.checks.map((check, i) => (
              <div key={i} className="py-3 flex items-start gap-3 first:pt-0 last:pb-0">
                <span
                  className="shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5"
                  style={{
                    background: check.passed ? "var(--good-soft)" : "var(--bad-soft)",
                    color: check.passed ? "var(--good)" : "var(--bad)",
                  }}
                >
                  {check.passed ? <Check size={12} strokeWidth={3} /> : <X size={12} strokeWidth={3} />}
                </span>
                <span className="text-sm flex-1 leading-snug">{check.check}</span>
                <span className="text-xs text-[var(--muted)] font-display shrink-0 tabular-nums">
                  {check.points >= 0 ? "+" : ""}
                  {check.points}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
