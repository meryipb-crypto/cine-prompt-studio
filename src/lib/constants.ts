import type { TakeState } from './types';

export const GERADORES = [
  'Seedance 2.5',
  'Kling 2.0',
  'Veo 3',
  'Runway Gen-4',
  'Midjourney v7',
];

export const TELAS = ['16:9', '9:16', '1:1', '4:5', '2.39:1'];
export const RESOLUCOES = ['480p', '720p', '1080p'];

export const EXEMPLOS_CENA = [
  'Uma chef prepara um prato em uma cozinha movimentada ao entardecer',
  'Um corredor atravessa uma ponte deserta no início da manhã',
  'Uma pessoa abre a porta de casa e descobre que não está sozinha',
];

export const IDEIAS_INTERACAO = [
  'Encosta na parede',
  'Corre pelo corredor',
  'Atravessa a multidão',
  'Senta à mesa',
  'Observa pela janela',
  'Empurra a porta',
  'Corre pelas escadas',
  'Espelha no vidro',
];

export const SENTIMENTOS = [
  'Contemplativo',
  'Dramático',
  'Suspense',
  'Ação',
  'Comercial',
  'Documental',
  'Romântico',
  'Humor',
  'Épico',
];

export const TIPOS_IMAGEM = [
  { nome: 'Filme real', desc: 'Fotografia ao vivo' },
  { nome: 'Animação 3D', desc: 'Render estiloso' },
  { nome: 'Anime', desc: 'Cel shading japonês' },
  { nome: 'Stop motion', desc: 'Quadro a quadro' },
  { nome: 'Massinha', desc: 'Plastilina artesanal' },
  { nome: 'Crochê', desc: 'Textura de lã' },
];

export const PLANOS = ['Geral', 'Médio', 'Close-up', 'Ângulo baixo', 'Detalhe produto', 'Sobre o ombro', 'Dois personagens'];

export const LENTES = ['24mm', '35mm', '50mm', '85mm'];
export const ABERTURAS = ['f/1.4', 'f/2', 'f/8'];
export const MOVIMENTOS = ['Estático', 'Aproxima', 'Panorâmica', 'FPV'];

export const LUZES = ['Golden hour', 'Low key', 'Neon noturno', 'Luz natural', 'Lateral', 'Luzes da cena', 'Vela / fogo', 'Luar'];

export const TERMOS_EN: Record<string, string> = {
  'Detalhe produto': 'extreme close-up product detail shot, macro focus',
  'Sobre o ombro': 'over-the-shoulder shot (OTS)',
  'Dois personagens': 'two-shot framing both characters',
  Lateral: 'split side lighting',
  'Luzes da cena': 'practical lighting',
  'Vela / fogo': 'warm flickering candlelight',
  Luar: 'soft cool blue moonlight',
};

export const LOOKS = ['Kodak 500T', 'Preto e branco', 'Cyberpunk', 'Pastel'];

export const VFX = ['Fumaça', 'Chuva', 'Partículas', 'Sem efeitos'];

export const REGRAS_NEGATIVAS = [
  'Sem texto na tela',
  'Sem distorção nas mãos',
  'Sem corte brusco',
  'Sem marca d’água',
  'Sem movimento tremido',
  'Sem rostos deformados',
];

export const DESCRICOES_OPCOES: Record<string, string> = {
  'Detalhe produto': 'Foco extremo no objeto',
  'Sobre o ombro': 'Perspectiva de diálogo',
  'Dois personagens': 'Enquadramento duplo',
  Lateral: 'Metade do rosto na sombra',
  'Luzes da cena': 'Abajur, tela, vela visíveis',
  'Vela / fogo': 'Luz quente e tremida',
  Luar: 'Noite azulada e suave',
};

export const PRESETS: {
  nome: string;
  desc: string;
  valores: Pick<TakeState, 'planos' | 'lentes' | 'aberturas' | 'movimentos' | 'luzes' | 'looks'>;
}[] = [
  {
    nome: 'Diálogo de cinema',
    desc: 'Conversa íntima, foco no rosto',
    valores: {
      planos: ['Close-up'],
      lentes: ['85mm'],
      aberturas: ['f/1.4'],
      movimentos: ['Estático'],
      luzes: ['Low key'],
      looks: ['Kodak 500T'],
    },
  },
  {
    nome: 'Creator falando',
    desc: 'Talking head, vibe de estúdio',
    valores: {
      planos: ['Médio'],
      lentes: ['35mm'],
      aberturas: ['f/2'],
      movimentos: ['Aproxima'],
      luzes: ['Luz natural'],
      looks: ['Pastel'],
    },
  },
  {
    nome: 'Close emocional',
    desc: 'Emoção no olhar, respiração',
    valores: {
      planos: ['Close-up'],
      lentes: ['50mm'],
      aberturas: ['f/1.4'],
      movimentos: ['Aproxima'],
      luzes: ['Golden hour'],
      looks: ['Kodak 500T'],
    },
  },
  {
    nome: 'Entrada do herói',
    desc: 'Chegada épica, silhueta',
    valores: {
      planos: ['Ângulo baixo'],
      lentes: ['24mm'],
      aberturas: ['f/2'],
      movimentos: ['Panorâmica'],
      luzes: ['Low key'],
      looks: ['Cyberpunk'],
    },
  },
  {
    nome: 'Perseguição na mão',
    desc: 'Câmera na mão, energia crua',
    valores: {
      planos: ['Médio'],
      lentes: ['24mm'],
      aberturas: ['f/2'],
      movimentos: ['FPV'],
      luzes: ['Neon noturno'],
      looks: ['Kodak 500T'],
    },
  },
  {
    nome: 'Voo FPV',
    desc: 'Drone ágil atravessando o cenário',
    valores: {
      planos: ['Geral'],
      lentes: ['24mm'],
      aberturas: ['f/8'],
      movimentos: ['FPV'],
      luzes: ['Golden hour'],
      looks: ['Kodak 500T'],
    },
  },
];

export const PRESETS_COMPLETOS: {
  categoria: 'LUGAR' | 'ESTILO';
  nome: string;
  desc: string;
  specs: string[];
  imagem: string;
  paleta: string[];
  paletaNome: string;
  valores: Pick<TakeState, 'cena' | 'planos' | 'lentes' | 'aberturas' | 'movimentos' | 'luzes' | 'looks'>;
}[] = [
  {
    categoria: 'LUGAR',
    nome: 'Abertura épica',
    desc: 'Drone revela a paisagem no pôr do sol.',
    specs: ['Drone cinema · 24 mm · f/8', 'Grande plano geral · Voo', 'Golden hour'],
    imagem:
      'https://images.pexels.com/photos/13033429/pexels-photo-13033429.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    paleta: ['#E8A44C', '#C4652F', '#6E3A1E', '#2B160C'],
    paletaNome: 'Areia épica',
    valores: {
      cena: 'Um drone sobrevoa a paisagem no pôr do sol, revelando o horizonte',
      planos: ['Geral'],
      lentes: ['24mm'],
      aberturas: ['f/8'],
      movimentos: ['FPV'],
      luzes: ['Golden hour'],
      looks: ['Kodak 500T'],
    },
  },
  {
    categoria: 'LUGAR',
    nome: 'Rua noir molhada',
    desc: 'Noite, chão espelhado e silhueta.',
    specs: ['Sony Venice 2 · 35 mm · f/2.8', 'Plano geral · Aproxima', 'Contraluz · Luzes da cena'],
    imagem:
      'https://images.pexels.com/photos/10493305/pexels-photo-10493305.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    paleta: ['#1B2733', '#2E4759', '#5C7A8A', '#C9D6DC'],
    paletaNome: 'Kodak 500T',
    valores: {
      cena: 'Uma silhueta atravessa uma rua molhada à noite, com o chão espelhando as luzes da cidade',
      planos: ['Geral'],
      lentes: ['35mm'],
      aberturas: ['f/2'],
      movimentos: ['Aproxima'],
      luzes: ['Neon noturno'],
      looks: ['Kodak 500T'],
    },
  },
  {
    categoria: 'ESTILO',
    nome: 'Suspense / terror',
    desc: 'Corredor escuro, câmera que se aproxima.',
    specs: ['Sony Venice 2 · 24 mm · f/2', 'Plano geral · Aproxima', 'Low key · Luzes da cena'],
    imagem:
      'https://images.pexels.com/photos/6310421/pexels-photo-6310421.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    paleta: ['#0B0B0B', '#1C1C1F', '#3A2F2F', '#5C4A3F'],
    paletaNome: 'Pretos densos',
    valores: {
      cena: 'A câmera se aproxima lentamente pelo corredor escuro, revelando o que está ao fundo',
      planos: ['Geral'],
      lentes: ['24mm'],
      aberturas: ['f/2'],
      movimentos: ['Aproxima'],
      luzes: ['Low key'],
      looks: ['Preto e branco'],
    },
  },
];

export const TAKE_INICIAL: TakeState = {
  titulo: 'TAKE 01',
  modo: 'video',
  gerador: GERADORES[0],
  tela: '16:9',
  tempo: 8,
  resolucao: '1080p',

  cena: '',
  onde: '',
  interacao: [],
  interacaoExtra: '',
  preset: null,
  sentimentos: [],
  tiposImagem: ['Filme real'],

  planos: [],
  lentes: ['35mm'],
  aberturas: ['f/2'],
  movimentos: ['Estático'],
  luzes: [],
  looks: [],
  vfx: ['Sem efeitos'],

  fala: '',
  regrasNegativas: [],

  personagemNome: '',
  personagemDescricao: '',
};
