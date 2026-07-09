import { X } from 'lucide-react';

interface Props {
  value: string;
  onChange: (v: string) => void;
  onClear: () => void;
}

const MAX = 5000;

function wordCount(t: string) {
  return t.trim() ? t.trim().split(/\s+/).length : 0;
}

export function InputPanel({ value, onChange, onClear }: Props) {
  const words = wordCount(value);
  const chars = value.length;

  return (
    <div
      className="flex flex-col rounded-2xl border overflow-hidden"
      style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
    >
      {/* Panel header */}
      <div
        className="flex items-center justify-between px-4 py-2.5 border-b text-xs font-medium"
        style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
      >
        <span>Paste your text</span>
        <div className="flex items-center gap-3">
          <span>{words} words &middot; {chars}/{MAX} chars</span>
          {value && (
            <button
              onClick={onClear}
              className="hover:text-red-400 transition-colors"
              aria-label="Clear input"
            >
              <X size={13} />
            </button>
          )}
        </div>
      </div>

      {/* Textarea */}
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value.slice(0, MAX))}
        placeholder="Paste AI-generated text here…&#10;&#10;e.g. &quot;Certainly! It is important to note that in order to achieve optimal results, one must first and foremost consider all relevant factors...&quot;"
        className="flex-1 w-full p-4 text-sm leading-relaxed bg-transparent min-h-[320px] placeholder:text-[var(--text-muted)] focus:outline-none"
        style={{ color: 'var(--text)' }}
        spellCheck={false}
      />
    </div>
  );
}
