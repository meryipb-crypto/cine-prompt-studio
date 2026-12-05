import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface Props {
  texto: string;
  className?: string;
  children?: React.ReactNode;
}

export default function BotaoCopiar({ texto, className = '', children }: Props) {
  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    if (!copiado) return;
    const id = setTimeout(() => setCopiado(false), 1800);
    return () => clearTimeout(id);
  }, [copiado]);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto);
    } catch {
      const area = document.createElement('textarea');
      area.value = texto;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
    setCopiado(true);
  }

  return (
    <button
      onClick={copiar}
      className={
        className ||
        'w-full flex items-center justify-center gap-2 rounded-lg bg-neon text-white font-bold py-3.5 px-4 transition-all hover:bg-neon-dim hover:shadow-neon active:scale-[0.98]'
      }
    >
      {copiado ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
      {children ?? (copiado ? 'Copiado!' : 'Copiar prompt')}
    </button>
  );
}
