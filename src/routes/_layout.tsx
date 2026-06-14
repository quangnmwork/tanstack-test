import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/_layout")({
	component: Layout,
});

function Layout() {
	return (
		<div className="p-8 bg-amber-300">
			<h1>Layout</h1>
			<Outlet />
		</div>
	);
}
