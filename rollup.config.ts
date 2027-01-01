import { resolve } from 'node:path';

import alias from '@rollup/plugin-alias';
import { defineConfig } from 'rollup';
import esbuild from 'rollup-plugin-esbuild';

const sourceFolder = 'src';
const fileFormat = 'es';
const fileName = 'index';
const entryFile = `${fileName}.ts`;
const outputFile = `${fileName}.js`;

const aliasPlugin = alias({
  entries: [
    { find: '#config', replacement: resolve(sourceFolder, 'config') },
    {
      find: '#create-at-rule-parameters',
      replacement: resolve(sourceFolder, 'utils/create-at-rule/parameters.ts'),
    },
    {
      find: '#create-rule-parameters',
      replacement: resolve(sourceFolder, 'utils/create-rule/parameters.ts'),
    },
    { find: '#data', replacement: resolve(sourceFolder, 'data') },
    { find: '#properties', replacement: resolve(sourceFolder, 'config/properties') },
    { find: '#rules', replacement: resolve(sourceFolder, 'config/rules') },
    { find: '#utils', replacement: resolve(sourceFolder, 'utils') },
  ],
});

export default defineConfig([
  {
    external: ['@archoleat/reglib'],
    plugins: [aliasPlugin, esbuild({ minify: true, target: 'es2022' })],
    input: `${sourceFolder}/${entryFile}`,
    output: {
      file: outputFile,
      format: fileFormat,
    },
  },
]);
