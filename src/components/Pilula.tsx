import { Check } from 'lucide-react';

interface Props {
  ativo: boolean;
  onClick: () => void;
  children: React.ReactNode;
  tamanho?: 'sm' | 'md';
}

export function Pilula({ ativo, onClick, children, tamanho = 'md' }: Props) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border font-medium transition-all duration-150 active:scale-95 ${
        tamanho === 'sm' ? 'px-3 py-1 text-xs' : 'px-4 py-1.5 text-sm'
      } ${
        ativo
          ? 'border-neon bg-neon/10 text-neon shadow-[0_0_12px_rgba(255,90,31,0.18)]'
          : 'border-ink-line bg-ink-soft text-zinc-400 hover:border-zinc-600 hover:text-zinc-200'
      }`}
    >
      {children}
    </button>
  );
}

interface CartaoProps {
  ativo: boolean;
  onClick: () => void;
  titulo: string;
  descricao?: string;
  imagem?: string;
}

export function Cartao({ ativo, onClick, titulo, descricao, imagem }: CartaoProps) {
  return (
    <button
      onClick={onClick}
      className={`group relative overflow-hidden rounded-xl border text-left transition-all duration-150 active:scale-[0.98] ${
        ativo
          ? 'border-neon bg-neon/5 shadow-[0_0_16px_rgba(255,90,31,0.14)]'
          : 'border-ink-line bg-ink-card hover:border-zinc-600'
      }`}
    >
      {imagem && (
        <div className="relative h-24 w-full overflow-hidden">
          <img
            src={imagem}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        </div>
      )}
      <div className={imagem ? 'relative p-3.5 -mt-6' : 'p-4'}>
        <div className="flex items-start justify-between gap-2">
          <span className={`font-semibold text-sm leading-tight ${ativo ? 'text-neon' : 'text-zinc-100'}`}>
            {titulo}
          </span>
          {ativo && (
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-neon">
              <Check className="h-2.5 w-2.5 text-white" strokeWidth={3.5} />
            </span>
          )}
        </div>
        {descricao && <p className="mt-1 text-xs leading-snug text-zinc-500">{descricao}</p>}
      </div>
    </button>
  );
}
