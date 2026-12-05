import { useState } from 'react';
import BotaoCopiar from './BotaoCopiar';
import { gerarPrompt } from '@/lib/promptEngine';
import type { Personagem } from '@/lib/personagens';
import type { FormatoPrompt, Idioma, TakeState } from '@/lib/types';

interface Props {
  take: TakeState;
  personagens: Personagem[];
}

const FORMATOS: { id: FormatoPrompt; rotulo: string }[] = [
  { id: 'estruturado', rotulo: 'Estruturado' },
  { id: 'corrido', rotulo: 'Corrido' },
  { id: 'json', rotulo: 'JSON' },
];

export default function PainelPrompt({ take, personagens }: Props) {
  const [formato, setFormato] = useState<FormatoPrompt>('estruturado');
  const [idioma, setIdioma] = useState<Idioma>('EN');

  const prompt = gerarPrompt(take, formato, idioma, personagens);

  return (
    <div className="rounded-xl border border-ink-line bg-ink-card">
      <div className="flex flex-wrap items-center gap-2 border-b border-ink-line px-4 py-2.5">
        <div className="flex gap-1">
          {FORMATOS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFormato(f.id)}
              className={`rounded-md px-3 py-1 text-xs font-semibold transition-all ${
                formato === f.id ? 'bg-zinc-700 text-neon' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {f.rotulo}
            </button>
          ))}
        </div>
        <div className="ml-auto flex gap-1">
          {(['EN', 'PT'] as Idioma[]).map((l) => (
            <button
              key={l}
              onClick={() => setIdioma(l)}
              className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-bold transition-all ${
                idioma === l ? 'border-neon text-neon' : 'border-ink-line text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className="relative">
        <pre className="max-h-56 overflow-auto whitespace-pre-wrap px-4 py-3 font-mono text-xs leading-relaxed text-zinc-300">
          {prompt}
        </pre>
        <span className="absolute bottom-2 right-3 font-mono text-[10px] text-zinc-600">
          {prompt.length} caracteres
        </span>
      </div>

      <div className="border-t border-ink-line p-3">
        <BotaoCopiar texto={prompt} />
      </div>
    </div>
  );
}
