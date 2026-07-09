'use client';

import { useState } from 'react';
import { Wand2 } from 'lucide-react';
import { RewriteMode, Tone } from '@/types';
import { useRewrite } from '@/hooks/useRewrite';
import { Header } from '@/components/Header';
import { ModeBar } from '@/components/ModeBar';
import { ToneBar } from '@/components/ToneBar';
import { InputPanel } from '@/components/InputPanel';
import { OutputPanel } from '@/components/OutputPanel';

function wordCount(t: string) {
  return t.trim() ? t.trim().split(/\s+/).length : 0;
}

export default function HomePage() {
  const [input, setInput]   = useState('');
  const [mode, setMode]     = useState<RewriteMode>('both');
  const [tone, setTone]     = useState<Tone>('conversational');
  const { output, streaming, error, rewrite, cancel, clear } = useRewrite();

  const canSubmit = input.trim().length > 10 && !streaming;

  function handleClear() {
    setInput('');
    clear();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 space-y-5">
        {/* Controls row */}
        <div
          className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between px-4 py-3 rounded-2xl border"
          style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <ModeBar value={mode} onChange={setMode} />
          <ToneBar value={tone} onChange={setTone} />
        </div>

        {/* Editor — side by side on wide, stacked on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <InputPanel value={input} onChange={setInput} onClear={handleClear} />
          <OutputPanel
            output={output}
            inputWordCount={wordCount(input)}
            streaming={streaming}
            error={error}
            onCancel={cancel}
          />
        </div>

        {/* Rewrite button */}
        <div className="flex justify-center">
          <button
            onClick={() => rewrite(input, mode, tone)}
            disabled={!canSubmit}
            className="flex items-center gap-2.5 px-8 py-3 rounded-2xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 hover:-translate-y-0.5 active:translate-y-0"
          >
            <Wand2 size={16} />
            {streaming ? 'Rewriting...' : 'Rewrite'}
          </button>
        </div>

        {/* How it works */}
        {!input && !output && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            {[
              { title: 'Humanize', body: 'Kills "Certainly!", passive voice, AI hedging phrases and over-formal language.' },
              { title: 'Crisp',    body: 'Cuts 30–40% of words. Removes filler, padding, and repeated conclusions.' },
              { title: 'Both',     body: 'Most powerful — human voice AND trimmed. What you\'ll use 90% of the time.' },
            ].map((card) => (
              <div
                key={card.title}
                className="p-4 rounded-2xl border"
                style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <p className="text-xs font-semibold text-indigo-500 mb-1">{card.title}</p>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{card.body}</p>
              </div>
            ))}
          </div>
        )}
      </main>

      <footer className="text-center py-4 text-xs" style={{ color: 'var(--text-muted)' }}>
        Powered by Gemini 2.0 Flash &mdash; no login, no tracking.
      </footer>
    </div>
  );
}
