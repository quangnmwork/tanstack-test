import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/setting/notification")({
	component: NotificationComponent,
});

function NotificationComponent() {
	return <div>Notification Page</div>;
}
