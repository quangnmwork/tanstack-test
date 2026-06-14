import { createFileRoute, Link, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/photos")({
	component: PhotosLayout,
	loader: async () => {
		await new Promise((r) => setTimeout(r, 300));
		return Array.from({ length: 10 }, (_, i) => ({
			id: String(i + 1),
			title: `Photo ${i + 1}`,
			url: `https://picsum.photos/600/400?random=${i + 1}`,
			thumbnailUrl: `https://picsum.photos/200/200?random=${i + 1}`,
		}));
	},
});

function PhotosLayout() {
	const photos = Route.useLoaderData();

	return (
		<div className="p-4">
			<h2 className="text-2xl font-bold mb-4">Photos</h2>
			<ul className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-3">
				{photos.map((photo) => (
					<li key={photo.id}>
						{/*
						 * Link đến /photos/$photoId/modal (route thật)
						 * nhưng mask hiện URL /photos/$photoId trên thanh địa chỉ
						 */}
						<Link
							to="/photos/$photoId/modal"
							params={{ photoId: photo.id }}
							mask={{
								to: "/photos/$photoId",
								params: { photoId: photo.id },
							}}
							className="block overflow-hidden rounded-lg border hover:shadow-lg hover:scale-[1.02] transition-all"
						>
							<img
								src={photo.thumbnailUrl}
								alt={photo.title}
								className="w-full aspect-square object-cover"
							/>
						</Link>
					</li>
				))}
			</ul>

			{/* Modal sẽ render ở đây qua Outlet */}
			<Outlet />
		</div>
	);
}
