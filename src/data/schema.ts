// Dados estruturados (schema.org) para o Google entender quem é a SER, onde fica e o que oferece.
// Sem nota/estrelas: o Google não aceita avaliações publicadas pela própria empresa sobre ela mesma.
import { WHATSAPP_URL, INSTAGRAM_URL, EMAIL, CNPJ, RAZAO_SOCIAL } from './site';
import { GOOGLE_PERFIL_URL } from './prova-social';
import type { Produto } from './produtos';
import type { Guia } from './guias';

const SITE = 'https://serenergiarenovavel.com.br/';
export const EMPRESA_ID = `${SITE}#empresa`;

// Cidades da Grande Belém atendidas (para o Google ligar a SER a cada uma, não só a "Pará").
const CIDADES = ['Belém', 'Ananindeua', 'Marituba', 'Benevides', 'Santa Bárbara do Pará', 'Santa Izabel do Pará', 'Castanhal'];
const AREA_ATENDIDA = CIDADES.map((name) => ({ '@type': 'City', name, containedInPlace: { '@type': 'State', name: 'Pará' } }));

export function schemaEmpresa(logo: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': EMPRESA_ID,
    name: 'SER Energia Renovável',
    legalName: RAZAO_SOCIAL,
    taxID: CNPJ,
    description: 'Energia solar residencial, comercial e rural em Belém e no Pará: projeto, instalação e homologação.',
    url: SITE,
    logo,
    image: logo,
    telephone: '+55-91-99356-0305',
    email: EMAIL,
    address: {
      '@type': 'PostalAddress',
      // Endereço padrão da SER (o da fachada; esquina com a Tv. Antônio Baena). Igual no Perfil do Google — mudar os dois juntos.
      streetAddress: 'Av. Rômulo Maiorana, 300 – São Brás',
      addressLocality: 'Belém',
      postalCode: '66093-005',
      addressRegion: 'PA',
      addressCountry: 'BR',
    },
    // Mesmo ponto do Perfil da Empresa no Google (Maps).
    geo: { '@type': 'GeoCoordinates', latitude: -1.4443093, longitude: -48.4671139 },
    // Mesmo horário do Perfil da Empresa no Google — mudar os dois juntos.
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '18:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '08:00', closes: '12:00' },
    ],
    areaServed: AREA_ATENDIDA,
    hasMap: GOOGLE_PERFIL_URL,
    sameAs: [INSTAGRAM_URL, GOOGLE_PERFIL_URL],
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', url: WHATSAPP_URL, availableLanguage: 'Portuguese' },
  };
}

export function schemaSolucao(produto: Produto, url: string) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: produto.titulo,
      description: produto.resumo,
      url,
      serviceType: 'Energia solar',
      provider: { '@id': EMPRESA_ID },
      areaServed: AREA_ATENDIDA,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: SITE },
        { '@type': 'ListItem', position: 2, name: produto.titulo, item: url },
      ],
    },
  ];
}

/** Guia (pergunta respondida) ou página de cidade: artigo/serviço ligado à SER + trilha de navegação. */
export function schemaGuia(guia: Guia, url: string) {
  const trilha = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: SITE },
      { '@type': 'ListItem', position: 2, name: guia.rotulo, item: url },
    ],
  };
  if (guia.tipo === 'cidade') {
    return [{
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `Energia solar em ${guia.cidade}`,
      description: guia.descricao,
      url,
      serviceType: 'Instalação de energia solar',
      provider: { '@id': EMPRESA_ID },
      areaServed: { '@type': 'City', name: guia.cidade, containedInPlace: { '@type': 'State', name: 'Pará' } },
    }, trilha];
  }
  return [{
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guia.titulo,
    description: guia.descricao,
    url,
    dateModified: guia.atualizado,
    inLanguage: 'pt-BR',
    author: { '@id': EMPRESA_ID },
    publisher: { '@id': EMPRESA_ID },
  }, trilha];
}
