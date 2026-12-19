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
const PRODIST_3 = { nome: 'ANEEL, PRODIST Módulo 3 (REN 956/2021)', url: 'https://www2.aneel.gov.br/cedoc/aren2021956_prodist_modulo_3_v8.pdf' };
const NOVAS = '2026-12-19';
const TARIFA_BRANCA = { nome: 'ANEEL, perguntas frequentes sobre a Tarifa Branca', url: 'https://www.gov.br/aneel/pt-br/assuntos/tarifas/tarifa-branca/perguntas-frequentes-sobre-tarifa-branca' };
const HORA_CERTA_GD = { nome: 'ANEEL, Tarifa Hora Certa para quem tem geração própria', url: 'https://www.gov.br/aneel/pt-br/assuntos/noticias/2026/como-fica-a-tarifa-hora-certa-para-quem-tem-geracao-propria' };
const HORA_CERTA = { nome: 'ANEEL, o que muda com a Tarifa Hora Certa', url: 'https://www.gov.br/aneel/pt-br/assuntos/noticias/2026/entenda-o-que-muda-na-sua-conta-de-energia-com-a-aprovacao-da-tarifa-hora-certa' };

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

  // 19/12/2026: perguntas com procura no autocompletar do Google e do YouTube (falta de energia, bateria, apartamento).
  {
    slug: 'tarifa-hora-certa-energia-solar',
    tipo: 'pergunta',
    rotulo: 'Tarifa Hora Certa',
    titulo: 'Tarifa Hora Certa: o que muda para quem tem energia solar?',
    tituloSeo: 'Tarifa Hora Certa e energia solar: o que muda | SER',
    descricao: 'A ANEEL aprovou a Tarifa Hora Certa: energia mais cara no começo da noite. Veja quando começa, quem entra e o que muda para quem tem energia solar.',
    chamada: 'A ANEEL aprovou em dezembro de 2026 uma nova forma de cobrar a energia, com preço por horário. Veja o que muda na sua conta e na de quem tem placa solar.',
    resposta: 'A Tarifa Hora Certa, aprovada pela ANEEL em dezembro de 2026, cobra a energia mais cara em três horas seguidas no começo da noite e mais barata no resto do dia e nos fins de semana. A cobrança começa em abril de 2028, por etapas, pelo consumo médio. Para quem tem energia solar, a compensação dos créditos passa a ser feita por horário, e na simulação da ANEEL a maioria das unidades com geração própria que entrarem pagaria mais. A bateria ajuda a evitar isso.',
    secoes: [
      {
        titulo: 'Como funciona',
        paragrafos: [
          'A Hora Certa moderniza a Tarifa Branca. Nos dias úteis, o dia é dividido em três faixas de preço. Os horários e os valores exatos variam de acordo com a distribuidora.',
        ],
        tabela: {
          colunas: ['Faixa', 'Quando', 'Preço'],
          linhas: [
            ['Ponta', 'Três horas seguidas, geralmente no começo da noite', 'O mais caro'],
            ['Intermediário', 'Normalmente uma hora antes e uma hora depois da ponta', 'Intermediário'],
            ['Fora de ponta', 'As demais horas do dia e da noite', 'O mais barato'],
            ['Sábado, domingo e feriado nacional', 'O dia inteiro', 'O mais barato'],
          ],
        },
      },
      {
        titulo: 'Quando começa e quem entra',
        paragrafos: [
          'A cobrança começa em abril de 2028 e entra por etapas, pela média de consumo dos últimos 12 meses:',
        ],
        lista: [
          'Abril de 2028: quem gasta 1.800 kWh por mês ou mais.',
          'Abril de 2029: quem gasta 1.000 kWh por mês ou mais.',
          'Abril de 2031: quem gasta 500 kWh por mês ou mais.',
          'Quem gasta menos de 500 kWh pode aderir por vontade própria.',
          'Ficam de fora as famílias da Tarifa Social e do Desconto Social, a iluminação pública e o pré-pagamento.',
        ],
      },
      {
        titulo: 'Antes de cobrar, a conta avisa',
        paragrafos: [
          'Antes de entrar, o consumidor é avisado pela distribuidora e recebe, por pelo menos três contas, quanto pagaria na Hora Certa, só para informação, sem cobrança.',
          'Durante a transição, quem preferir pode ficar numa tarifa de preço único temporária, de 3,4% a 5,2% mais cara que a convencional, conforme a distribuidora, por até três anos a partir do início de cada etapa.',
        ],
      },
      {
        titulo: 'O que muda para quem tem energia solar',
        paragrafos: [
          'Quem já tem placa solar entra pelas mesmas etapas de consumo. A conta considera a energia recebida da rede antes do abatimento dos créditos; a energia solar usada direto na casa não entra nesse cálculo. Os direitos da Lei 14.300 continuam valendo, mas a compensação dos créditos passa a ser feita por horário.',
          'Quem pedir a ligação de um sistema solar depois que a nova regra valer entra na Hora Certa automaticamente, independentemente do consumo, e sem a opção da tarifa de preço único.',
          'Na simulação da ANEEL para 2028, entre cerca de 730 mil unidades com geração própria que entrariam pelo consumo, aproximadamente 66% teriam aumento na conta, em média de R$ 118 por mês; 24% ficariam iguais e 11% teriam redução.',
        ],
      },
      {
        titulo: 'Por que a bateria resolve',
        paragrafos: [
          'As placas geram de dia, quando a energia vai ser mais barata, e a casa gasta mais no começo da noite, que vai ser o horário mais caro. A bateria guarda a energia do dia e abastece a casa justamente nesse horário.',
          'Para quem não tem placa, a bateria também ajuda: carrega nas horas baratas e abastece a casa nas horas caras. E, de quebra, segura os aparelhos essenciais quando a energia da rua cai.',
        ],
      },
    ],
    faq: [
      { q: 'A Tarifa Hora Certa já está valendo?', a: 'Foi aprovada pela ANEEL em dezembro de 2026. A cobrança começa em abril de 2028, por etapas, para quem gasta mais; antes disso a conta só mostra, para informação, quanto você pagaria.' },
      { q: 'A Tarifa Branca vai acabar?', a: 'A ANEEL diz que a Hora Certa moderniza a Tarifa Branca, mas não divulgou data de fim da Tarifa Branca. Hoje ela continua disponível para quem é atendido em baixa tensão.' },
      { q: 'Minha conta vai ficar mais cara?', a: 'Depende do horário em que você gasta. Na simulação da ANEEL, com os hábitos de consumo atuais, 74% das casas sem geração própria incluídas no estudo teriam redução na conta. Para quem tem placa solar, a tendência é o contrário: a maioria pagaria mais.' },
      { q: 'Instalei energia solar antes de 2023. Muda algo?', a: 'Os direitos da Lei 14.300 são preservados, e quem é da regra antiga (GD I) pode ficar na tarifa de preço único até 31 de dezembro de 2045, segundo a ANEEL.' },
      { q: 'Carregador de carro elétrico em casa me coloca na Hora Certa?', a: 'Não por si só. Segundo a ANEEL, o carregador residencial para uso próprio não leva, sozinho, à entrada automática.' },
    ],
    whatsapp: 'Olá! Quero entender como a Tarifa Hora Certa afeta a minha conta e se a bateria vale a pena.',
    fontes: [HORA_CERTA, HORA_CERTA_GD, LEI_14300],
    atualizado: NOVAS,
  },
  {
    slug: 'energia-solar-funciona-quando-falta-energia',
    tipo: 'pergunta',
    rotulo: 'Falta de energia',
    titulo: 'Energia solar funciona quando falta energia?',
    tituloSeo: 'Energia solar funciona quando falta energia? | SER',
    descricao: 'O sistema solar comum desliga quando a energia da rua cai, por segurança. Veja por que isso acontece e o que mantém a casa ligada: a bateria.',
    chamada: 'Muita gente se surpreende: a energia da rua cai e as placas param junto. Entenda por que e como resolver.',
    resposta: 'O sistema solar comum, ligado à rede da Equatorial, desliga quando a energia da rua cai, mesmo com sol. É uma regra de segurança da ANEEL: o inversor não pode mandar energia para a rede enquanto ela está sem luz, porque um técnico pode estar trabalhando nos fios. Para a casa continuar com luz na queda, o sistema precisa de bateria.',
    secoes: [
      {
        titulo: 'Por que o sistema desliga',
        paragrafos: [
          'As regras da ANEEL para quem gera a própria energia exigem a proteção chamada anti-ilhamento: quando a rede da distribuidora fica sem energia, o sistema tem de se desligar dela. Nos sistemas com inversor, essa proteção já vem dentro do aparelho.',
          'Sem essa proteção, as placas poderiam mandar energia para os fios da rua durante um conserto, com risco para quem está trabalhando. Por isso o inversor comum desliga sozinho e volta a funcionar quando a energia da rua retorna.',
        ],
      },
      {
        titulo: 'O que mantém a casa ligada',
        paragrafos: ['Para ter energia durante a queda, o sistema precisa de três coisas:'],
        lista: [
          'Bateria, que guarda energia para usar quando a rua cair.',
          'Inversor híbrido, que separa a casa da rede na queda e passa a usar as placas e a bateria.',
          'Um circuito com os aparelhos que você escolhe manter ligados, como geladeira, luzes, internet e ventilador.',
        ],
      },
      {
        titulo: 'Quantas baterias eu preciso?',
        paragrafos: [
          'Depende de quanto tempo a energia costuma faltar e do que precisa continuar ligado. Uma geladeira e a internet por algumas horas pedem pouca bateria; ar-condicionado a noite inteira pede bem mais.',
          'Na calculadora de baterias do simulador da SER você marca os aparelhos e o tempo e vê a estimativa na hora.',
        ],
      },
    ],
    faq: [
      { q: 'Se faltar energia de dia, com sol, as placas funcionam?', a: 'No sistema comum, não. Ele desliga junto com a rede, mesmo com sol forte. Só o sistema com bateria e inversor híbrido continua alimentando a casa.' },
      { q: 'Dá para colocar bateria num sistema que já tenho?', a: 'Na maioria dos casos, sim. Pode ser preciso trocar ou acrescentar o inversor. A SER avalia o seu sistema e diz o que muda.' },
      { q: 'A bateria segura a casa inteira?', a: 'Pode, mas costuma sair caro. O mais comum é escolher os aparelhos essenciais e dimensionar a bateria para eles.' },
    ],
    whatsapp: 'Olá! Quero que a minha casa continue com energia quando faltar luz. Como funciona a bateria?',
    fontes: [PRODIST_3],
    atualizado: NOVAS,
  },
  {
    slug: 'energia-solar-com-bateria-como-funciona',
    tipo: 'pergunta',
    rotulo: 'Solar com bateria',
    titulo: 'Energia solar com bateria: como funciona e vale a pena?',
    tituloSeo: 'Energia solar com bateria: como funciona e vale a pena | SER',
    descricao: 'Como o sistema solar com bateria funciona de dia, à noite e na queda de energia, quando vale a pena em Belém e por que bateria de carro não serve.',
    chamada: 'A bateria guarda a energia do sol para usar depois: à noite ou quando a energia da rua cair. Veja como funciona e para quem compensa.',
    resposta: 'No sistema com bateria, as placas abastecem a casa de dia e carregam a bateria; à noite ou numa queda de energia, a casa usa o que ficou guardado. A Lei 14.300 garante a ligação à rede de sistemas com ou sem armazenamento. Vale mais a pena para quem sofre com quedas de energia, precisa manter aparelhos essenciais ligados ou quer usar à noite a energia gerada de dia.',
    secoes: [
      {
        titulo: 'Como funciona ao longo do dia',
        paragrafos: [],
        tabela: {
          colunas: ['Momento', 'O que acontece'],
          linhas: [
            ['Dia, com sol', 'As placas abastecem a casa e carregam a bateria. O que sobra vai para a rede como crédito.'],
            ['Noite', 'A casa usa a energia da bateria e, quando ela acaba, a da rede.'],
            ['Queda de energia', 'O inversor híbrido separa a casa da rede e os aparelhos escolhidos continuam ligados pela bateria.'],
          ],
        },
      },
      {
        titulo: 'O que tem num sistema com bateria',
        paragrafos: [],
        lista: [
          'Placas solares, as mesmas do sistema comum.',
          'Inversor híbrido, que trabalha com a rede e com a bateria ao mesmo tempo.',
          'Bateria estacionária de lítio, feita para carregar e descarregar todos os dias.',
          'Quadro com os circuitos que ficam ligados na queda.',
        ],
      },
      {
        titulo: 'Quando vale a pena',
        paragrafos: [
          'Vale a pena para quem tem quedas de energia frequentes, para quem não pode ficar sem geladeira, internet, câmeras ou aparelho médico, e para comércios que perdem venda quando a luz cai.',
          'Também ajuda na economia: a energia guardada e usada em casa não passa pela rede como crédito, e por isso não entra na cobrança do Fio B prevista na Lei 14.300.',
          'Se a energia quase nunca cai na sua rua e o objetivo é só baixar a conta, o sistema comum continua sendo o de melhor retorno. A SER mostra as duas opções lado a lado no orçamento.',
        ],
      },
      {
        titulo: 'E a bateria de carro?',
        paragrafos: [
          'Bateria de carro é feita para dar partida no motor, não para descarregar todos os dias. Usada num sistema solar, perde a capacidade rápido. Para casa e comércio, o certo é a bateria estacionária, de preferência de lítio.',
        ],
      },
    ],
    faq: [
      { q: 'Com bateria eu fico livre da Equatorial?', a: 'Não é o mais comum. O sistema com bateria continua ligado à rede, que cobre os dias de pouco sol. Ficar totalmente fora da rede (off grid) exige muito mais bateria.' },
      { q: 'Quanto tempo dura a bateria?', a: 'Depende do modelo e de quanto ela é descarregada por dia. O fabricante informa a vida útil em ciclos e a garantia; a SER mostra esses dados no orçamento.' },
      { q: 'Quantas baterias eu preciso?', a: 'Depende dos aparelhos e do tempo sem energia. Use a calculadora de baterias do simulador da SER para ter uma estimativa na hora.' },
    ],
    whatsapp: 'Olá! Quero um orçamento de energia solar com bateria.',
    fontes: [LEI_14300],
    atualizado: NOVAS,
  },
  {
    slug: 'energia-solar-em-apartamento',
    tipo: 'pergunta',
    rotulo: 'Apartamento',
    titulo: 'Dá para ter energia solar em apartamento?',
    tituloSeo: 'Energia solar em apartamento: dá para ter? | SER',
    descricao: 'Sim, mesmo sem telhado próprio: placas em outro imóvel seu, no telhado do prédio ou bateria com Tarifa Branca. Veja como cada caminho funciona.',
    chamada: 'Morar em apartamento não impede de economizar. Há caminhos para quem não tem telhado, e um deles nem precisa de placa.',
    resposta: 'Dá, sim. Quem mora em apartamento pode gerar em outro imóvel seu atendido pela Equatorial e usar os créditos na conta do apartamento, ou participar de um sistema no telhado do próprio prédio, os dois previstos na Lei 14.300/2022. Um terceiro caminho dispensa placas: bateria no apartamento com a Tarifa Branca, carregando nas horas em que a energia é mais barata e usando nas horas mais caras.',
    secoes: [
      {
        titulo: '1. Placas em outro imóvel seu',
        paragrafos: [
          'Se você tem uma casa, um terreno ou um ponto comercial no seu nome, atendido pela mesma distribuidora, as placas podem ficar lá e os créditos abatem a conta do apartamento. A lei chama isso de autoconsumo remoto.',
        ],
      },
      {
        titulo: '2. No telhado do prédio',
        paragrafos: [
          'O condomínio pode instalar um sistema na cobertura e dividir os créditos entre os apartamentos que participarem. A lei trata isso como empreendimento com múltiplas unidades consumidoras. A decisão passa pela assembleia do condomínio.',
        ],
      },
      {
        titulo: '3. Bateria com a Tarifa Branca',
        paragrafos: [
          'A Tarifa Branca é uma opção da conta de luz para quem é atendido em baixa tensão, como a maioria das casas e apartamentos. Nela o preço muda com o horário: a energia fica mais cara em cerca de três horas no começo da noite (a ponta) e na hora antes e depois (o intermediário), e mais barata no resto do dia, da madrugada e o dia inteiro nos fins de semana e feriados.',
          'A bateria aproveita essa diferença: carrega nas horas baratas e abastece o apartamento nas horas caras. Assim, quase toda a energia que você usa é paga pelo preço mais baixo, sem precisar de telhado nem de placa. E, quando a energia da rua cai, a bateria mantém os aparelhos essenciais ligados.',
          'A Tarifa Branca não compensa para quem concentra o consumo no começo da noite e não tem como mudar isso; é justamente esse consumo que a bateria passa a cobrir. A SER compara a sua conta atual com a Tarifa Branca antes de indicar a bateria.',
        ],
      },
      {
        titulo: 'E a Tarifa Hora Certa?',
        paragrafos: [
          'Em dezembro de 2026 a ANEEL aprovou a Tarifa Hora Certa, que moderniza a Tarifa Branca. A cobrança começa em abril de 2028, por etapas: primeiro para quem gasta, em média, 1.800 kWh por mês ou mais; em 2029, 1.000 kWh; em 2031, 500 kWh. Quem gasta menos pode aderir por vontade própria. Famílias da Tarifa Social ficam de fora.',
          'A lógica é a mesma: energia mais cara em três horas seguidas no começo da noite e mais barata no resto do dia e nos fins de semana e feriados. Os horários e os valores exatos são definidos para cada distribuidora. Quem já tiver bateria em casa sai na frente quando a cobrança por horário chegar.',
        ],
      },
    ],
    faq: [
      { q: 'Moro de aluguel. Dá para economizar?', a: 'Sim. A bateria com a Tarifa Branca não precisa de telhado nem de placa, e a troca de tarifa é pedida à Equatorial pelo titular da conta. Combine a instalação com o proprietário.' },
      { q: 'Posso pôr placas na minha varanda?', a: 'Em geral a varanda tem pouco espaço e sombra, e qualquer instalação na fachada depende do condomínio. Para economia de verdade, os caminhos acima rendem mais.' },
      { q: 'Os créditos podem ir para a conta de um parente?', a: 'No autoconsumo remoto, as contas precisam ser do mesmo titular. Para outras pessoas, a lei prevê a geração compartilhada, por consórcio ou cooperativa.' },
      { q: 'A bateria vale a pena só para a tarifa?', a: 'Depende do seu consumo no começo da noite e da diferença de preço entre os horários na Equatorial. A SER faz a conta com a sua fatura antes de indicar.' },
    ],
    whatsapp: 'Olá! Moro em apartamento e quero saber como economizar com energia solar ou bateria.',
    fontes: [LEI_14300, TARIFA_BRANCA, HORA_CERTA],
    atualizado: NOVAS,
  },

  {
    slug: 'energia-solar-funciona-em-dia-nublado-e-chuva',
    tipo: 'pergunta',
    rotulo: 'Chuva e dia nublado',
    titulo: 'Energia solar funciona em dia nublado e de chuva?',
    tituloSeo: 'Energia solar funciona em dia nublado e de chuva? | SER',
    descricao: 'Funciona, gerando menos. Veja por que a chuva de Belém não tira a economia do ano e como os créditos da Lei 14.300 cobrem os meses de inverno.',
    chamada: 'Aqui no Norte chove quase todo dia no inverno. Entenda o que acontece com as placas e por que a conta continua baixa.',
    resposta: 'Funciona, sim. As placas geram com a luz do dia, não com o calor, e continuam gerando com céu nublado, só que menos. Por isso o sistema é dimensionado pela média do ano inteiro, e o que sobra nos meses de sol vira crédito na Equatorial, válido por 60 meses pela Lei 14.300, para abater a conta nos meses de mais chuva.',
    secoes: [
      {
        titulo: 'O que acontece em dia nublado',
        paragrafos: [
          'A placa transforma luz em energia. Com nuvens, chega menos luz e a geração cai; numa chuva forte e escura, cai bastante. Mas ela não para de vez enquanto houver luz do dia, e em Belém a chuva costuma vir em pancadas, com sol antes e depois.',
          'Calor não é o que faz a placa gerar. Pelo contrário: placa muito quente rende um pouco menos, e a chuva ainda ajuda a lavar a poeira.',
        ],
      },
      {
        titulo: 'Por que a conta continua baixa no inverno',
        paragrafos: [
          'O projeto não é feito pelo melhor mês, e sim pela média de geração do ano em Belém. Nos meses de sol forte o sistema gera mais do que a casa usa; esse excedente vai para a rede e vira crédito de energia.',
          'Pela Lei 14.300, os créditos são usados nos meses seguintes, começando pelos mais antigos, e valem por 60 meses. Na prática, o sol do segundo semestre paga parte da conta do inverno amazônico.',
        ],
      },
      {
        titulo: 'E se faltar energia durante a chuva?',
        paragrafos: [
          'Aí a questão não é a chuva, e sim a rede: o sistema comum desliga quando a energia da rua cai. Para continuar com luz, é preciso bateria.',
        ],
      },
    ],
    faq: [
      { q: 'Vale a pena energia solar numa cidade que chove tanto?', a: 'Vale. O cálculo já considera a chuva, porque usa a geração média do ano em Belém. A economia é medida no ano, não num dia de chuva.' },
      { q: 'A chuva estraga as placas?', a: 'Não. As placas são feitas para ficar ao tempo, e a chuva até ajuda a limpar. O que pede atenção é a fixação no telhado e a vedação, que a SER faz no padrão do fabricante.' },
      { q: 'E à noite?', a: 'À noite não há geração. A casa usa a energia da rede, abatida pelos créditos, ou a da bateria, se o sistema tiver uma.' },
    ],
    whatsapp: 'Olá! Quero saber quanto um sistema solar gera aqui em Belém, mesmo com a chuva.',
    fontes: [LEI_14300],
    atualizado: NOVAS,
  },
  {
    slug: 'quem-ja-tem-energia-solar-precisa-de-bateria',
    tipo: 'pergunta',
    rotulo: 'Já tenho solar: e a bateria?',
    titulo: 'Quem já tem energia solar precisa colocar bateria?',
    tituloSeo: 'Já tenho energia solar: preciso de bateria? | SER',
    descricao: 'Não é obrigatório, mas pode compensar: quedas de energia, Fio B e a Tarifa Hora Certa da ANEEL, que deve encarecer o começo da noite. Veja quando vale.',
    chamada: 'O seu sistema solar funciona sem bateria. Mas três mudanças estão fazendo muita gente que já tem placa pensar em colocar uma.',
    resposta: 'Não é obrigatório: o sistema ligado à rede funciona sem bateria. Mas a bateria passa a compensar para quem sofre com quedas de energia, para quem usa muita energia no começo da noite e para quem vai entrar na Tarifa Hora Certa, aprovada pela ANEEL em dezembro de 2026. Na simulação da própria ANEEL, a maioria de quem tem geração própria e entrar na nova tarifa pagaria mais; a bateria ajuda a evitar isso.',
    secoes: [
      {
        titulo: '1. Quedas de energia',
        paragrafos: [
          'Sem bateria, o seu sistema desliga junto com a rua, mesmo com sol. Com bateria e inversor híbrido, a geladeira, as luzes, a internet e o que mais você escolher continuam ligados.',
        ],
      },
      {
        titulo: '2. Fio B',
        paragrafos: [
          'Pela Lei 14.300, quem pediu a ligação depois de 6 de janeiro de 2023 paga uma parte crescente do Fio B sobre a energia que vai para a rede e volta como crédito. A energia guardada na bateria e usada em casa não passa pela rede, então não entra nessa cobrança.',
        ],
      },
      {
        titulo: '3. Tarifa Hora Certa',
        paragrafos: [
          'A ANEEL aprovou em dezembro de 2026 a Tarifa Hora Certa, com energia mais cara em três horas seguidas no começo da noite. Ela entra por etapas a partir de abril de 2028, pelo consumo médio; para quem pedir a geração própria depois da nova regra, a ANEEL prevê a entrada automática, independentemente do consumo. A compensação dos créditos passa a ser feita por horário.',
          'Na simulação da ANEEL para 2028, entre cerca de 730 mil unidades com geração própria que entrariam pela regra do consumo, aproximadamente 66% teriam aumento na conta, em média de R$ 118 por mês. O motivo é simples: as placas geram de dia, e a casa gasta no começo da noite, que vai ser o horário caro. A bateria guarda a energia do dia para esse horário.',
        ],
      },
      {
        titulo: 'Quando ainda não compensa',
        paragrafos: [
          'Se a energia quase nunca cai na sua rua, se o seu consumo no começo da noite é pequeno e se você não vai entrar na Hora Certa tão cedo, o sistema sem bateria continua dando o melhor retorno. A SER faz essa conta com a sua fatura antes de indicar.',
        ],
      },
    ],
    faq: [
      { q: 'Dá para colocar bateria no sistema que eu já tenho?', a: 'Na maioria dos casos, sim. Muitas vezes é preciso trocar ou acrescentar o inversor, que passa a ser híbrido. As placas continuam as mesmas.' },
      { q: 'Instalei antes de 2023. Preciso me preocupar?', a: 'Quem pediu a ligação até 6 de janeiro de 2023 continua com a regra antiga do Fio B até 2045, e a ANEEL diz que esses direitos da Lei 14.300 são preservados na Hora Certa. Para você, a bateria pesa mais pelas quedas de energia e pelo consumo do começo da noite.' },
      { q: 'Quantas baterias eu preciso?', a: 'Depende do que precisa ficar ligado e por quanto tempo. A calculadora de baterias do simulador da SER dá a estimativa na hora.' },
    ],
    whatsapp: 'Olá! Já tenho energia solar e quero saber se vale colocar bateria.',
    fontes: [LEI_14300, HORA_CERTA, HORA_CERTA_GD],
    atualizado: NOVAS,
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
