// index.tsx

import { createFileRoute } from '@tanstack/react-router';
import HomePage from '@repo/ui/pages/index';

export const Route = createFileRoute('/')({
	component: Page
});

function Page() {
	return (
		<>
			<HomePage></HomePage>
		</>
	);
}
