export interface CheckItem {
  check: string;
  passed: boolean;
  points: number;
}

export interface CategoryBreakdown {
  category: string;
  score: number;
  max_score: number;
  checks: CheckItem[];
}

export interface AtsScore {
  total_score: number;
  max_score: number;
  percentage: number;
  breakdown: CategoryBreakdown[];
  suggestions: string[];
}

export interface ContactInfo {
  email: boolean;
  phone: boolean;
  linkedin: boolean;
  github: boolean;
  portfolio_or_links: boolean;
}

export interface RoleFit {
  role: string;
  fit_percentage: number;
  matched_keywords: string[];
}

export interface AnalyzeResponse {
  filename: string;
  word_count: number;
  contact_info: ContactInfo;
  sections_detected: string[];
  ats_score: AtsScore;
  role_fit: RoleFit[];
}

export interface JobMatchResponse {
  match_percentage: number;
  matched_skills: string[];
  missing_skills: string[];
  jd_top_requirements: string[];
  suggestions: string[];
}

export interface ApiError {
  detail: string;
}
