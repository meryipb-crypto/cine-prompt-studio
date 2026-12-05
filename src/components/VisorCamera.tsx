import { AlertTriangle } from 'lucide-react';
import { contarCamposPreenchidos, montarChecklist } from '@/lib/promptEngine';
import type { TakeState } from '@/lib/types';

interface Props {
  take: TakeState;
}

function ResumoLinha({ rotulo, valor }: { rotulo: string; valor: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 py-1.5">
      <span className="text-[10px] uppercase tracking-[0.15em] text-zinc-600">{rotulo}</span>
      <span className={`font-mono text-xs text-right ${valor ? 'text-zinc-200' : 'text-zinc-700'}`}>
        {valor || '—'}
      </span>
    </div>
  );
}

export default function VisorCamera({ take }: Props) {
  const avisos = montarChecklist(take);
  const preenchidos = contarCamposPreenchidos(take);
  const total = take.modo === 'video' ? 7 : 6;

  const tags = [
    ...take.planos,
    ...take.lentes,
    ...take.aberturas,
    ...take.movimentos,
    ...take.luzes,
    ...take.looks,
    ...take.vfx.filter((v) => v !== 'Sem efeitos'),
    ...take.sentimentos,
    ...take.tiposImagem,
    ...take.interacao,
  ];

  return (
    <div className="rounded-xl border border-ink-line bg-ink-card overflow-hidden">
      <div className="relative aspect-video bg-[#0a0a0a]">
        <span className="absolute left-2.5 top-2.5 h-3.5 w-3.5 border-l-2 border-t-2 border-neon/70" />
        <span className="absolute right-2.5 top-2.5 h-3.5 w-3.5 border-r-2 border-t-2 border-neon/70" />
        <span className="absolute bottom-2.5 left-2.5 h-3.5 w-3.5 border-b-2 border-l-2 border-neon/70" />
        <span className="absolute bottom-2.5 right-2.5 h-3.5 w-3.5 border-b-2 border-r-2 border-neon/70" />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          {take.cena.trim() ? (
            <p className="font-mono text-[11px] leading-relaxed text-neon/90 max-h-24 overflow-hidden">
              {take.cena.length > 120 ? `${take.cena.slice(0, 120)}…` : take.cena}
            </p>
          ) : (
            <p className="font-mono text-[11px] text-zinc-700">SEM SINAL — descreva a cena</p>
          )}
          <p className="mt-2 font-mono text-[10px] text-zinc-600">
            {take.gerador} · {take.tela}
            {take.modo === 'video' ? ` · ${take.tempo}s · ${take.resolucao}` : ''}
          </p>
        </div>

        <div className="scan-line absolute left-0 h-8 w-full bg-gradient-to-b from-transparent via-neon/[0.04] to-transparent" />

        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <span className="rec-dot h-2 w-2 rounded-full bg-red-500" />
          <span className="font-mono text-[10px] font-bold tracking-widest text-red-500">REC</span>
        </div>
        <div className="absolute right-3 bottom-3 font-mono text-[10px] tracking-widest text-zinc-500">
          SONY VENICE 2
        </div>
      </div>

      <div className="border-t border-ink-line px-4 py-3">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">Resumo do take</p>
          <span className={`font-mono text-[10px] ${preenchidos === total ? 'text-neon' : 'text-zinc-500'}`}>
            {preenchidos}/{total}
          </span>
        </div>
        <div className="divide-y divide-ink-line/60">
          <ResumoLinha rotulo="Formato" valor={take.modo === 'video' ? 'Vídeo' : 'Foto'} />
          {(take.personagemNome || take.personagemDescricao) && (
            <ResumoLinha rotulo="Personagem" valor={take.personagemNome || take.personagemDescricao} />
          )}
          <ResumoLinha
            rotulo="Tela"
            valor={`${take.tela}${take.modo === 'video' ? ` · ${take.tempo}s · ${take.resolucao}` : ''}`}
          />
          <ResumoLinha rotulo="Plano" valor={take.planos[0] ?? ''} />
          <ResumoLinha
            rotulo="Lente"
            valor={[take.lentes[0], take.aberturas[0]].filter(Boolean).join(' ') + (take.movimentos[0] ? ` · ${take.movimentos[0]}` : '')}
          />
          <ResumoLinha rotulo="Luz" valor={take.luzes[0] ?? ''} />
          <ResumoLinha rotulo="Look" valor={take.looks[0] ?? ''} />
        </div>

        {tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {tags.slice(0, 10).map((tg, i) => (
              <span key={`${tg}-${i}`} className="rounded-full bg-ink-soft px-2 py-0.5 font-mono text-[10px] text-neon/80">
                {tg}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-ink-line px-4 py-3">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
          Checklist do take
        </p>
        {avisos.length === 0 ? (
          <p className="font-mono text-xs text-neon">Tudo pronto para renderizar o prompt.</p>
        ) : (
          <ul className="space-y-1.5">
            {avisos.map((a) => (
              <li key={a.texto} className="flex items-start gap-2 text-xs text-zinc-500">
                <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0 text-yellow-500/80" />
                {a.texto}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
