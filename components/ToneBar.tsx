import clsx from 'clsx';
import { Tone } from '@/types';

interface Props {
  value: Tone;
  onChange: (t: Tone) => void;
}

const TONES: { id: Tone; label: string }[] = [
  { id: 'casual',         label: 'Casual' },
  { id: 'professional',   label: 'Professional' },
  { id: 'conversational', label: 'Conversational' },
];

export function ToneBar({ value, onChange }: Props) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>Tone:</span>
      {TONES.map((t) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className={clsx(
            'px-3 py-1.5 rounded-lg text-xs font-medium border transition-all',
            value === t.id
              ? 'bg-indigo-50 dark:bg-indigo-900/30 border-indigo-400 text-indigo-600 dark:text-indigo-400'
              : 'border-[var(--border)] text-[var(--text-muted)] hover:border-indigo-300 hover:text-indigo-500'
          )}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
