const { defineConfig, globalIgnores } = require('eslint/config');

const tsParser = require('@typescript-eslint/parser');
const typescriptEslint = require('@typescript-eslint/eslint-plugin');
const globals = require('globals');
const svelte = require('eslint-plugin-svelte');
const svelteParser = require('svelte-eslint-parser');
const js = require('@eslint/js');
const prettier = require('eslint-config-prettier');

module.exports = defineConfig([
	js.configs.recommended,
	...typescriptEslint.configs['flat/recommended'],
	...svelte.configs['flat/recommended'],
	prettier,
	...svelte.configs['flat/prettier'],
	{
		languageOptions: {
			sourceType: 'module',
			ecmaVersion: 2020,
			globals: {
				...globals.browser,
				...globals.node,
				// per vite define gesetzt (vite.config.ts)
				__APP_VERSION__: 'readonly'
			}
		}
	},
	{
		files: ['**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
		languageOptions: {
			parser: svelteParser,
			parserOptions: {
				parser: tsParser,
				extraFileExtensions: ['.svelte']
			}
		}
	},
	{
		// Bestehender Code verstößt dagegen oft; als Warnung sichtbar, aber kein Blocker.
		// Schrittweise abbauen, danach wieder auf 'error' setzen.
		rules: {
			'@typescript-eslint/no-explicit-any': 'warn',
			'svelte/no-navigation-without-resolve': 'warn',
			'svelte/require-each-key': 'warn',
			// Beitragstexte aus dem CMS werden vorher mit sanitize-html bereinigt
			'svelte/no-at-html-tags': 'warn',
			// toter Code und Altlasten in Seiten; Aufräumen ändert Verhalten, daher getrennt
			'@typescript-eslint/no-unused-vars': 'warn',
			'@typescript-eslint/no-unused-expressions': 'warn',
			'no-empty': 'warn',
			'no-useless-assignment': 'warn',
			'svelte/no-immutable-reactive-statements': 'warn',
			'svelte/no-reactive-reassign': 'warn',
			'svelte/no-unused-svelte-ignore': 'warn'
		}
	},
	{
		files: ['**/*.cjs'],
		rules: { '@typescript-eslint/no-require-imports': 'off' }
	},
	globalIgnores([
		'**/.DS_Store',
		'**/node_modules',
		'build',
		'.svelte-kit',
		'package',
		'**/.env',
		'**/.env.*',
		'!**/.env.example',
		'**/pnpm-lock.yaml',
		'**/package-lock.json',
		'**/yarn.lock'
	])
]);
