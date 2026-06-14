import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/posts")({
	component: PostsLayout,
});

function PostsLayout() {
	return (
		<div className="p-8 bg-blue-100">
			<h1 className="text-2xl font-bold">Posts Layout</h1>
			<Outlet />
		</div>
	);
}
