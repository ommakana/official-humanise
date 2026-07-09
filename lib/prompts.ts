import { RewriteMode, Tone } from '@/types';

const TONE_ADDENDUM: Record<Tone, string> = {
  casual:          'Write like a smart friend texting — informal, warm, direct.',
  professional:    'Write with authority and clarity — no jargon, no filler, confident tone.',
  conversational:  'Write like you are explaining it to someone over coffee — clear, friendly, natural flow.',
};

const MODE_INSTRUCTIONS: Record<RewriteMode, string> = {
  humanize: `
Your only job is to make this text sound like a real human wrote it.

Strip out:
- Classic AI openers: "Certainly!", "Absolutely!", "Great question!", "Of course!", "Sure!"
- Throat-clearing intros: "In today's world", "In this day and age", "It is important to note that", "It is worth mentioning"
- Over-hedging: "it could be argued", "one might say", "it is possible that", "in some cases"
- Passive voice overuse — rewrite as active where natural
- Repetitive summary conclusions: "In conclusion, as we have discussed..."
- Self-reference: "As an AI language model", "As a language model"
- Excessive synonyms and filler adjectives: "revolutionary", "groundbreaking", "in-depth", "comprehensive"
- Overly formal constructions: "utilize" → "use", "commence" → "start", "facilitate" → "help"

Keep the full meaning. Do not shorten or summarise — just re-voice it as a human.
Do not explain what you changed. Output only the rewritten text.
`.trim(),

  crisp: `
Your only job is to cut the fat from this text without losing any meaning.

Remove:
- Redundant preambles: "The purpose of this section is to...", "I would like to point out that..."
- Padding phrases: "in order to" → "to", "at this point in time" → "now", "due to the fact that" → "because"
- Doubled-up meaning: "each and every", "first and foremost", "completely and totally"
- Throat-clearing: "It should be noted", "It is important to understand"
- Restating what was just said in a closing paragraph
- Any sentence that could be deleted without losing information

Target: cut 30–40% of the word count. Every word left must earn its place.
Do not explain what you changed. Output only the rewritten text.
`.trim(),

  both: `
Your job is to do two things at once:
1. Make the text sound like a real human wrote it (not AI-generated)
2. Cut the bloat — trim 30–40% without losing any meaning

Strip out AI patterns (openers like "Certainly!", passive over-use, hedging, filler adjectives).
Strip out padding ("in order to", "it is important to note", summary recaps, doubled-up phrases).
Rewrite in an active, direct, human voice.

Do not explain what you changed. Output only the rewritten text.
`.trim(),
};

export function buildPrompt(mode: RewriteMode, tone: Tone, text: string): string {
  return `${MODE_INSTRUCTIONS[mode]}

Tone: ${TONE_ADDENDUM[tone]}

---

Text to rewrite:
${text}`;
}
