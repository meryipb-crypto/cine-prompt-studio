import { useEffect, useRef, useState } from 'react';
import { ImagePlus, Plus, Trash2, UserRound, X } from 'lucide-react';
import { arquivoParaMiniatura } from '@/lib/personagens';
import type { Personagem } from '@/lib/personagens';

interface Props {
  personagens: Personagem[];
  aoAdicionar: (p: Personagem) => void;
  aoRemover: (id: string) => void;
  selecionadoId: string | null;
  aoSelecionar: (p: Personagem | null) => void;
  aoMencionar: (p: Personagem) => void;
}

export default function SecaoElenco({
  personagens,
  aoAdicionar,
  aoRemover,
  selecionadoId,
  aoSelecionar,
  aoMencionar,
}: Props) {
  const [aberto, setAberto] = useState(false);
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [foto, setFoto] = useState<string | null>(null);
  const inputArquivo = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!aberto) {
      setNome('');
      setDescricao('');
      setFoto(null);
    }
  }, [aberto]);

  async function aoEscolherArquivo(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const mini = await arquivoParaMiniatura(file);
    if (mini) setFoto(mini);
    e.target.value = '';
  }

  function salvar() {
    if (!nome.trim()) return;
    aoAdicionar({ id: crypto.randomUUID(), nome: nome.trim(), descricao: descricao.trim(), foto: foto ?? undefined });
    setAberto(false);
  }

  return (
    <section>
      <div className="flex items-center justify-between gap-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
          Elenco / Fichas de personagem
        </p>
        <button
          onClick={() => setAberto(true)}
          className="flex shrink-0 items-center gap-1.5 rounded-lg bg-neon px-3 py-1.5 text-xs font-bold text-white transition-all hover:bg-neon-dim active:scale-95"
        >
          <Plus className="h-3.5 w-3.5" />
          Novo Personagem
        </button>
      </div>

      {personagens.length > 0 && (
        <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
          {personagens.map((p) => {
            const ativo = selecionadoId === p.id;
            return (
              <div
                key={p.id}
                className={`group relative w-36 shrink-0 rounded-xl border transition-all ${
                  ativo ? 'border-neon shadow-[0_0_14px_rgba(255,90,31,0.16)]' : 'border-ink-line'
                }`}
              >
                <button onClick={() => aoSelecionar(ativo ? null : p)} className="block w-full text-left">
                  <div className="relative h-24 w-full overflow-hidden rounded-t-xl bg-ink-soft">
                    {p.foto ? (
                      <img src={p.foto} alt={p.nome} className="h-full w-full object-cover" />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center text-zinc-700">
                        <UserRound className="h-8 w-8" />
                      </span>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  </div>
                  <div className="p-2.5">
                    <p className={`truncate text-xs font-bold ${ativo ? 'text-neon' : 'text-zinc-100'}`}>{p.nome}</p>
                    {p.descricao && <p className="mt-0.5 line-clamp-2 text-[10px] leading-snug text-zinc-500">{p.descricao}</p>}
                    <span
                      onClick={(e) => {
                        e.stopPropagation();
                        aoMencionar(p);
                      }}
                      className="mt-1.5 inline-block cursor-pointer rounded-full border border-neon/50 px-2 py-0.5 font-mono text-[10px] font-bold text-neon transition-colors hover:bg-neon/10"
                    >
                      @{p.nome}
                    </span>
                  </div>
                </button>
                <button
                  onClick={() => aoRemover(p.id)}
                  aria-label={`Remover ${p.nome}`}
                  className="absolute right-1.5 top-1.5 rounded-md bg-black/60 p-1 text-zinc-400 opacity-0 transition-all hover:text-red-400 group-hover:opacity-100"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {aberto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setAberto(false)} />
          <div className="relative w-full max-w-md rounded-2xl border border-ink-line bg-ink-card p-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-sm font-bold tracking-wider text-neon">NOVA FICHA</h3>
              <button
                onClick={() => setAberto(false)}
                aria-label="Fechar"
                className="rounded-md p-1 text-zinc-500 transition-colors hover:text-zinc-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <label className="mt-4 block">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">Nome / @Tag</span>
              <input
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Ex.: Lucas"
                className="mt-1.5 w-full rounded-lg border border-ink-line bg-ink-soft px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-neon focus:outline-none transition-colors"
              />
            </label>

            <label className="mt-3 block">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                Descrição física e roupa
              </span>
              <textarea
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                rows={3}
                placeholder="Ex.: homem 30 anos, barba curta, jaqueta preta"
                className="mt-1.5 w-full resize-none rounded-lg border border-ink-line bg-ink-soft px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-neon focus:outline-none transition-colors"
              />
            </label>

            <input ref={inputArquivo} type="file" accept="image/*" onChange={aoEscolherArquivo} className="hidden" />
            {foto ? (
              <div className="mt-3 flex items-center gap-3 rounded-lg border border-ink-line bg-ink-soft p-2.5">
                <img src={foto} alt="Referência" className="h-12 w-12 rounded-lg object-cover" />
                <span className="flex-1 truncate text-xs text-zinc-400">Foto de referência anexada</span>
                <button
                  onClick={() => setFoto(null)}
                  aria-label="Remover foto"
                  className="rounded-md p-1 text-zinc-500 hover:text-red-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => inputArquivo.current?.click()}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-zinc-700 py-2.5 text-xs font-medium text-zinc-400 transition-colors hover:border-neon hover:text-neon"
              >
                <ImagePlus className="h-4 w-4" />
                Anexar foto de referência (opcional)
              </button>
            )}

            <button
              onClick={salvar}
              disabled={!nome.trim()}
              className="mt-4 w-full rounded-lg bg-neon py-2.5 text-sm font-bold text-white transition-all hover:bg-neon-dim active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-30"
            >
              Salvar personagem
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
