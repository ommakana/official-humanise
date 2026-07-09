import clsx from 'clsx';
import { RewriteMode } from '@/types';

interface Props {
  value: RewriteMode;
  onChange: (m: RewriteMode) => void;
}

const MODES: { id: RewriteMode; label: string; desc: string }[] = [
  { id: 'humanize', label: 'Humanize',   desc: 'Strips AI patterns — keeps length' },
  { id: 'crisp',    label: 'Crisp',      desc: 'Cuts 30-40% of the fat' },
  { id: 'both',     label: 'Both',       desc: 'Human voice + trimmed down' },
];

export function ModeBar({ value, onChange }: Props) {
  return (
    <div className="flex gap-2 flex-wrap">
      {MODES.map((m) => (
        <button
          key={m.id}
          onClick={() => onChange(m.id)}
          title={m.desc}
          className={clsx(
            'px-4 py-2 rounded-xl text-sm font-medium border transition-all',
            value === m.id
              ? 'bg-indigo-600 text-white border-indigo-600'
              : 'border-[var(--border)] text-[var(--text-muted)] hover:border-indigo-400 hover:text-indigo-500'
          )}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}
