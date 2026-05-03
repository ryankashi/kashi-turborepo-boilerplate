// eslint-next.js
import { dirname } from 'path';
import { fileURLToPath } from 'url';
import { FlatCompat } from '@eslint/eslintrc';
import pluginReactHooks from 'eslint-plugin-react-hooks';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
	baseDirectory: __dirname
});

const eslintConfig = [
	...compat.extends('next/core-web-vitals', 'next/typescript'),
	{
		ignores: ['node_modules/**', '.next/**', 'out/**', 'build/**', 'next-env.d.ts'],

		rules: {
			indent: 'off',
			'no-tabs': 0,
			'no-unused-vars': 'off',
			'@typescript-eslint/no-unused-vars': 'off',
			'@typescript-eslint/no-non-null-assertion': 'off',
			'@next/next/no-img-element': 'off',
			'linebreak-style': ['warn', 'unix'],

			quotes: [
				'warn',
				'single',
				{
					avoidEscape: true
				}
			],

			semi: ['warn', 'always'],
			'react/no-unescaped-entities': 'off',
			'@typescript-eslint/no-empty-function': 'off',
			'@typescript-eslint/no-unused-expressions': 'off',
			'eslint-plugin-import/no-duplicates': 'off',
			'import/no-duplicates': 'off',
			'no-unreachable': 'off'
		}
	}
];

export default eslintConfig;
