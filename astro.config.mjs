import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://goldenducklab.tech',
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'vi',
    locales: ['vi'],
    routing: { prefixDefaultLocale: false },
  },
});
