// __root.tsx

import '@/styles/globals.css';
import { createRootRoute, Link, Outlet } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';

// app/root.tsx
import { NavigateOptions, ToOptions } from '@tanstack/react-router';

import { useRouter } from '@tanstack/react-router';
import { QueryClientProvider, QueryClient } from '@tanstack/react-query';

declare module '@react-types/shared' {
	interface RouterConfig {
		href: ToOptions['to'];
		routerOptions: Omit<NavigateOptions, keyof ToOptions>;
	}
}

const queryClient = new QueryClient();

function RootLayout() {
	const router = useRouter();

	return (
		<QueryClientProvider client={queryClient}>
			<Outlet />
			<TanStackRouterDevtools />
		</QueryClientProvider>
	);
}

export const Route = createRootRoute({ component: RootLayout });
