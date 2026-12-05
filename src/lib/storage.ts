import type { TakeSalvo, TakeState } from './types';
import { TAKE_INICIAL } from './constants';

const KEY_TAKES = 'cine-prompt-studio:takes';
const KEY_ATUAL = 'cine-prompt-studio:atual';

export function carregarAtual(): TakeState | null {
  try {
    const raw = localStorage.getItem(KEY_ATUAL);
    if (!raw) return null;
    return normalizar(JSON.parse(raw) as Partial<TakeState>);
  } catch {
    return null;
  }
}

export function salvarAtual(t: TakeState): void {
  try {
    localStorage.setItem(KEY_ATUAL, JSON.stringify(t));
  } catch {
    // storage indisponível: segue sem persistir
  }
}

export function carregarTakes(): TakeSalvo[] {
  try {
    const raw = localStorage.getItem(KEY_TAKES);
    if (!raw) return [];
    const lista = JSON.parse(raw) as Partial<TakeSalvo>[];
    return lista.map((tk) => ({ ...normalizar(tk), id: tk.id ?? crypto.randomUUID(), salvoEm: tk.salvoEm ?? Date.now() }));
  } catch {
    return [];
  }
}

function normalizar(parcial: Partial<TakeState>): TakeState {
  return { ...TAKE_INICIAL, ...parcial };
}

export function salvarTake(t: TakeState, takes: TakeSalvo[]): TakeSalvo[] {
  const novo: TakeSalvo = {
    ...t,
    id: crypto.randomUUID(),
    salvoEm: Date.now(),
  };
  const lista = [novo, ...takes].slice(0, 20);
  try {
    localStorage.setItem(KEY_TAKES, JSON.stringify(lista));
  } catch {
    // storage indisponível
  }
  return lista;
}

export function removerTake(id: string, takes: TakeSalvo[]): TakeSalvo[] {
  const lista = takes.filter((tk) => tk.id !== id);
  try {
    localStorage.setItem(KEY_TAKES, JSON.stringify(lista));
  } catch {
    // storage indisponível
  }
  return lista;
}
