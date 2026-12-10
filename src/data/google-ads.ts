// Medição do Google Ads (conversões). Vazio = DESLIGADO: nenhum código do Google entra no site.
// Para ligar: copiar do Google Ads (Metas > Conversões > Configurar tag > "Usar o Google Tag Manager" ou "Instalar a tag você mesmo").
export const GOOGLE_ADS = {
  id: 'AW-18627124238', // conta de administrador "Álvaro – Empresas" (632-644-6409), conversões criadas em 10/12/2026
  conversoes: {
    // rótulo de cada conversão: a parte depois da barra em send_to ('AW-123456789/AbC-dEfGhIj')
    whatsapp: 'mhGhCKHvuMkdEI64jbJF', // clique em qualquer botão do WhatsApp
    telefone: '20npCKTvuMkdEI64jbJF', // clique em "ligar"
    simulador: 'jkU-CM_wuMkdEI64jbJF', // simulação enviada no simulador de economia
  } as Record<string, string>,
};
export const ADS_LIGADO = GOOGLE_ADS.id !== '';
