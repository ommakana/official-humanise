import { PenLine } from 'lucide-react';

export function Header() {
  return (
    <header
      className="border-b px-6 py-4 flex items-center justify-between"
      style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
    >
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
          <PenLine size={15} className="text-white" />
        </div>
        <div>
          <span className="font-bold text-sm" style={{ color: 'var(--text)' }}>HumanPen</span>
          <span className="text-xs ml-2" style={{ color: 'var(--text-muted)' }}>
            Make AI text sound human
          </span>
        </div>
      </div>
      <a
        href="https://aistudio.google.com/app/apikey"
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs px-3 py-1.5 rounded-lg border transition-colors hover:border-indigo-400 hover:text-indigo-500"
        style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
      >
        Get API key
      </a>
    </header>
  );
}
