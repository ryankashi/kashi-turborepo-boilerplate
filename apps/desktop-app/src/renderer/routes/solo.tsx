// solo.tsx

import { createFileRoute } from '@tanstack/react-router';
import SoloPage from '@repo/ui/pages/solo';
import { DefaultLayout } from '@repo/ui/layouts/DefaultLayout';

export const Route = createFileRoute('/solo')({
	component: Page
});

function Page() {
	return (
		// <DefaultLayout>
			<SoloPage></SoloPage>
		// </DefaultLayout>
	);
}
