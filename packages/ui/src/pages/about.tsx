// about.tsx

import { Button, Link } from '@heroui/react';

function AboutPage() {
	const onClick = function () {
		console.log('hiiii!');
	};

	return (
		<div>
			<div>
				<Link href="/">Go bakc home</Link>
				<div>wtfff</div>
				<Button onPress={onClick}>Lets see if this hot reloads!</Button>
				<Button href="/" as={Link}>
					If you see this button, time to go biking!@!!!
				</Button>
			</div>
		</div>
	);
}

export default AboutPage;
