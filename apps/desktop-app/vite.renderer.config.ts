import { defineConfig } from 'vite';
import { tanstackRouter } from '@tanstack/router-plugin/vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
	root: path.resolve(__dirname, 'src/renderer'),
	plugins: [
		tanstackRouter({
			target: 'react',
			autoCodeSplitting: true,
			routesDirectory: path.resolve(__dirname, 'src/renderer/routes'),
			generatedRouteTree: path.resolve(__dirname, 'src/renderer/routeTree.gen.ts')
		}),
		react(),
		tailwindcss()
	],
	resolve: {
		alias: {
			'@': path.resolve(__dirname, './src/renderer'),
			'@images': path.resolve(__dirname, '../../images')
		},
		preserveSymlinks: true
	},
	publicDir: path.resolve(__dirname, './public'),
	server: {
		fs: {
			// 👇 allow vite to serve files from your whole monorepo
			allow: ['..', path.resolve(__dirname, '../../packages/ui'), path.resolve(__dirname, '../../node_modules/keyrune'), path.resolve(__dirname, '../../node_modules/onnxruntime-web')]
		},
		watch: {
			// 👇 ignored must be a regex or array; negative glob may not work as expected
			ignored: ['!**/node_modules/**'] // don’t ignore your workspace
		}
	},
	optimizeDeps: {
		include: ['human-id', 'react-draggable'],
		exclude: ['@repo/ui']
	}
});
