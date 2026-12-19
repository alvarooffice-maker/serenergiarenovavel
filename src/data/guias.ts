// Guias: respostas às perguntas que o Google mostra em "As pessoas também perguntam" para energia solar em Belém,
// e páginas por cidade da Grande Belém. Cada entrada gera /energia-solar/<slug>/ (e entra sozinha no sitemap).
// Números só com fonte (lista `fontes`); conferir e atualizar `atualizado` quando a tarifa ou a lei mudarem.
import type { Pergunta } from './produtos';

export interface Secao {
  titulo: string;
  paragrafos: string[];
  lista?: string[];
  tabela?: { colunas: string[]; linhas: string[][] };
}
export interface Guia {
  slug: string;
  tipo: 'pergunta' | 'cidade';
  /** Nome curto (botões, trilha). */
  rotulo: string;
  /** Título da página (h1). */
  titulo: string;
  /** <title> para o Google (até ~60 caracteres). */
  tituloSeo: string;
  /** Descrição para o Google (até ~155 caracteres). */
  descricao: string;
  chamada: string;
  /** Resposta direta em 2–3 frases (o Google costuma usar como trecho em destaque). */
  resposta?: string;
  secoes: Secao[];
  faq: Pergunta[];
  whatsapp: string;
  cidade?: string;
  fontes?: { nome: string; url: string }[];
  /** AAAA-MM-DD */
  atualizado: string;
}

const LEI_14300 = { nome: 'Lei 14.300/2022', url: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/l14300.htm' };
const ANEEL_TARIFAS = { nome: 'ANEEL, tarifas das distribuidoras', url: 'https://dadosabertos.aneel.gov.br/dataset/tarifas-distribuidoras-energia-eletrica' };
const REAJUSTE_2026 = { nome: 'O Liberal, reajuste de 2026', url: 'https://www.oliberal.com/economia/aneel-aprova-reajuste-medio-de-6-94-na-conta-de-luz-do-para-1.1169591' };
const GREENER = { nome: 'Greener via pv magazine (1º semestre de 2026)', url: 'https://www.pv-magazine.com/2026/09/26/pv-system-costs-increase-7-percent-brazil-h1/' };
const REN_1000 = { nome: 'Resolução ANEEL 1.000/2021', url: 'https://www2.aneel.gov.br/cedoc/ren20211000.html' };
const ATUALIZADO = '2026-11-08';

// Tarifa residencial (B1) da Equatorial Pará, REH ANEEL 3.608/2026: TUSD R$ 754,30/MWh + TE R$ 288,92/MWh, sem impostos.
const CONTA_IMPOSTOS = 'cerca de R$ 1,36 a R$ 1,41 por kWh com ICMS, PIS e COFINS (aproximado, sem bandeira e sem iluminação pública)';

const PERGUNTAS: Guia[] = [
  {
    slug: 'taxacao-energia-solar-2026',
    tipo: 'pergunta',
    rotulo: 'Taxação em 2026',
    titulo: 'A energia solar vai ser taxada em 2026?',
    tituloSeo: 'Taxação da energia solar em 2026: o que muda | SER',
    descricao: 'O que a Lei 14.300 diz sobre o Fio B em 2026, quem continua isento até 2045 e por que ainda compensa instalar energia solar em Belém.',
    chamada: 'Não existe um imposto novo sobre o sol. O que existe é uma cobrança gradual pelo uso da rede, prevista desde 2022. Entenda em 2 minutos.',
    resposta: 'Em 2026, quem instala energia solar paga 60% do chamado "Fio B" sobre a energia que injeta na rede e usa depois como crédito. Isso está na Lei 14.300/2022 e não é um imposto sobre a geração: a energia que você consome na hora em que gera continua sem essa cobrança. Quem já tinha sistema (ou pediu a ligação até 6 de janeiro de 2023) segue isento até o fim de 2045.',
    secoes: [
      {
        titulo: 'O que é o Fio B',
        paragrafos: [
          'A conta de luz tem duas partes: a energia (TE) e o uso da rede da distribuidora (TUSD). O Fio B é a parte da TUSD que paga a rede de distribuição da Equatorial.',
          'Quando o seu sistema gera mais do que a casa consome naquela hora, o excedente vai para a rede e volta como crédito em kWh. Antes da lei, esse crédito abatia a conta inteira. Agora, sobre a energia compensada com crédito, uma parte do Fio B passa a ser cobrada, de forma escalonada.',
        ],
      },
      {
        titulo: 'O cronograma da lei',
        paragrafos: ['Para sistemas que pediram a ligação depois de 6 de janeiro de 2023, a parcela do Fio B cobrada sobre a energia compensada é:'],
        tabela: {
          colunas: ['Ano', 'Parcela do Fio B'],
          linhas: [['2023', '15%'], ['2024', '30%'], ['2025', '45%'], ['2026', '60%'], ['2027', '75%'], ['2028', '90%'], ['2029 em diante', 'regra a ser definida pela ANEEL']],
        },
      },
      {
        titulo: 'O que está em discussão',
        paragrafos: [
          'A ANEEL está estudando como calcular os custos e os benefícios da geração distribuída para a regra que vale a partir de 2029; a conclusão é prevista para 2027. No Congresso, o PL 1.438/2026 propõe acabar com a cobrança do Fio B sobre a geração distribuída, mas ainda não foi aprovado.',
          'Até que algo mude, vale o cronograma da Lei 14.300. A reforma do setor elétrico de 2025 (Lei 15.269) manteve os direitos de quem já gera.',
        ],
      },
      {
        titulo: 'Ainda compensa?',
        paragrafos: [
          'Sim, na maioria dos casos. O Fio B é só uma parte da tarifa, e a cobrança vale apenas para a energia que passa pela rede como crédito. A energia consumida na hora em que é gerada (ar-condicionado e geladeira durante o dia, por exemplo) não é afetada.',
          'Ao mesmo tempo, a conta de luz segue subindo: em 2026 a tarifa residencial da Equatorial Pará teve reajuste de 6,70%. Um bom projeto considera o seu horário de consumo para gerar mais do que você usa de dia e reduzir o impacto do Fio B.',
        ],
      },
    ],
    faq: [
      { q: 'Quem instalou antes de 2023 vai pagar o Fio B?', a: 'Não. Sistemas que já existiam ou que pediram a ligação até 6 de janeiro de 2023 continuam com a regra antiga até 31 de dezembro de 2045, inclusive se trocarem de dono.' },
      { q: 'A taxação acaba com a economia?', a: 'Não. Ela reduz um pouco a economia sobre a energia compensada com créditos. A maior parte da conta continua sendo abatida, e quem consome energia durante o dia sente menos o efeito.' },
      { q: 'Vale esperar para ver se a lei muda?', a: 'Cada ano de espera é mais um ano pagando a conta cheia. Como a cobrança é gradual e as tarifas sobem todo ano, instalar antes costuma compensar. Na proposta, a SER mostra a economia já com o Fio B do ano.' },
    ],
    whatsapp: 'Olá! Vi a página sobre a taxação de 2026 e quero saber quanto eu economizaria com energia solar.',
    fontes: [LEI_14300, REAJUSTE_2026, { nome: 'Canal Solar, PL 1.438/2026', url: 'https://canalsolar.com.br/projeto-de-lei-fio-b-sobre-gd/' }],
    atualizado: ATUALIZADO,
  },
  {
    slug: 'quanto-custa-energia-solar-em-belem',
    tipo: 'pergunta',
    rotulo: 'Quanto custa',
    titulo: 'Quanto custa instalar energia solar em Belém?',
    tituloSeo: 'Quanto custa energia solar em Belém em 2026 | SER',
    descricao: 'Preço médio de energia solar em Belém em 2026: R$ 3.469 por kWp na SER, faixas por tamanho de sistema e quanto você economiza na conta da Equatorial.',
    chamada: 'O preço depende do tamanho do sistema, que depende da sua conta de luz. Veja como funciona a conta e peça um orçamento exato, sem custo.',
    resposta: 'Na SER, em 2026, o sistema completo instalado saiu em média por R$ 3.469 por kWp (60 contratos), com projeto, instalação e homologação inclusos. Uma casa típica, com sistema de 4 a 7 kWp, fica em torno de R$ 19 mil. O valor exato depende da sua conta de luz e do telhado, e o orçamento é grátis.',
    secoes: [
      {
        titulo: 'O que define o preço',
        paragrafos: ['O valor final de um sistema fotovoltaico depende principalmente de:'],
        lista: [
          'Consumo médio em kWh (está na sua conta da Equatorial): define quantas placas são necessárias.',
          'Tipo de telhado e estrutura: cerâmica, fibrocimento, metálico ou laje mudam o material e a mão de obra.',
          'Marca e potência das placas e do inversor.',
          'Rede da casa: monofásica, bifásica ou trifásica, e se precisa de aumento de carga.',
          'Baterias, se você quiser energia durante as quedas de luz (opcional).',
        ],
      },
      {
        titulo: 'Quanto custou na SER em 2026',
        paragrafos: ['Média dos contratos assinados com a SER em 2026, sistema completo instalado (placas, inversor, estrutura, projeto e homologação na Equatorial), sem baterias:'],
        tabela: {
          colunas: ['Tamanho do sistema', 'Tamanho médio', 'Preço médio'],
          linhas: [
            ['até 4 kWp', '3,0 kWp', 'cerca de R$ 10 mil'],
            ['de 4 a 7 kWp', '5,3 kWp', 'cerca de R$ 19 mil'],
            ['de 7 a 12 kWp', '8,6 kWp', 'cerca de R$ 30 mil'],
            ['acima de 12 kWp', '16 kWp', 'cerca de R$ 47 mil'],
          ],
        },
      },
      {
        titulo: 'E no resto do Brasil?',
        paragrafos: ['O levantamento da Greener, que acompanha os preços de mercado, mostrou no 1º semestre de 2026 o sistema completo entre cerca de R$ 3,62 por watt (sistemas de 2 kWp) e R$ 2,02 por watt (30 a 50 kWp): quanto maior o sistema, menor o preço por watt. Os preços subiram cerca de 7% no semestre.'],
      },
      {
        titulo: 'Quanto você deixa de pagar',
        paragrafos: [
          `A tarifa residencial da Equatorial Pará em vigor desde setembro de 2026 é de R$ 1,04 por kWh sem impostos, ou ${CONTA_IMPOSTOS}.`,
          'Na prática, uma casa que consome 400 kWh por mês paga perto de R$ 550 só de energia. Um sistema bem dimensionado pode reduzir a conta em até 85%, ficando a taxa mínima, a iluminação pública e a parcela do Fio B.',
          'Com financiamento, em muitos casos a parcela fica próxima do valor que você economiza na conta.',
        ],
      },
    ],
    faq: [
      { q: 'O orçamento da SER é pago?', a: 'Não. Com a sua conta de luz, a SER calcula o sistema, a economia e o retorno do investimento sem custo.' },
      { q: 'Em quanto tempo o sistema se paga?', a: 'Depende do consumo e do preço do sistema. A proposta da SER mostra o retorno calculado com a tarifa atual da Equatorial e a parcela do Fio B do ano.' },
      { q: 'Dá para financiar?', a: 'Sim. Há linhas de crédito para energia solar para pessoa física, empresa e produtor rural, em bancos e cooperativas.' },
    ],
    whatsapp: 'Olá! Quero um orçamento de energia solar. Posso mandar a minha conta de luz?',
    fontes: [{ nome: 'contratos assinados com a SER em 2026 (60)', url: 'https://serenergiarenovavel.com.br/' }, GREENER, ANEEL_TARIFAS, REAJUSTE_2026],
    atualizado: ATUALIZADO,
  },
  {
    slug: 'vale-a-pena-energia-solar-em-belem',
    tipo: 'pergunta',
    rotulo: 'Vale a pena?',
    titulo: 'Energia solar vale a pena em Belém?',
    tituloSeo: 'Energia solar vale a pena em Belém? | SER Energia',
    descricao: 'Sol o ano inteiro, tarifa da Equatorial subindo e créditos que duram 5 anos: veja quando a energia solar compensa em Belém e quando não compensa.',
    chamada: 'Para quem tem conta de luz alta e telhado disponível, sim. Mas não para todo mundo, e a gente explica a diferença.',
    resposta: 'Na maioria das casas e empresas com conta acima de R$ 300 por mês, sim. Belém tem sol forte o ano inteiro, mesmo no período chuvoso, e a tarifa residencial da Equatorial Pará subiu 6,70% em 2026. O sistema reduz a conta em até 85% e se paga em alguns anos, continuando a gerar por mais de 25.',
    secoes: [
      {
        titulo: 'Por que compensa em Belém',
        paragrafos: [],
        lista: [
          'Sol forte o ano inteiro: estudos com dados do CRESESB indicam cerca de 5 kWh por m² por dia em Belém. Nos meses de chuva a geração cai, e os créditos dos meses de sol cobrem a diferença.',
          'Tarifa alta e subindo: a energia residencial da Equatorial Pará foi de R$ 0,98 para R$ 1,04 por kWh (sem impostos) no reajuste de setembro de 2026.',
          'Créditos que duram 5 anos: o que sobra num mês vira crédito para os seguintes.',
          'Ar-condicionado: o calor de Belém concentra o consumo durante o dia, justamente quando as placas geram mais.',
        ],
      },
      {
        titulo: 'Quando não compensa',
        paragrafos: ['A SER prefere dizer não a vender um sistema que não faz sentido. Normalmente não vale a pena quando:'],
        lista: [
          'A conta é muito baixa (perto da taxa mínima).',
          'O telhado fica na sombra de prédios ou árvores a maior parte do dia.',
          'O imóvel é alugado por pouco tempo e não dá para levar o sistema. Nesse caso, a assinatura solar pode ser a saída.',
        ],
      },
    ],
    faq: [
      { q: 'E no inverno amazônico, com tanta chuva?', a: 'As placas geram menos, mas continuam gerando com céu nublado. O sistema é dimensionado pela média do ano, e o excedente dos meses de sol vira crédito.' },
      { q: 'A maresia ou o calor estragam as placas?', a: 'Os equipamentos são feitos para o tempo aberto e têm garantia do fabricante. A limpeza periódica mantém a geração.' },
      { q: 'Moro em apartamento. Tenho opção?', a: 'Sim: a assinatura solar dá desconto na conta sem instalar nada, e também é possível instalar em outro imóvel seu e usar os créditos no apartamento.' },
    ],
    whatsapp: 'Olá! Quero saber se energia solar vale a pena para a minha casa.',
    fontes: [ANEEL_TARIFAS, REAJUSTE_2026, { nome: 'UFRA, irradiação em Belém (dados CRESESB)', url: 'https://bdta.ufra.edu.br/jspui/handle/123456789/2316' }, LEI_14300],
    atualizado: ATUALIZADO,
  },
  {
    slug: 'homologacao-equatorial-para',
    tipo: 'pergunta',
    rotulo: 'Homologação Equatorial',
    titulo: 'Quanto tempo leva a homologação na Equatorial Pará?',
    tituloSeo: 'Homologação na Equatorial Pará: prazos e etapas | SER',
    descricao: 'A Equatorial tem até 15 dias para responder e até 5 dias úteis para a vistoria. Veja as etapas da homologação solar no Pará e o que costuma atrasar.',
    chamada: 'A homologação é a aprovação do seu sistema pela Equatorial. Veja as etapas, os prazos que a ANEEL dá à distribuidora e o que costuma atrasar.',
    resposta: 'Pelas regras da ANEEL (Resolução 1.000/2021), para sistemas residenciais sem necessidade de obra na rede, a Equatorial tem até 15 dias para responder ao pedido de conexão e até 5 dias úteis para fazer a vistoria e trocar o medidor depois que tudo é aprovado. Na prática, o tempo total depende da documentação e de exigências da distribuidora; a SER cuida de todo o processo.',
    secoes: [
      {
        titulo: 'As etapas',
        paragrafos: [],
        tabela: {
          colunas: ['Etapa', 'Quem faz', 'Prazo da regra (residencial sem obra)'],
          linhas: [
            ['Projeto elétrico e documentos (ART/TRT)', 'SER', 'antes do pedido'],
            ['Pedido de conexão à Equatorial', 'SER', '—'],
            ['Resposta da Equatorial (orçamento de conexão)', 'Equatorial', 'até 15 dias (30 se precisar de obra)'],
            ['Envio dos contratos', 'Equatorial', 'até 5 dias úteis'],
            ['Instalação do sistema', 'SER', 'conforme a agenda combinada'],
            ['Vistoria e troca do medidor', 'Equatorial', 'até 5 dias úteis'],
          ],
        },
      },
      {
        titulo: 'O que costuma atrasar',
        paragrafos: [],
        lista: [
          'Documentos com nome ou endereço diferente da conta de luz.',
          'Necessidade de aumento de carga ou de obra na rede.',
          'Exigências da distribuidora no projeto (a SER responde e reenvia).',
          'Fila de vistorias em períodos de muita demanda.',
        ],
      },
      {
        titulo: 'O que a SER faz',
        paragrafos: [
          'A SER prepara o projeto, a ART/TRT e todo o pedido, acompanha cada etapa no sistema da Equatorial e avisa você pelo WhatsApp quando o sistema é aprovado e ligado. A economia começa depois da troca do medidor.',
        ],
      },
    ],
    faq: [
      { q: 'Posso ligar o sistema antes da homologação?', a: 'Não. O sistema só pode ser ligado à rede depois da aprovação e da troca do medidor pela Equatorial. Ligar antes é irregular e perigoso.' },
      { q: 'Preciso ir à Equatorial?', a: 'Não. A SER faz o pedido e acompanha tudo. Você só assina os documentos.' },
      { q: 'E se a Equatorial atrasar?', a: 'Os prazos são da regra da ANEEL. Quando há atraso, a SER cobra a distribuidora e, se for preciso, registra reclamação na ouvidoria.' },
    ],
    whatsapp: 'Olá! Tenho dúvidas sobre a homologação de energia solar na Equatorial.',
    fontes: [REN_1000],
    atualizado: ATUALIZADO,
  },
];

// Páginas por cidade: sem números inventados; o que vale para toda a Grande Belém (mesma distribuidora, mesma tarifa).
function cidade(slug: string, nome: string, chamada: string, extra: string): Guia {
  return {
    slug, tipo: 'cidade', cidade: nome, rotulo: nome,
    titulo: `Energia solar em ${nome}`,
    tituloSeo: `Energia solar em ${nome} | SER Energia Renovável`,
    descricao: `Projeto, instalação e homologação de energia solar em ${nome} (PA) com a SER: visita técnica, orçamento grátis e economia de até 85% na conta da Equatorial.`,
    chamada,
    secoes: [
      {
        titulo: `Energia solar em ${nome} com a SER`,
        paragrafos: [
          `A SER Energia Renovável instala sistemas de energia solar em ${nome} para casas, comércios, empresas e propriedades rurais. Cuidamos de tudo: visita técnica, projeto, instalação e a homologação junto à Equatorial Pará.`,
          extra,
        ],
      },
      {
        titulo: 'Quanto você pode economizar',
        paragrafos: [
          `${nome} é atendida pela Equatorial Pará, com a mesma tarifa de Belém: R$ 1,04 por kWh sem impostos, ou ${CONTA_IMPOSTOS}. Um sistema bem dimensionado reduz a conta em até 85%.`,
          'Mande a sua conta de luz pelo WhatsApp e a SER calcula, sem custo, o sistema ideal, a economia e o retorno do investimento.',
        ],
      },
      {
        titulo: 'Como funciona',
        paragrafos: [],
        lista: [
          'Você manda a conta de luz e a SER faz a simulação.',
          'Visita técnica para ver o telhado e a rede elétrica.',
          'Proposta com o sistema, a economia e as opções de pagamento ou financiamento.',
          'Instalação pela equipe da SER.',
          'Homologação na Equatorial e troca do medidor. A partir daí, a economia começa.',
        ],
      },
    ],
    faq: [
      { q: `A SER faz visita técnica em ${nome}?`, a: `Sim. A SER atende ${nome} e toda a Grande Belém. A visita é agendada pelo WhatsApp.` },
      { q: 'Quanto tempo leva da assinatura até a economia?', a: 'Depende da instalação e principalmente da homologação na Equatorial. A SER acompanha todas as etapas e avisa você quando o sistema for ligado.' },
      { q: 'Tem manutenção depois?', a: 'Sim. A SER faz o pós-venda, com acompanhamento da geração e limpeza das placas.' },
    ],
    whatsapp: `Olá! Moro em ${nome} e quero um orçamento de energia solar.`,
    fontes: [ANEEL_TARIFAS, REAJUSTE_2026],
    atualizado: ATUALIZADO,
  };
}

const CIDADES: Guia[] = [
  cidade('belem', 'Belém', 'Projeto, instalação e homologação de energia solar em Belém, com sede em São Brás e atendimento em todos os bairros.',
    'A sede da SER fica em São Brás, o que facilita a visita técnica e o atendimento pós-venda em qualquer bairro da capital.'),
  cidade('ananindeua', 'Ananindeua', 'Energia solar em Ananindeua com quem é daqui: visita técnica, projeto, instalação e homologação na Equatorial.',
    'Ananindeua está a poucos minutos da sede da SER, em São Brás, então a visita técnica e o pós-venda são rápidos.'),
  cidade('marituba', 'Marituba', 'Energia solar em Marituba para casas, comércios e sítios, com projeto, instalação e homologação inclusos.',
    'Em Marituba atendemos casas, comércios e também chácaras e sítios, onde a energia solar ajuda a reduzir o custo de bombas e irrigação.'),
  cidade('benevides', 'Benevides', 'Energia solar em Benevides e região, para casas, empresas e propriedades rurais.',
    'Em Benevides atendemos casas e empresas e também propriedades rurais, onde o sistema pode alimentar bombas, irrigação e câmaras frias.'),
];

export const GUIAS: Guia[] = [...PERGUNTAS, ...CIDADES];
