"use client";

import { useState } from "react";
import { AlertCircle, ArrowRight, Loader2 } from "lucide-react";
import UploadZone from "@/components/UploadZone";
import ScoreRing from "@/components/ScoreRing";
import CategoryCard from "@/components/CategoryCard";
import RoleFitSection from "@/components/RoleFitSection";
import JobMatchSection from "@/components/JobMatchSection";
import { analyzeResume, ApiRequestError } from "@/lib/api";
import { AnalyzeResponse } from "@/lib/types";

const REQUIRED_SECTIONS = ["experience", "education", "skills", "projects"];

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalyzeResponse | null>(null);

  async function handleFileSelect(selected: File) {
    setFile(selected);
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      const data = await analyzeResume(selected);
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

  const missingSections = result
    ? REQUIRED_SECTIONS.filter((s) => !result.sections_detected.includes(s))
    : [];

  const totalGood = result
    ? result.ats_score.breakdown.reduce(
        (acc, c) => acc + c.checks.filter((chk) => chk.passed).length,
        0
      )
    : 0;
  const totalBad = result
    ? result.ats_score.breakdown.reduce(
        (acc, c) => acc + c.checks.filter((chk) => !chk.passed).length,
        0
      )
    : 0;

  return (
    <main className="min-h-screen">
      <div className="max-w-2xl mx-auto px-5 sm:px-6 pt-16 pb-24">
        <div className="text-center mb-10">
          <p className="text-xs font-display font-semibold tracking-[0.15em] text-[var(--good)] uppercase mb-3">
            ATS Resume Analyzer
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl leading-tight mb-3">
            Know exactly why your resume
            <br className="hidden sm:block" /> passes or fails ATS.
          </h1>
          <p className="text-[var(--muted)] text-[15px] max-w-md mx-auto">
            Upload it and get a transparent, plain-English breakdown — not a
            black-box score.
          </p>
        </div>

        <UploadZone
          onFileSelect={handleFileSelect}
          disabled={loading}
          selectedFileName={file?.name}
        />

        {loading && (
          <div className="mt-8 flex flex-col items-center gap-3 text-[var(--muted)] animate-fade-up">
            <Loader2 size={22} className="animate-spin" />
            <p className="text-sm">
              Analyzing your resume — this can take up to a minute if the
              server was asleep…
            </p>
          </div>
        )}

        {error && !loading && (
          <div className="mt-8 rounded-xl border border-[var(--bad)]/30 bg-[var(--bad-soft)] p-4 flex items-start gap-3 animate-fade-up">
            <AlertCircle size={18} className="text-[var(--bad)] shrink-0 mt-0.5" />
            <p className="text-sm text-[var(--bad)] leading-relaxed">{error}</p>
          </div>
        )}

        {result && !loading && (
          <div className="mt-14 flex flex-col gap-10 animate-fade-up">
            <div className="flex justify-center">
              <ScoreRing percentage={result.ats_score.percentage} />
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 text-center">
              <p className="text-sm text-[var(--muted)]">
                <span className="text-[var(--good)] font-semibold">
                  {totalGood} things working
                </span>{" "}
                in your favor and{" "}
                <span className="text-[var(--bad)] font-semibold">
                  {totalBad} things to fix
                </span>{" "}
                across {result.ats_score.breakdown.length} categories.
              </p>
            </div>

            <section>
              <h2 className="font-display font-semibold text-sm tracking-wide uppercase text-[var(--muted)] mb-4">
                Best fit roles for this resume
              </h2>
              <RoleFitSection roles={result.role_fit} />
            </section>

            <section>
              <h2 className="font-display font-semibold text-sm tracking-wide uppercase text-[var(--muted)] mb-4">
                Check match against a specific job
              </h2>
              {file && <JobMatchSection resumeFile={file} />}
            </section>

            <section>
              <h2 className="font-display font-semibold text-sm tracking-wide uppercase text-[var(--muted)] mb-4">
                Full breakdown
              </h2>
              <div className="flex flex-col gap-3">
                {result.ats_score.breakdown.map((cat, i) => (
                  <CategoryCard key={cat.category} category={cat} defaultOpen={i === 0} />
                ))}
              </div>
            </section>

            {result.ats_score.suggestions.length > 0 && (
              <section>
                <h2 className="font-display font-semibold text-sm tracking-wide uppercase text-[var(--muted)] mb-4">
                  Priority fixes
                </h2>
                <div className="flex flex-col gap-2">
                  {result.ats_score.suggestions.map((s, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 rounded-lg bg-[var(--bad-soft)] px-4 py-3 text-sm leading-relaxed"
                    >
                      <ArrowRight size={15} className="text-[var(--bad)] shrink-0 mt-0.5" />
                      <span>{s.replace(/^\[.*?\]\s*/, "")}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section>
              <h2 className="font-display font-semibold text-sm tracking-wide uppercase text-[var(--muted)] mb-4">
                Sections found vs. missing
              </h2>
              <div className="flex flex-wrap gap-2">
                {result.sections_detected.map((s) => (
                  <span
                    key={s}
                    className="text-xs px-3 py-1.5 rounded-full bg-[var(--good-soft)] text-[var(--good)] font-medium capitalize"
                  >
                    ✓ {s}
                  </span>
                ))}
                {missingSections.map((s) => (
                  <span
                    key={s}
                    className="text-xs px-3 py-1.5 rounded-full bg-[var(--bad-soft)] text-[var(--bad)] font-medium capitalize"
                  >
                    ✕ {s}
                  </span>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>

      <footer className="text-center pb-10 text-xs text-[var(--muted)]">
        Built by Mohsin Quaisar ·{" "}
        <a
          href="https://github.com/Mohsin2106/resume_analyzer"
          className="underline hover:text-[var(--ink)]"
          target="_blank"
          rel="noreferrer"
        >
          Source on GitHub
        </a>
      </footer>
    </main>
  );
}
