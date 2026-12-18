// Calculadora de baterias do site: mesma conta do SER Hub (ser-hub-v2/apps/web/src/lib/baterias.ts).
// Se mudar um número lá, mude aqui também.
// consumo × 1,2 (perdas) ÷ 0,8 (descarga útil) ÷ 5 kWh por bateria, arredondando para cima.
export const KWH_POR_BATERIA = 5;
export const FATOR_SEGURANCA = 1.2;
export const DESCARGA_UTIL = 0.8;

export const AUTONOMIAS: { horas: number; rotulo: string }[] = [
  { horas: 2, rotulo: 'Proteção básica' },
  { horas: 4, rotulo: 'Uso diurno' },
  { horas: 6, rotulo: 'Noite parcial' },
  { horas: 8, rotulo: 'Noite completa' },
  { horas: 12, rotulo: '12 horas' },
  { horas: 24, rotulo: 'Dia completo' },
];
export const AUTONOMIA_PADRAO = 6;

// horas: não entra mais na conta (17/12/2026). Cada aparelho marcado fica ligado pelo tempo escolhido em "Quanto tempo sem energia?", igual ao SER Hub.
export const APARELHOS: { icone: string; nome: string; potencia: number; qtd: number; horas: number }[] = [
  { icone: '❄️', nome: 'Geladeira comum', potencia: 150, qtd: 1, horas: 6 },
  { icone: '🧊', nome: 'Geladeira duplex / frost-free', potencia: 200, qtd: 1, horas: 6 },
  { icone: '💡', nome: 'Iluminação LED (10 pontos)', potencia: 100, qtd: 1, horas: 6 },
  { icone: '📶', nome: 'Roteador / Internet', potencia: 20, qtd: 1, horas: 6 },
  { icone: '🌀', nome: 'Ventilador de teto', potencia: 70, qtd: 2, horas: 6 },
  { icone: '📺', nome: 'Televisão 50"', potencia: 150, qtd: 1, horas: 4 },
  { icone: '💻', nome: 'Computador / Monitor', potencia: 200, qtd: 1, horas: 4 },
  { icone: '🌡️', nome: 'Ar-condicionado 9.000 BTU', potencia: 700, qtd: 1, horas: 4 },
  { icone: '🌡️', nome: 'Ar-condicionado 12.000 BTU', potencia: 1100, qtd: 1, horas: 4 },
  { icone: '🌡️', nome: 'Ar-condicionado 18.000 BTU', potencia: 1600, qtd: 1, horas: 4 }, // só no site por enquanto (não existe no Hub)
  { icone: '🚿', nome: "Bomba d'água", potencia: 500, qtd: 1, horas: 2 },
  { icone: '📹', nome: 'Câmeras / CFTV', potencia: 80, qtd: 1, horas: 6 },
  { icone: '🩺', nome: 'Aparelho médico (CPAP)', potencia: 50, qtd: 1, horas: 6 },
];

/** Endereço que grava o pedido de orçamento da calculadora como lead no SER Hub (rota pública /publico/site-lead-bateria). */
export const LEAD_BATERIA_ENDPOINT =
  import.meta.env.PUBLIC_LEAD_BATERIA_ENDPOINT ?? 'https://api.serenergiarenovavel.com.br/publico/site-lead-bateria';
