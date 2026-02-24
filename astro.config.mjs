// @ts-check
import { defineConfig } from 'astro/config';

import vue from '@astrojs/vue';

import expressiveCode from 'astro-expressive-code';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  integrations: [
    vue(),
    expressiveCode({
      themes: ['dark-plus', 'material-theme-ocean'],
      // 指定如何根据网站主题切换
      themeCssSelector: (theme) => `[data-theme='${theme.type}']`,
    })
  ],

  devToolbar: {
    enabled: false
  },

  adapter: cloudflare()
});