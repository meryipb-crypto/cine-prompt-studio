import { useRef, useState } from 'react';
import { Sparkles, Wand2 } from 'lucide-react';
import { Pilula, Cartao } from './Pilula';
import CartaoPresetCompleto from './CartaoPresetCompleto';
import {
  ABERTURAS,
  DESCRICOES_OPCOES,
  EXEMPLOS_CENA,
  IDEIAS_INTERACAO,
  LENTES,
  LOOKS,
  LUZES,
  MOVIMENTOS,
  PLANOS,
  PRESETS,
  PRESETS_COMPLETOS,
  REGRAS_NEGATIVAS,
  SENTIMENTOS,
  TIPOS_IMAGEM,
  VFX,
} from '@/lib/constants';
import { MINIATURAS } from '@/lib/miniaturas';
import SecaoElenco from './SecaoElenco';
import type { Personagem } from '@/lib/personagens';
import type { TakeState } from '@/lib/types';

interface Props {
  aba: string;
  take: TakeState;
  set: <K extends keyof TakeState>(campo: K, valor: TakeState[K]) => void;
  alternar: <K extends keyof TakeState>(campo: K, valor: string) => void;
  personagens: Personagem[];
  aoAdicionarPersonagem: (p: Personagem) => void;
  aoRemoverPersonagem: (id: string) => void;
  personagemSelecionadoId: string | null;
  aoSelecionarPersonagem: (p: Personagem | null) => void;
}

const rotuloSecao = 'text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500';

function aplicarPreset(nome: string, set: Props['set']) {
  const preset = PRESETS.find((p) => p.nome === nome);
  if (!preset) return;
  set('preset', nome);
  set('planos', preset.valores.planos);
  set('lentes', preset.valores.lentes);
  set('aberturas', preset.valores.aberturas);
  set('movimentos', preset.valores.movimentos);
  set('luzes', preset.valores.luzes);
  set('looks', preset.valores.looks);
}

function aplicarPresetCompleto(nome: string, set: Props['set']) {
  const preset = PRESETS_COMPLETOS.find((p) => p.nome === nome);
  if (!preset) return;
  set('preset', nome);
  set('cena', preset.valores.cena);
  set('planos', preset.valores.planos);
  set('lentes', preset.valores.lentes);
  set('aberturas', preset.valores.aberturas);
  set('movimentos', preset.valores.movimentos);
  set('luzes', preset.valores.luzes);
  set('looks', preset.valores.looks);
  set('tiposImagem', ['Filme real']);
}

type AbaIdeiaProps = Omit<Props, 'aba'> & {
  personagens: Personagem[];
  aoAdicionarPersonagem: (p: Personagem) => void;
  aoRemoverPersonagem: (id: string) => void;
  personagemSelecionadoId: string | null;
  aoSelecionarPersonagem: (p: Personagem | null) => void;
  aoMencionarPersonagem: (p: Personagem) => void;
};

function AbaIdeia({
  take,
  set,
  alternar,
  personagens,
  aoAdicionarPersonagem,
  aoRemoverPersonagem,
  personagemSelecionadoId,
  aoSelecionarPersonagem,
  aoMencionarPersonagem,
}: AbaIdeiaProps) {
  return (
    <div className="space-y-7">
      <SecaoElenco
        personagens={personagens}
        aoAdicionar={aoAdicionarPersonagem}
        aoRemover={aoRemoverPersonagem}
        selecionadoId={personagemSelecionadoId}
        aoSelecionar={aoSelecionarPersonagem}
        aoMencionar={aoMencionarPersonagem}
      />

      <section>
        <p className={rotuloSecao}>Qual é a cena?</p>
        <textarea
          ref={refCena}
          value={take.cena}
          onChange={(e) => set('cena', e.target.value)}
          rows={3}
          placeholder="Descreva o que acontece na cena... use @Nome para citar um personagem"
          className="mt-2 w-full resize-none rounded-xl border border-ink-line bg-ink-card px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-neon focus:outline-none transition-colors"
        />
        <div className="mt-2 flex flex-wrap gap-2">
          {EXEMPLOS_CENA.map((ex) => (
            <button
              key={ex}
              onClick={() => set('cena', ex)}
              className="rounded-full border border-dashed border-zinc-700 px-3 py-1 text-xs text-zinc-400 transition-colors hover:border-neon hover:text-neon"
            >
              <Sparkles className="mr-1 inline h-3 w-3" />
              {ex.length > 46 ? `${ex.slice(0, 46)}…` : ex}
            </button>
          ))}
        </div>

        <label className="mt-4 block">
          <span className={rotuloSecao}>Onde (opcional)</span>
          <input
            value={take.onde}
            onChange={(e) => set('onde', e.target.value)}
            placeholder="Ex.: cozinha industrial ao entardecer"
            className="mt-2 w-full rounded-lg border border-ink-line bg-ink-card px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-neon focus:outline-none transition-colors"
          />
        </label>
      </section>

      <section>
        <p className={rotuloSecao}>Interação com o lugar</p>
        <p className="mt-1 text-xs leading-relaxed text-zinc-500">
          Um gesto físico com algo que existe na cena. Deixa o vídeo vivo e real.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {IDEIAS_INTERACAO.map((i) => (
            <Pilula key={i} ativo={take.interacao.includes(i)} onClick={() => alternar('interacao', i)}>
              {i}
            </Pilula>
          ))}
        </div>
        <label className="mt-4 block">
          <span className="text-[11px] uppercase tracking-[0.18em] text-zinc-600">Ou descreva outro gesto</span>
          <input
            value={take.interacaoExtra}
            onChange={(e) => set('interacaoExtra', e.target.value)}
            placeholder="Ex.: ela pega o copo de café da mesa, dá um gole e devolve"
            className="mt-2 w-full rounded-lg border border-ink-line bg-ink-card px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-neon focus:outline-none transition-colors"
          />
        </label>
      </section>

      <section>
        <p className={rotuloSecao}>Presets — preenchem Plano, Lente, Luz e Look</p>
        <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {PRESETS.map((p) => (
            <Cartao
              key={p.nome}
              ativo={take.preset === p.nome}
              onClick={() => aplicarPreset(p.nome, set)}
              titulo={p.nome}
              descricao={p.desc}
            />
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {PRESETS_COMPLETOS.map((p) => (
            <CartaoPresetCompleto
              key={p.nome}
              categoria={p.categoria}
              titulo={p.nome}
              descricao={p.desc}
              specs={p.specs}
              imagem={p.imagem}
              paleta={p.paleta}
              paletaNome={p.paletaNome}
              ativo={take.preset === p.nome}
              onUsar={() => aplicarPresetCompleto(p.nome, set)}
            />
          ))}
        </div>
      </section>

      {take.modo === 'video' && (
        <section>
          <p className={rotuloSecao}>Sentimento do take</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {SENTIMENTOS.map((s) => (
              <Pilula key={s} ativo={take.sentimentos.includes(s)} onClick={() => alternar('sentimentos', s)}>
                {s}
              </Pilula>
            ))}
          </div>
        </section>
      )}

      <section>
        <p className={rotuloSecao}>Tipo de imagem</p>
        <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {TIPOS_IMAGEM.map((tp) => (
            <Cartao
              key={tp.nome}
              ativo={take.tiposImagem.includes(tp.nome)}
              onClick={() => set('tiposImagem', take.tiposImagem.includes(tp.nome) ? [] : [tp.nome])}
              titulo={tp.nome}
              descricao={tp.desc}
              imagem={MINIATURAS[tp.nome]?.img}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default function PainelAbas({
  aba,
  take,
  set,
  alternar,
  personagens,
  aoAdicionarPersonagem,
  aoRemoverPersonagem,
  personagemSelecionadoId,
  aoSelecionarPersonagem,
  aoMencionarPersonagem,
}: Props) {
  const [falaTexto, setFalaTexto] = useState(take.fala);
  const refCena = useRef<HTMLTextAreaElement>(null);

  const grupoSimples = (
    opcoes: string[],
    campo: 'planos' | 'lentes' | 'aberturas' | 'movimentos' | 'luzes' | 'looks' | 'vfx',
    multi: boolean,
  ) => (
    <div className="flex flex-wrap gap-2">
      {opcoes.map((o) => {
        const ativo = (take[campo] as string[]).includes(o);
        return (
          <Pilula
            key={o}
            ativo={ativo}
            onClick={() =>
              multi
                ? alternar(campo, o)
                : set(campo, ativo ? [] : [o])
            }
          >
            {o}
          </Pilula>
        );
      })}
    </div>
  );

  const gradeComMiniaturas = (
    opcoes: string[],
    campo: 'planos' | 'lentes' | 'aberturas' | 'movimentos' | 'luzes' | 'looks' | 'vfx',
  ) => (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
      {opcoes.map((o) => (
        <Cartao
          key={o}
          ativo={(take[campo] as string[]).includes(o)}
          onClick={() => {
            const ativo = (take[campo] as string[]).includes(o);
            set(campo, ativo ? [] : [o]);
          }}
          titulo={o}
          descricao={DESCRICOES_OPCOES[o]}
          imagem={MINIATURAS[o]?.img}
        />
      ))}
    </div>
  );

  function mencionarNaCena(p: Personagem) {
    const tag = `@${p.nome}`;
    const atual = take.cena;
    set('cena', atual && !atual.endsWith(' ') ? `${atual} ${tag}` : atual + tag);
    refCena.current?.focus();
  }

  return (
    <div className="min-h-[420px]">
      {aba === 'A IDEIA' && (
        <AbaIdeia
          take={take}
          set={set}
          alternar={alternar}
          personagens={personagens}
          aoAdicionarPersonagem={aoAdicionarPersonagem}
          aoRemoverPersonagem={aoRemoverPersonagem}
          personagemSelecionadoId={personagemSelecionadoId}
          aoSelecionarPersonagem={aoSelecionarPersonagem}
          aoMencionarPersonagem={mencionarNaCena}
        />
      )}

      {aba === 'B PLANO' && (
        <section className="space-y-6">
          <div>
            <p className={rotuloSecao}>Plano</p>
            <div className="mt-3">{gradeComMiniaturas(PLANOS, 'planos')}</div>
          </div>
          <p className="rounded-lg border border-ink-line bg-ink-soft p-4 text-xs leading-relaxed text-zinc-500">
            <Wand2 className="mr-1 inline h-3.5 w-3.5 text-neon" />
            O plano define a distância da câmera em relação ao assunto: geral mostra o ambiente,
            médio enquadra da cintura para cima, close-up foca no rosto e o ângulo baixo olha de baixo para cima.
          </p>
        </section>
      )}

      {aba === 'C LENTE' && (
        <section className="space-y-6">
          <div>
            <p className={rotuloSecao}>Distância focal</p>
            <div className="mt-3">{grupoSimples(LENTES, 'lentes', false)}</div>
          </div>
          <div>
            <p className={rotuloSecao}>Abertura</p>
            <div className="mt-3">{grupoSimples(ABERTURAS, 'aberturas', false)}</div>
            <p className="mt-2 text-xs text-zinc-600">f/1.4 fundo bem desfocado · f/8 tudo em foco</p>
          </div>
          <div>
            <p className={rotuloSecao}>Movimento de câmera</p>
            <div className="mt-3">{grupoSimples(MOVIMENTOS, 'movimentos', false)}</div>
          </div>
        </section>
      )}

      {aba === 'D LUZ' && (
        <section>
          <p className={rotuloSecao}>Luz</p>
          <div className="mt-3">{gradeComMiniaturas(LUZES, 'luzes')}</div>
        </section>
      )}

      {aba === 'E LOOK' && (
        <section>
          <p className={rotuloSecao}>Look / coloração</p>
          <div className="mt-3">{gradeComMiniaturas(LOOKS, 'looks')}</div>
        </section>
      )}

      {aba === 'F VFX' && (
        <section>
          <p className={rotuloSecao}>Efeitos visuais</p>
          <div className="mt-3">{gradeComMiniaturas(VFX, 'vfx')}</div>
        </section>
      )}

      {aba === 'G ROTEIRO' && (
        <section className="space-y-6">
          <div>
            <p className={rotuloSecao}>Fala (opcional)</p>
            <textarea
              value={falaTexto}
              onChange={(e) => setFalaTexto(e.target.value)}
              onBlur={() => set('fala', falaTexto)}
              rows={3}
              placeholder='Ex.: "Nada aqui mudou. Mas eu mudei."'
              className="mt-2 w-full resize-none rounded-xl border border-ink-line bg-ink-card px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-neon focus:outline-none transition-colors"
            />
            <p className="mt-2 text-xs text-zinc-600">Entra no prompt entre aspas, como diálogo do personagem.</p>
          </div>
          <div>
            <p className={rotuloSecao}>Regras negativas — o que evitar</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {REGRAS_NEGATIVAS.map((r) => (
                <Pilula key={r} ativo={take.regrasNegativas.includes(r)} onClick={() => alternar('regrasNegativas', r)} tamanho="sm">
                  {r}
                </Pilula>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
