import * as Dialog from "@radix-ui/react-dialog";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/photos/$photoId/modal")({
	component: PhotoModalComponent,
	loader: async ({ params }) => {
		const id = params.photoId;
		await new Promise((r) => setTimeout(r, 300));
		const num = parseInt(id, 10);
		if (Number.isNaN(num) || num < 1 || num > 10) {
			throw new Error(`Photo "${id}" not found!`);
		}
		return {
			id,
			title: `Photo ${id}`,
			url: `https://picsum.photos/600/400?random=${id}`,
		};
	},
});

function PhotoModalComponent() {
	const photo = Route.useLoaderData();
	const navigate = useNavigate();

	return (
		<Dialog.Root
			open
			onOpenChange={(open) => {
				if (!open) navigate({ to: "/photos" });
			}}
		>
			<Dialog.Portal>
				<Dialog.Overlay className="fixed inset-0 bg-black/60 z-40" />
				<Dialog.Content className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-2xl max-w-lg w-full p-5 focus:outline-none">
					<div className="flex justify-between items-center mb-3">
						<Dialog.Title className="text-lg font-bold">
							{photo.title}
						</Dialog.Title>
						<Dialog.Close className="text-gray-400 hover:text-gray-600 text-xl leading-none">
							✕
						</Dialog.Close>
					</div>

					<img
						src={photo.url}
						alt={photo.title}
						className="w-full rounded-lg"
					/>

					{/*
					 * Link to="." mở tab mới với URL hiện tại (/photos/$photoId)
					 * vì tab mới không có mask state trong history
					 * → tự động de-mask → render /photos/$photoId standalone
					 */}
					<Link
						to="."
						target="_blank"
						className="mt-3 inline-block text-sm text-blue-500 hover:underline"
					>
						Mở tab mới (test de-masking) →
					</Link>
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	);
}
