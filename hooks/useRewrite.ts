'use client';

import { useCallback, useRef, useState } from 'react';
import { RewriteMode, Tone } from '@/types';

interface RewriteState {
  output: string;
  streaming: boolean;
  error: string | null;
}

export function useRewrite() {
  const [state, setState] = useState<RewriteState>({ output: '', streaming: false, error: null });
  const abortRef = useRef<AbortController | null>(null);

  const rewrite = useCallback(async (text: string, mode: RewriteMode, tone: Tone) => {
    // Cancel any in-flight request
    abortRef.current?.abort();
    abortRef.current = new AbortController();

    setState({ output: '', streaming: true, error: null });

    try {
      const res = await fetch('/api/rewrite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, mode, tone }),
        signal: abortRef.current.signal,
      });

      if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg || `API error ${res.status}`);
      }

      const reader = res.body?.getReader();
      if (!reader) throw new Error('No response body');

      const decoder = new TextDecoder();
      let done = false;

      while (!done) {
        const { value, done: d } = await reader.read();
        done = d;
        if (value) {
          const token = decoder.decode(value, { stream: !done });
          setState((s) => ({ ...s, output: s.output + token }));
        }
      }

      setState((s) => ({ ...s, streaming: false }));
    } catch (err) {
      if ((err as Error).name === 'AbortError') return;
      setState({ output: '', streaming: false, error: (err as Error).message });
    }
  }, []);

  const cancel = useCallback(() => {
    abortRef.current?.abort();
    setState((s) => ({ ...s, streaming: false }));
  }, []);

  const clear = useCallback(() => {
    abortRef.current?.abort();
    setState({ output: '', streaming: false, error: null });
  }, []);

  return { ...state, rewrite, cancel, clear };
}
