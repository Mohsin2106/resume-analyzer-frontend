import { AnalyzeResponse, JobMatchResponse } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export class ApiRequestError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ApiRequestError";
  }
}

export async function analyzeResume(file: File): Promise<AnalyzeResponse> {
  const formData = new FormData();
  formData.append("file", file);

  let res: Response;
  try {
    res = await fetch(`${API_URL}/api/analyze`, {
      method: "POST",
      body: formData,
    });
  } catch {
    throw new ApiRequestError(
      "Couldn't reach the analysis server. It may be waking up from sleep — wait 30 seconds and try again."
    );
  }

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new ApiRequestError(
      data?.detail || `Something went wrong (status ${res.status}).`
    );
  }

  return data as AnalyzeResponse;
}

export async function matchJob(
  file: File,
  jobUrl: string | null,
  jobText: string | null
): Promise<JobMatchResponse> {
  const formData = new FormData();
  formData.append("file", file);
  if (jobUrl) formData.append("job_url", jobUrl);
  if (jobText) formData.append("job_text", jobText);

  let res: Response;
  try {
    res = await fetch(`${API_URL}/api/match-job`, {
      method: "POST",
      body: formData,
    });
  } catch {
    throw new ApiRequestError(
      "Couldn't reach the analysis server. It may be waking up from sleep — wait 30 seconds and try again."
    );
  }

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    throw new ApiRequestError(
      data?.detail || `Something went wrong (status ${res.status}).`
    );
  }

  return data as JobMatchResponse;
}

// Category name -> human question mapping, kept alongside the API layer
// so both the UI and any future export/report feature can share it.
export const CATEGORY_QUESTIONS: Record<string, string> = {
  "Contact Info": "Can recruiters reach you?",
  "Section Structure": "Are all key sections present?",
  "Action Verbs & Impact Language": "Do your bullets sound like achievements?",
  "Quantified Achievements": "Do you back claims up with numbers?",
  "Length & Formatting": "Is it the right length and easy to scan?",
  "Keyword Relevance": "Does it contain the tech keywords ATS systems look for?",
};

export const CATEGORY_EXPLAINERS: Record<string, string> = {
  "Contact Info":
    "ATS software and recruiters both scan the top of your resume for these. Missing any of them means a lost way to reach you.",
  "Section Structure":
    "ATS parsers look for these exact section headers to correctly categorize your experience, education, and skills.",
  "Action Verbs & Impact Language":
    'Bullets that start with strong verbs (built, led, improved) read as accomplishments. Passive phrases like "responsible for" read as duties, not achievements.',
  "Quantified Achievements":
    'Numbers make claims concrete. "Improved performance" is a claim; "improved performance by 30%" is evidence.',
  "Length & Formatting":
    "Too short looks incomplete; too long won't get fully read. Bullet points are what both ATS parsers and recruiters scan fastest.",
  "Keyword Relevance":
    "ATS systems rank resumes by keyword overlap with the job description. Missing common technical terms can mean an automatic filter-out.",
};
