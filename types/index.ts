export type RewriteMode = 'humanize' | 'crisp' | 'both';
export type Tone = 'casual' | 'professional' | 'conversational';

export interface RewriteRequest {
  text: string;
  mode: RewriteMode;
  tone: Tone;
}
