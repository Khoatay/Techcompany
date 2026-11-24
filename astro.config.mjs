import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://goldenducklab.tech',
  output: 'static',
  // Keep whitespace between inline elements (Astro 7 default would glue words together)
  compressHTML: true,
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'vi',
    locales: ['vi'],
    routing: { prefixDefaultLocale: false },
  },
});
