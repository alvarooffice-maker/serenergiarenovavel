// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://serenergiarenovavel.com.br',
  output: 'static',
  devToolbar: { enabled: false },
  // CSS dentro do HTML: a página não espera arquivos .css para aparecer
  build: { inlineStylesheets: 'always' },
});
