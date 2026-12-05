export interface Personagem {
  id: string;
  nome: string;
  descricao: string;
  foto?: string;
}

const KEY = 'cine-prompt-studio:personagens';

export function carregarPersonagens(): Personagem[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Personagem[]) : [];
  } catch {
    return [];
  }
}

export function salvarPersonagens(lista: Personagem[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(lista.slice(0, 30)));
  } catch {
    // storage cheio/indisponível: segue sem persistir
  }
}

export async function arquivoParaMiniatura(file: File): Promise<string | null> {
  try {
    const bitmap = await createImageBitmap(file);
    const lado = 240;
    const escala = Math.min(1, lado / Math.max(bitmap.width, bitmap.height));
    const w = Math.round(bitmap.width * escala);
    const h = Math.round(bitmap.height * escala);
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.drawImage(bitmap, 0, 0, w, h);
    return canvas.toDataURL('image/jpeg', 0.75);
  } catch {
    return null;
  }
}
