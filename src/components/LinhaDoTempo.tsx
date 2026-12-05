import { Film, Plus, Trash2 } from 'lucide-react';
import type { TakeSalvo } from '@/lib/types';

interface Props {
  takes: TakeSalvo[];
  onSalvar: () => void;
  onAbrir: (take: TakeSalvo) => void;
  onNovo: () => void;
  onRemover: (id: string) => void;
  podeSalvar: boolean;
}

function hora(ms: number): string {
  return new Date(ms).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

export default function LinhaDoTempo({ takes, onSalvar, onAbrir, onNovo, onRemover, podeSalvar }: Props) {
  return (
    <footer className="sticky bottom-0 z-30 border-t border-ink-line bg-ink/95 backdrop-blur">
      <div className="flex items-center gap-3 px-4 py-2.5 lg:px-6">
        <button
          onClick={onSalvar}
          disabled={!podeSalvar}
          className="flex shrink-0 items-center gap-1.5 rounded-lg border border-neon/50 px-3 py-1.5 text-xs font-bold text-neon transition-all hover:bg-neon/10 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <Film className="h-3.5 w-3.5" />
          Salvar take
        </button>

        <div className="flex flex-1 gap-2 overflow-x-auto pb-1">
          {takes.length === 0 && (
            <span className="flex items-center px-2 font-mono text-[11px] text-zinc-600">
              takes salvos aparecem aqui na linha do tempo
            </span>
          )}
          {takes.map((tk, i) => (
            <div
              key={tk.id}
              className="group relative flex shrink-0 items-center gap-2 rounded-lg border border-ink-line bg-ink-card px-3 py-1.5 transition-colors hover:border-neon/50"
            >
              <button onClick={() => onAbrir(tk)} className="text-left">
                <p className="font-mono text-[11px] font-bold text-zinc-200 group-hover:text-neon">
                  {tk.titulo || `TAKE ${String(takes.length - i).padStart(2, '0')}`}
                </p>
                <p className="font-mono text-[10px] text-zinc-600">
                  {hora(tk.salvoEm)} · {tk.gerador}
                </p>
              </button>
              <button
                onClick={() => onRemover(tk.id)}
                aria-label="Remover take"
                className="text-zinc-700 transition-colors hover:text-red-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={onNovo}
          className="flex shrink-0 items-center gap-1.5 rounded-lg bg-zinc-800 px-3 py-1.5 text-xs font-bold text-zinc-100 transition-all hover:bg-zinc-700"
        >
          <Plus className="h-3.5 w-3.5" />
          Novo take
        </button>
      </div>
    </footer>
  );
}
