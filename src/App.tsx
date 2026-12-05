import { useEffect, useMemo, useState } from 'react';
import BarraSuperior from '@/components/BarraSuperior';
import PainelAbas from '@/components/PainelAbas';
import VisorCamera from '@/components/VisorCamera';
import PainelPrompt from '@/components/PainelPrompt';
import LinhaDoTempo from '@/components/LinhaDoTempo';
import { TAKE_INICIAL } from '@/lib/constants';
import { carregarAtual, carregarTakes, removerTake, salvarAtual, salvarTake } from '@/lib/storage';
import { carregarPersonagens, salvarPersonagens } from '@/lib/personagens';
import type { Personagem } from '@/lib/personagens';
import { montarChecklist } from '@/lib/promptEngine';
import type { TakeSalvo, TakeState } from '@/lib/types';

const ABAS = ['A IDEIA', 'B PLANO', 'C LENTE', 'D LUZ', 'E LOOK', 'F VFX', 'G ROTEIRO'];

function proximoTitulo(takes: TakeSalvo[]): string {
  const numeros = takes
    .map((t) => /^TAKE (\d+)$/.exec(t.titulo))
    .filter(Boolean)
    .map((m) => Number(m![1]));
  const prox = (numeros.length ? Math.max(...numeros) : 0) + 1;
  return `TAKE ${String(prox).padStart(2, '0')}`;
}

export default function App() {
  const [take, setTake] = useState<TakeState>(() => carregarAtual() ?? TAKE_INICIAL);
  const [takes, setTakes] = useState<TakeSalvo[]>(() => carregarTakes());
  const [personagens, setPersonagens] = useState<Personagem[]>(() => carregarPersonagens());
  const [personagemSelecionadoId, setPersonagemSelecionadoId] = useState<string | null>(null);
  const [aba, setAba] = useState('A IDEIA');

  useEffect(() => {
    salvarAtual(take);
  }, [take]);

  function set<K extends keyof TakeState>(campo: K, valor: TakeState[K]) {
    setTake((t) => ({ ...t, [campo]: valor }));
  }

  function alternar<K extends keyof TakeState>(campo: K, valor: string) {
    setTake((t) => {
      const lista = t[campo] as string[];
      return {
        ...t,
        [campo]: lista.includes(valor) ? lista.filter((v) => v !== valor) : [...lista, valor],
      };
    });
  }

  function aoSalvar() {
    setTakes((lista) => salvarTake(take, lista));
  }

  function aoNovo() {
    setTake((t) => ({
      ...TAKE_INICIAL,
      titulo: proximoTitulo(takes),
      modo: t.modo,
      gerador: t.gerador,
      tela: t.tela,
      tempo: t.tempo,
      resolucao: t.resolucao,
      lentes: t.lentes,
      aberturas: t.aberturas,
      movimentos: t.movimentos,
      looks: t.looks,
      personagemNome: t.personagemNome,
      personagemDescricao: t.personagemDescricao,
    }));
    setAba('A IDEIA');
  }

  function aoAdicionarPersonagem(p: Personagem) {
    setPersonagens((lista) => {
      const nova = [p, ...lista];
      salvarPersonagens(nova);
      return nova;
    });
    setPersonagemSelecionadoId(p.id);
  }

  function aoRemoverPersonagem(id: string) {
    setPersonagens((lista) => {
      const nova = lista.filter((p) => p.id !== id);
      salvarPersonagens(nova);
      return nova;
    });
    setPersonagemSelecionadoId((atual) => (atual === id ? null : atual));
  }

  function aoSelecionarPersonagem(p: Personagem | null) {
    setPersonagemSelecionadoId(p?.id ?? null);
    if (p) {
      setTake((t) => ({
        ...t,
        personagemNome: p.nome,
        personagemDescricao: p.descricao,
      }));
    }
  }

  function aoMencionarPersonagem(p: Personagem) {
    setPersonagemSelecionadoId(p.id);
    setTake((t) => ({
      ...t,
      personagemNome: p.nome,
      personagemDescricao: p.descricao,
    }));
  }

  const avisos = useMemo(() => montarChecklist(take), [take]);
  const podeSalvar = take.cena.trim().length > 0;

  return (
    <div className="flex min-h-screen flex-col bg-ink">
      <BarraSuperior take={take} set={set} />

      <main className="flex-1 px-4 py-5 lg:px-6">
        <div className="flex flex-col gap-6 lg:flex-row">
          <section className="w-full lg:w-[65%]">
            <nav className="flex gap-1 overflow-x-auto border-b border-ink-line pb-px">
              {ABAS.map((a) => (
                <button
                  key={a}
                  onClick={() => setAba(a)}
                  className={`shrink-0 rounded-t-lg border-b-2 px-4 py-2.5 font-mono text-xs font-bold tracking-wider transition-all ${
                    aba === a
                      ? 'border-neon bg-ink-card text-neon'
                      : 'border-transparent text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  {a}
                </button>
              ))}
            </nav>
            <div className="rounded-b-xl rounded-tr-xl border border-t-0 border-ink-line bg-ink-card p-5 lg:p-6">
              <PainelAbas
              aba={aba}
              take={take}
              set={set}
              alternar={alternar}
              personagens={personagens}
              aoAdicionarPersonagem={aoAdicionarPersonagem}
              aoRemoverPersonagem={aoRemoverPersonagem}
              personagemSelecionadoId={personagemSelecionadoId}
              aoSelecionarPersonagem={aoSelecionarPersonagem}
              aoMencionarPersonagem={aoMencionarPersonagem}
            />
            </div>
          </section>

          <aside className="w-full space-y-5 lg:w-[35%]">
            <VisorCamera take={take} />
            <PainelPrompt take={take} />
          </aside>
        </div>
      </main>

      <LinhaDoTempo
        takes={takes}
        onSalvar={aoSalvar}
        onAbrir={(tk) => {
          const { id: _id, salvoEm: _salvoEm, ...estado } = tk;
          setTake(estado);
        }}
        onNovo={aoNovo}
        onRemover={(id) => setTakes((lista) => removerTake(id, lista))}
        podeSalvar={podeSalvar}
      />
    </div>
  );
}
