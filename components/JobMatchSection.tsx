"use client";

import { useState } from "react";
import { Link2, FileText, Loader2, AlertCircle, ArrowRight } from "lucide-react";
import { matchJob, ApiRequestError } from "@/lib/api";
import { JobMatchResponse } from "@/lib/types";

interface JobMatchSectionProps {
  resumeFile: File;
}

export default function JobMatchSection({ resumeFile }: JobMatchSectionProps) {
  const [mode, setMode] = useState<"url" | "text">("url");
  const [jobUrl, setJobUrl] = useState("");
  const [jobText, setJobText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<JobMatchResponse | null>(null);

  async function handleCheck() {
    const trimmedUrl = jobUrl.trim();
    const trimmedText = jobText.trim();
    if (mode === "url" && !trimmedUrl) return;
    if (mode === "text" && !trimmedText) return;

    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await matchJob(
        resumeFile,
        mode === "url" ? trimmedUrl : null,
        mode === "text" ? trimmedText : null
      );
      setResult(data);
    } catch (err) {
      setError(
        err instanceof ApiRequestError
          ? err.message
          : "Something unexpected went wrong. Try again."
      );
    } finally {
      setLoading(false);
    }
  }

  const matchColor =
    result && result.match_percentage >= 65
      ? "var(--good)"
      : result && result.match_percentage >= 35
      ? "var(--warn)"
      : "var(--bad)";

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setMode("url")}
          className={`flex-1 flex items-center justify-center gap-2 text-sm font-medium py-2.5 rounded-lg border transition ${
            mode === "url"
              ? "border-[var(--good)] bg-[var(--good-soft)] text-[var(--good)]"
              : "border-[var(--border)] text-[var(--muted)]"
          }`}
        >
          <Link2 size={14} /> Paste job link
        </button>
        <button
          onClick={() => setMode("text")}
          className={`flex-1 flex items-center justify-center gap-2 text-sm font-medium py-2.5 rounded-lg border transition ${
            mode === "text"
              ? "border-[var(--good)] bg-[var(--good-soft)] text-[var(--good)]"
              : "border-[var(--border)] text-[var(--muted)]"
          }`}
        >
          <FileText size={14} /> Paste job text
        </button>
      </div>

      {mode === "url" ? (
        <input
          type="url"
          value={jobUrl}
          onChange={(e) => setJobUrl(e.target.value)}
          placeholder="https://company.com/careers/job-posting"
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm outline-none focus:border-[var(--good)] transition"
        />
      ) : (
        <textarea
          value={jobText}
          onChange={(e) => setJobText(e.target.value)}
          placeholder="Paste the full job description here…"
          rows={5}
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm outline-none focus:border-[var(--good)] transition resize-none"
        />
      )}

      {mode === "url" && (
        <p className="text-xs text-[var(--muted)] mt-2">
          If the link doesn&apos;t work (some sites block automated access), switch to
          &quot;Paste job text&quot; instead.
        </p>
      )}

      <button
        onClick={handleCheck}
        disabled={loading}
        className="mt-4 w-full font-display font-semibold text-sm bg-[var(--ink)] text-[var(--bg)] rounded-lg py-3 hover:opacity-90 active:scale-[0.99] transition disabled:opacity-40"
      >
        {loading ? "Checking…" : "Check match against this job"}
      </button>

      {loading && (
        <div className="mt-4 flex items-center justify-center gap-2 text-[var(--muted)] text-sm">
          <Loader2 size={16} className="animate-spin" /> Comparing your resume to this job…
        </div>
      )}

      {error && !loading && (
        <div className="mt-4 rounded-lg border border-[var(--bad)]/30 bg-[var(--bad-soft)] p-3 flex items-start gap-2">
          <AlertCircle size={16} className="text-[var(--bad)] shrink-0 mt-0.5" />
          <p className="text-xs text-[var(--bad)] leading-relaxed">{error}</p>
        </div>
      )}

      {result && !loading && (
        <div className="mt-6 flex flex-col gap-5 animate-fade-up">
          <div className="text-center">
            <span
              className="font-display font-bold text-4xl tabular-nums"
              style={{ color: matchColor }}
            >
              {result.match_percentage}%
            </span>
            <p className="text-xs text-[var(--muted)] mt-1">skill match with this job</p>
          </div>

          {result.jd_top_requirements.length > 0 && (
            <div>
              <p className="text-xs font-display font-semibold uppercase tracking-wide text-[var(--muted)] mb-2">
                This job emphasizes
              </p>
              <div className="flex flex-wrap gap-1.5">
                {result.jd_top_requirements.map((k) => (
                  <span
                    key={k}
                    className={`text-xs px-2.5 py-1 rounded-full capitalize ${
                      result.matched_skills.includes(k)
                        ? "bg-[var(--good-soft)] text-[var(--good)]"
                        : "bg-[var(--bad-soft)] text-[var(--bad)]"
                    }`}
                  >
                    {result.matched_skills.includes(k) ? "✓" : "✕"} {k}
                  </span>
                ))}
              </div>
            </div>
          )}

          {result.suggestions.length > 0 && (
            <div className="flex flex-col gap-2">
              {result.suggestions.map((s, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2 rounded-lg bg-[var(--bg-elevated)] px-3 py-2.5 text-xs leading-relaxed"
                >
                  <ArrowRight size={13} className="text-[var(--muted)] shrink-0 mt-0.5" />
                  <span>{s}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
