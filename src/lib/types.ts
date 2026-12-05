export type Modo = 'video' | 'foto';
export type FormatoPrompt = 'estruturado' | 'corrido' | 'json';
export type Idioma = 'EN' | 'PT';

export interface TakeState {
  titulo: string;
  modo: Modo;
  gerador: string;
  tela: string;
  tempo: number;
  resolucao: string;

  cena: string;
  onde: string;
  interacao: string[];
  interacaoExtra: string;
  preset: string | null;
  sentimentos: string[];
  tiposImagem: string[];

  planos: string[];
  lentes: string[];
  aberturas: string[];
  movimentos: string[];
  luzes: string[];
  looks: string[];
  vfx: string[];

  fala: string;
  regrasNegativas: string[];

  personagemNome: string;
  personagemDescricao: string;
}

export interface TakeSalvo extends TakeState {
  id: string;
  salvoEm: number;
}
