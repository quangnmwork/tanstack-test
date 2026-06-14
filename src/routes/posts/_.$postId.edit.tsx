import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/posts/_/$postId/edit")({
	component: RouteComponent,
});

function RouteComponent() {
	return <div>Edit Post (no layout inherited)</div>;
}
