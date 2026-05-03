import globals from 'globals';
import { fixupConfigRules, fixupPluginRules } from '@eslint/compat';
import tsParser from '@typescript-eslint/parser';
import react from 'eslint-plugin-react';
import typescriptEslint from '@typescript-eslint/eslint-plugin';
import pluginReactHooks from 'eslint-plugin-react-hooks';
import js from '@eslint/js';
import { FlatCompat } from '@eslint/eslintrc';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const compat = new FlatCompat({
	baseDirectory: __dirname,
	recommendedConfig: js.configs.recommended,
	allConfig: js.configs.all
});

const eslintConfig = [
	{
		ignores: ['**/node_modules/**', '**/dist/**', '**/build/**', '**/.vite/**', '**/out/**', '**/.turbo/**', '**/.next/**']
	},
	...fixupConfigRules(compat.extends('eslint:recommended', 'plugin:@typescript-eslint/eslint-recommended', 'plugin:@typescript-eslint/recommended', 'plugin:import/recommended', 'plugin:import/electron', 'plugin:import/typescript')),
	{
		languageOptions: {
			globals: {
				...globals.browser,
				...globals.node,
				React: 'readonly'
			},

			parser: tsParser,
			ecmaVersion: 'latest',
			sourceType: 'module',
			parserOptions: {}
		},

		plugins: {
			react,
			'@typescript-eslint': fixupPluginRules(typescriptEslint)
		},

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
			'no-unreachable': 'off',
			'import/no-unresolved': 'off'
		}
	}
];

export default eslintConfig;
