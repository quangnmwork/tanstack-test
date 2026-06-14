import { createFileRoute, Link, Outlet } from "@tanstack/react-router";

export function Setting() {
	return (
		<div>
			Setting Page
			<Link to="/setting/notification">Notification</Link>
			<Outlet />
		</div>
	);
}

export const Route = createFileRoute("/setting")({ component: Setting });
