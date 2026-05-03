// about.tsx

import { createFileRoute } from '@tanstack/react-router';
import AboutPage from '@repo/ui/pages/about';

export const Route = createFileRoute('/about')({
	component: Page
});

function Page() {
	return (
		<>
			<AboutPage></AboutPage>
		</>
	);
}
