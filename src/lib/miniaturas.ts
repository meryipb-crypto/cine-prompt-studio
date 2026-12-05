const P = (id: string) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&h=350&w=530`;

export interface Miniatura {
  img: string;
  desc: string;
}

export const MINIATURAS: Record<string, Miniatura> = {
  Geral: { img: P('34453111'), desc: 'Vale aéreo ao amanhecer' },
  Médio: { img: P('8685065'), desc: 'Retrato de corpo médio' },
  'Close-up': { img: P('35659475'), desc: 'Rosto em preto e branco' },
  'Ângulo baixo': { img: P('17741066'), desc: 'Arranha-céu visto de baixo' },
  'Detalhe produto': { img: P('12058988'), desc: 'Macro de câmera antiga' },
  'Sobre o ombro': { img: P('5833335'), desc: 'Visão por trás em conversa' },
  'Dois personagens': { img: P('6883797'), desc: 'Dois rostos em diálogo' },
  'Golden hour': { img: P('31723396'), desc: 'Luz quente de fim de tarde' },
  'Low key': { img: P('9441547'), desc: 'Retrato em sombras densas' },
  'Neon noturno': { img: P('10416616'), desc: 'Letreiros acesos na noite' },
  'Luz natural': { img: P('39126643'), desc: 'Silhueta junto à janela' },
  Lateral: { img: P('27525220'), desc: 'Metade do rosto na sombra' },
  'Luzes da cena': { img: P('698921'), desc: 'Lanterna quente no quadro' },
  'Vela / fogo': { img: P('2019814'), desc: 'Chamas tremulando no escuro' },
  Luar: { img: P('10884817'), desc: 'Lua entre nuvens azuis' },
  'Kodak 500T': { img: P('17775539'), desc: 'Rolo de filme analógico' },
  'Preto e branco': { img: P('32933048'), desc: 'Rua em preto e branco' },
  Cyberpunk: { img: P('17195067'), desc: 'Beco de neon futurista' },
  Pastel: { img: P('1037995'), desc: 'Composição em tons pastel' },
  Fumaça: { img: P('11470274'), desc: 'Silhueta envolta em fumaça' },
  Chuva: { img: P('13568432'), desc: 'Gotas no vidro à noite' },
  Partículas: { img: P('9665187'), desc: 'Poeira flutuando na luz' },
  'Filme real': { img: P('28825865'), desc: 'Cena ao vivo na rua' },
  'Animação 3D': { img: P('29450016'), desc: 'Formas 3D luminosas' },
  Anime: { img: P('26828709'), desc: 'Estampa estilo mangá' },
  'Stop motion': { img: P('9643191'), desc: 'Bonecos quadro a quadro' },
  Massinha: { img: P('6714309'), desc: 'Escultura de argila' },
  Crochê: { img: P('4601228'), desc: 'Lã e agulha de crochê' },
};
