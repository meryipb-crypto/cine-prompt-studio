import type { FormatoPrompt, Idioma, TakeState } from './types';
import { TERMOS_EN, TIPOS_IMAGEM } from './constants';
import type { Personagem } from './personagens';

export function resolverMencoes(texto: string, personagens: Personagem[]): string {
  if (!texto.includes('@')) return texto;
  let resultado = texto;
  for (const p of personagens) {
    const ficha = p.descricao.trim() ? `${p.nome} (${p.descricao.trim()})` : p.nome;
    resultado = resultado.split(`@${p.nome}`).join(ficha);
  }
  return resultado;
}

export function personagensMencionadosSemFoto(
  texto: string,
  personagens: Personagem[],
): Personagem[] {
  if (!texto.includes('@')) return [];
  return personagens.filter((p) => texto.includes(`@${p.nome}`) && !p.foto);
}

const rotulosPT: Record<string, string> = {
  'Filme real': 'live action',
  'Animação 3D': '3D animation',
  Anime: 'anime',
  'Stop motion': 'stop motion',
  Massinha: 'claymation',
  Crochê: 'crochet stop-motion',
};

function traduzTipoImagem(nome: string, idioma: Idioma): string {
  if (idioma === 'EN') return rotulosPT[nome] ?? nome.toLowerCase();
  return nome.toLowerCase();
}

export interface Resumo {
  tipoImagem: string;
  plano: string;
  lente: string;
  abertura: string;
  movimento: string;
  luz: string;
  look: string;
  vfx: string;
  sentimento: string;
  acao: string;
  onde: string;
  interacao: string;
  personagem: string;
  fala: string;
  regras: string;
}

export function montarResumo(t: TakeState, idioma: Idioma): Resumo {
  const tipo = t.tiposImagem[0] ?? 'Filme real';
  return {
    tipoImagem: traduzTipoImagem(tipo, idioma),
    plano: t.planos[0] ?? '',
    lente: t.lentes[0] ?? '',
    abertura: t.aberturas[0] ?? '',
    movimento: t.movimentos[0]?.toLowerCase() ?? '',
    luz: t.luzes[0] ?? '',
    look: t.looks[0] ?? '',
    vfx: t.vfx.filter((v) => v !== 'Sem efeitos').join(', ').toLowerCase(),
    sentimento: t.sentimentos[0]?.toLowerCase() ?? '',
    acao: t.cena.trim(),
    onde: t.onde.trim(),
    interacao: [...t.interacao, t.interacaoExtra.trim()].filter(Boolean).join(', '),
    personagem: [t.personagemNome.trim(), t.personagemDescricao.trim()].filter(Boolean).join(': '),
    fala: t.fala.trim(),
    regras: t.regrasNegativas.join(', '),
  };
}

function fraseAcao(t: TakeState, idioma: Idioma): string {
  const partes: string[] = [];
  const cena = t.cena.trim();
  const onde = t.onde.trim();
  if (idioma === 'EN') {
    if (cena) partes.push(cena);
    if (t.personagemNome.trim() || t.personagemDescricao.trim()) {
      const ficha = [t.personagemNome.trim(), t.personagemDescricao.trim()].filter(Boolean).join(': ');
      partes.push(`character ${ficha}`);
    }
    if (t.interacao.length || t.interacaoExtra.trim()) {
      const gestos = [...t.interacao, t.interacaoExtra.trim()].filter(Boolean).join(' and ').toLowerCase();
      partes.push(`the subject ${gestos}`);
    }
    if (onde) partes.push(`set in ${onde}`);
    return partes.join(', ');
  }
  if (cena) partes.push(cena);
  if (t.personagemNome.trim() || t.personagemDescricao.trim()) {
    const ficha = [t.personagemNome.trim(), t.personagemDescricao.trim()].filter(Boolean).join(': ');
    partes.push(`personagem ${ficha}`);
  }
  if (t.interacao.length || t.interacaoExtra.trim()) {
    const gestos = [...t.interacao, t.interacaoExtra.trim()].filter(Boolean).join(' e ').toLowerCase();
    partes.push(`a pessoa ${gestos}`);
  }
  if (onde) partes.push(`ambientada em ${onde}`);
  return partes.join(', ');
}

function termoPlano(plano: string, idioma: Idioma): string {
  if (idioma === 'EN' && TERMOS_EN[plano]) return TERMOS_EN[plano];
  return plano.toLowerCase();
}

function termoLuz(luz: string, idioma: Idioma): string {
  if (idioma === 'EN' && TERMOS_EN[luz]) return TERMOS_EN[luz];
  return luz.toLowerCase();
}

function fraseCamera(t: TakeState, idioma: Idioma): string {
  const r = montarResumo(t, idioma);
  const planoTermo = r.plano ? termoPlano(r.plano, idioma) : '';
  const pedacos: string[] = [];
  if (planoTermo) pedacos.push(idioma === 'EN' ? planoTermo : `plano ${planoTermo}`);
  if (r.abertura) pedacos.push(`${r.abertura}`);
  if (r.lente) pedacos.push(idioma === 'EN' ? `${r.lente} lens` : `lente ${r.lente}`);
  if (r.movimento && r.movimento !== 'estático') {
    pedacos.push(idioma === 'EN' ? `camera ${r.movimento}` : `câmera ${r.movimento}`);
  }
  return pedacos.join(', ');
}

function fraseLuzLook(t: TakeState, idioma: Idioma): string {
  const r = montarResumo(t, idioma);
  const pedacos: string[] = [];
  if (r.luz) pedacos.push(idioma === 'EN' ? `${termoLuz(r.luz, idioma)} lighting` : `iluminação ${r.luz.toLowerCase()}`);
  if (r.look) pedacos.push(idioma === 'EN' ? `${r.look} look` : `look ${r.look}`);
  return pedacos.join(', ');
}

export function gerarPrompt(
  t: TakeState,
  formato: FormatoPrompt,
  idioma: Idioma,
  personagens: Personagem[] = [],
): string {
  const r = montarResumo(t, idioma);
  const acao =
    resolverMencoes(fraseAcao(t, idioma), personagens) ||
    (idioma === 'EN' ? 'describe your scene here' : 'descreva sua cena aqui');
  const personagemResolvido = r.personagem ? resolverMencoes(r.personagem, personagens) : '';
  const camera = fraseCamera(t, idioma);
  const luzLook = fraseLuzLook(t, idioma);
  const specs =
    t.modo === 'video'
      ? `${t.tempo}s, ${t.resolucao}, ${t.tela}`
      : `${t.tela}`;

  if (formato === 'json') {
    const obj: Record<string, unknown> = {
      subject: resolverMencoes(acao, personagens),
      character: personagemResolvido || undefined,
      camera: camera || undefined,
      lighting: luzLook || undefined,
      style: r.tipoImagem,
      mood: r.sentimento || undefined,
      aspect_ratio: t.tela,
      format: t.modo === 'video' ? 'video' : 'photo',
    };
    if (t.modo === 'video') {
      obj.duration = `${t.tempo}s`;
      obj.resolution = t.resolucao;
    }
    if (r.vfx) obj.vfx = r.vfx;
    if (r.fala) obj.dialogue = r.fala;
    if (r.regras) obj.negative = r.regras;
    return JSON.stringify(obj, null, 2);
  }

  if (formato === 'estruturado') {
    const linhas: string[] = [];
    linhas.push(idioma === 'EN' ? `SCENE: ${acao}` : `CENA: ${acao}`);
    if (personagemResolvido)
      linhas.push(idioma === 'EN' ? `CHARACTER: ${personagemResolvido}` : `PERSONAGEM: ${personagemResolvido}`);
    if (camera) linhas.push(`CAMERA: ${camera}`);
    if (luzLook) linhas.push(idioma === 'EN' ? `LIGHT & LOOK: ${luzLook}` : `LUZ & LOOK: ${luzLook}`);
    linhas.push(idioma === 'EN' ? `STYLE: ${r.tipoImagem}` : `ESTILO: ${r.tipoImagem}`);
    if (r.sentimento) {
      linhas.push(`MOOD: ${r.sentimento}`);
    }
    if (t.modo === 'video') linhas.push(idioma === 'EN' ? `SPECS: ${specs}` : `ESPECIFICAÇÕES: ${specs}`);
    if (r.vfx) {
      linhas.push(`VFX: ${r.vfx}`);
    }
    if (r.fala) {
      linhas.push(idioma === 'EN' ? `DIALOGUE: "${r.fala}"` : `FALA: "${r.fala}"`);
    }
    if (r.regras) {
      linhas.push(`AVOID: ${r.regras}`);
    }
    return linhas.join('\n');
  }

  const partes: string[] = [acao];
  if (camera) partes.push(camera);
  if (luzLook) partes.push(luzLook);
  partes.push(r.tipoImagem);
  if (r.sentimento) partes.push(`${r.sentimento} mood`);
  if (t.modo === 'video') partes.push(specs);
  if (r.vfx) partes.push(r.vfx);
  if (r.fala) {
    partes.push(idioma === 'EN' ? `saying "${r.fala}"` : `dizendo "${r.fala}"`);
  }
  if (r.regras) {
    partes.push(`${idioma === 'EN' ? 'avoid' : 'evite'}: ${r.regras}`);
  }
  return partes.join(' — ');
}

export interface Aviso {
  texto: string;
}

export function montarChecklist(
  t: TakeState,
  idioma: Idioma = 'PT',
  personagens: Personagem[] = [],
): Aviso[] {
  const avisos: Aviso[] = [];
  const emPT = (pt: string, en: string) => (idioma === 'PT' ? pt : en);

  if (!t.cena.trim()) avisos.push({ texto: emPT('Descreva qual é a cena (aba A IDEIA)', 'Describe the scene (A IDEA tab)') });
  if (!t.planos.length) avisos.push({ texto: emPT('Escolha um plano (aba B PLANO)', 'Pick a shot size (B SHOT tab)') });
  if (!t.lentes.length) avisos.push({ texto: emPT('Escolha uma lente (aba C LENTE)', 'Pick a lens (C LENS tab)') });
  if (!t.luzes.length) avisos.push({ texto: emPT('Defina a luz (aba D LUZ)', 'Set the lighting (D LIGHT tab)') });
  if (!t.looks.length) avisos.push({ texto: emPT('Escolha um look (aba E LOOK)', 'Pick a look (E LOOK tab)') });
  if (!t.tiposImagem.length) avisos.push({ texto: emPT('Escolha o tipo de imagem (aba A IDEIA)', 'Pick an image type (A IDEA tab)') });
  if (t.modo === 'video' && !t.sentimentos.length) {
    avisos.push({ texto: emPT('Marque o sentimento do take (aba A IDEIA)', 'Pick the take mood (A IDEA tab)') });
  }

  return avisos.concat(avisosPersonagens(t, personagens));
}

function avisosPersonagens(t: TakeState, personagens: Personagem[]): Aviso[] {
  const textoCena = `${t.cena} ${t.fala} ${t.interacaoExtra}`;
  const citados = personagensMencionadosSemFoto(textoCena, personagens);
  if (!citados.length) return [];
  const nomes = citados.map((p) => p.nome).join(', ');
  return [
    {
      texto:
        citados.length === 1
          ? `Anexe a foto de ${nomes} no gerador de IA`
          : `Anexe as fotos de ${nomes} no gerador de IA`,
    },
  ];
}

export function contarCamposPreenchidos(t: TakeState): number {
  const total = t.modo === 'video' ? 7 : 6;
  let ok = 0;
  if (t.cena.trim()) ok += 1;
  if (t.planos.length) ok += 1;
  if (t.lentes.length) ok += 1;
  if (t.luzes.length) ok += 1;
  if (t.looks.length) ok += 1;
  if (t.tiposImagem.length) ok += 1;
  if (t.modo === 'video' && t.sentimentos.length) ok += 1;
  return Math.min(ok, total);
}
