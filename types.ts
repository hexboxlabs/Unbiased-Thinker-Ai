
export enum AppMode {
  SELECT = 'SELECT',
  ONE_PERSON = 'ONE_PERSON',
  TWO_PERSON = 'TWO_PERSON',
}

export interface UserOption {
  option: string;
  isBiased: boolean;
  biasReasoning: string;
}

export interface AiSuggestion {
  option: string;
  reasoning: string;
}

export interface OnePersonResponse {
  userOptions: UserOption[];
  bestOption: string | null;
  aiSuggestion: AiSuggestion | null;
}

export interface Verdict {
  decision: string;
  reasoning: string;
}

export interface PhilosophicalQuote {
  quote: string;
  philosopher: string;
}

export interface TwoPersonResponse {
  summary1: string;
  summary2: string;
  verdict: Verdict;
  compromise: string | null;
  philosophicalQuote: PhilosophicalQuote;
}
