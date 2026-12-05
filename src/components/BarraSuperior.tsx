import { Clapperboard, Video, Camera } from 'lucide-react';
import { GERADORES, RESOLUCOES, TELAS } from '@/lib/constants';
import type { Modo, TakeState } from '@/lib/types';

interface Props {
  take: TakeState;
  set: <K extends keyof TakeState>(campo: K, valor: TakeState[K]) => void;
}

const estiloSelect =
  'appearance-none rounded-lg border border-ink-line bg-ink-soft px-3 py-2 pr-8 text-sm text-zinc-200 hover:border-zinc-600 focus:border-neon focus:outline-none cursor-pointer transition-colors';

const estiloSeta =
  'bg-[url("data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%2712%27%20height%3D%2712%27%20viewBox%3D%270%200%2024%2024%27%20fill%3D%27none%27%20stroke%3D%27%23888%27%20stroke-width%3D%272.5%27%3E%3Cpath%20d%3D%27m6%209%206%206%206-6%27%2F%3E%3C%2Fsvg%3E")] bg-[length:12px] bg-[right_0.6rem_center] bg-no-repeat';

export default function BarraSuperior({ take, set }: Props) {
  const pctTempo = ((take.tempo - 4) / (15 - 4)) * 100;

  return (
    <header className="sticky top-0 z-30 border-b border-ink-line bg-ink/95 backdrop-blur">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 px-4 py-3 lg:px-6">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-neon/10 text-neon">
            <Clapperboard className="h-5 w-5" />
          </span>
          <div>
            <input
              value={take.titulo}
              onChange={(e) => set('titulo', e.target.value)}
              className="w-40 bg-transparent font-mono text-lg font-bold tracking-wide text-neon outline-none border-b border-transparent focus:border-neon/50 transition-colors"
              maxLength={30}
              aria-label="Título do take"
            />
            <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">Cine Prompt Studio</p>
          </div>
        </div>

        <div className="flex rounded-full border border-ink-line bg-ink-soft p-1">
          {(
            [
              { id: 'video' as Modo, rotulo: 'Vídeo', icone: <Video className="h-3.5 w-3.5" /> },
              { id: 'foto' as Modo, rotulo: 'Foto', icone: <Camera className="h-3.5 w-3.5" /> },
            ]
          ).map((m) => (
            <button
              key={m.id}
              onClick={() => set('modo', m.id)}
              className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-semibold transition-all ${
                take.modo === m.id ? 'bg-neon text-white' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {m.icone}
              {m.rotulo}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2">
          <span className="text-xs uppercase tracking-wider text-zinc-500">Gerar no</span>
          <select
            value={take.gerador}
            onChange={(e) => set('gerador', e.target.value)}
            className={`${estiloSelect} ${estiloSeta}`}
          >
            {GERADORES.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </label>

        <label className="flex items-center gap-2">
          <span className="text-xs uppercase tracking-wider text-zinc-500">Tela</span>
          <select
            value={take.tela}
            onChange={(e) => set('tela', e.target.value)}
            className={`${estiloSelect} ${estiloSeta}`}
          >
            {TELAS.map((tl) => (
              <option key={tl}>{tl}</option>
            ))}
          </select>
        </label>

        {take.modo === 'video' && (
          <label className="flex min-w-44 items-center gap-3">
            <span className="text-xs uppercase tracking-wider text-zinc-500">Tempo</span>
            <input
              type="range"
              min={4}
              max={15}
              value={take.tempo}
              onChange={(e) => set('tempo', Number(e.target.value))}
              style={{ ['--fill' as string]: `${pctTempo}%` }}
              className="w-28"
            />
            <span className="w-9 font-mono text-sm font-bold text-neon">{take.tempo}s</span>
          </label>
        )}

        <div className="flex items-center gap-1 rounded-lg border border-ink-line bg-ink-soft p-1">
          {RESOLUCOES.map((r) => (
            <button
              key={r}
              onClick={() => set('resolucao', r)}
              className={`rounded-md px-3 py-1 font-mono text-xs font-semibold transition-all ${
                take.resolucao === r ? 'bg-neon text-white' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
