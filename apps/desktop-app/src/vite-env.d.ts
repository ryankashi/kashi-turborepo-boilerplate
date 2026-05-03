// vite-env.d.ts

interface ViteTypeOptions {
	// By adding this line, you can make the type of ImportMetaEnv strict
	// to disallow unknown keys.
	strictImportMetaEnv: unknown
}

interface ImportMetaEnv {
	readonly VITE_PUBLIC_IS_DESKTOP: string;
	// more env variables...
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
