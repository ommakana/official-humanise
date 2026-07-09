'use client';

import { Check, Copy, Loader2, Square } from 'lucide-react';
import { useCallback, useState } from 'react';

interface Props {
  output: string;
  inputWordCount: number;
  streaming: boolean;
  error: string | null;
  onCancel: () => void;
}

function wordCount(t: string) {
  return t.trim() ? t.trim().split(/\s+/).length : 0;
}

function diffLabel(before: number, after: number): { text: string; color: string } | null {
  if (!before || !after) return null;
  const pct = Math.round(((before - after) / before) * 100);
  if (pct > 0)  return { text: `-${pct}% words`, color: '#22c55e' };
  if (pct < 0)  return { text: `+${Math.abs(pct)}% words`, color: '#f59e0b' };
  return { text: 'Same length', color: 'var(--text-muted)' };
}

export function OutputPanel({ output, inputWordCount, streaming, error, onCancel }: Props) {
  const [copied, setCopied] = useState(false);
  const outWords = wordCount(output);
  const diff = diffLabel(inputWordCount, outWords);

  const copy = useCallback(async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [output]);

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
        <div className="flex items-center gap-3">
          <span>Rewritten</span>
          {diff && (
            <span className="px-2 py-0.5 rounded-full text-xs font-semibold"
                  style={{ background: diff.color + '20', color: diff.color }}>
              {diff.text}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {streaming && (
            <button
              onClick={onCancel}
              className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg border border-red-300 text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
            >
              <Square size={10} fill="currentColor" /> Stop
            </button>
          )}
          {output && !streaming && (
            <button
              onClick={copy}
              className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg border transition-colors hover:border-indigo-400 hover:text-indigo-500"
              style={{ borderColor: 'var(--border)' }}
            >
              {copied ? <Check size={11} className="text-green-500" /> : <Copy size={11} />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
          )}
        </div>
      </div>

      {/* Output body */}
      <div className="flex-1 p-4 min-h-[320px] text-sm leading-relaxed overflow-y-auto"
           style={{ color: 'var(--text)' }}>
        {error && (
          <div className="text-red-500 text-sm p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
            {error}
          </div>
        )}

        {!output && !error && !streaming && (
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            Your rewritten text will appear here, streaming in real time...
          </p>
        )}

        {(output || streaming) && (
          <div className="whitespace-pre-wrap">
            {output}
            {streaming && (
              <span className="inline-block w-1.5 h-4 ml-0.5 bg-indigo-500 rounded-sm align-middle animate-pulse" />
            )}
          </div>
        )}

        {!output && streaming && (
          <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-muted)' }}>
            <Loader2 size={14} className="animate-spin" />
            Rewriting...
          </div>
        )}
      </div>

      {/* Word count footer */}
      {outWords > 0 && (
        <div
          className="px-4 py-2 border-t text-xs"
          style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
        >
          {outWords} words
        </div>
      )}
    </div>
  );
}
