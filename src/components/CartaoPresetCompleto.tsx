import { Sparkles } from 'lucide-react';

interface Props {
  categoria: 'LUGAR' | 'ESTILO';
  titulo: string;
  descricao: string;
  specs: string[];
  imagem: string;
  paleta: string[];
  paletaNome: string;
  ativo: boolean;
  onUsar: () => void;
}

export default function CartaoPresetCompleto({
  categoria,
  titulo,
  descricao,
  specs,
  imagem,
  paleta,
  paletaNome,
  ativo,
  onUsar,
}: Props) {
  return (
    <article
      className={`overflow-hidden rounded-xl border bg-ink-card transition-all duration-150 ${
        ativo ? 'border-neon shadow-[0_0_16px_rgba(255,90,31,0.14)]' : 'border-ink-line'
      }`}
    >
      <div className="relative h-28 w-full overflow-hidden">
        <img src={imagem} alt={titulo} className="h-full w-full object-cover" loading="lazy" />
        <span className="absolute left-2.5 top-2.5 rounded-full bg-neon px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
          {categoria}
        </span>
      </div>

      <div className="space-y-2.5 p-4">
        <div>
          <h4 className={`text-sm font-bold ${ativo ? 'text-neon' : 'text-zinc-100'}`}>{titulo}</h4>
          <p className="mt-0.5 text-xs leading-snug text-zinc-500">{descricao}</p>
        </div>

        <ul className="space-y-0.5 font-mono text-[10px] leading-relaxed text-zinc-400">
          {specs.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          {paleta.map((cor) => (
            <span
              key={cor}
              className="h-4 w-4 rounded-[4px] border border-white/10"
              style={{ backgroundColor: cor }}
            />
          ))}
          <span className="ml-1 text-[10px] text-zinc-500">{paletaNome}</span>
        </div>

        <button
          onClick={onUsar}
          className={`flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-all active:scale-[0.98] ${
            ativo
              ? 'bg-neon text-white'
              : 'border border-neon/50 text-neon hover:bg-neon/10'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          {ativo ? 'No take atual' : 'Usar no take'}
        </button>
      </div>
    </article>
  );
}
