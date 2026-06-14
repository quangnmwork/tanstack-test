import { Link, createFileRoute } from "@tanstack/react-router";

// Route này NON-NESTED: URL là /photos/$photoId nhưng KHÔNG inherit layout photos.tsx
// Đây là trang hiện ra khi user mở link /photos/$photoId trực tiếp (de-masked)
export const Route = createFileRoute("/photos/_/$photoId")({
	component: PhotoStandaloneComponent,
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

function PhotoStandaloneComponent() {
	const photo = Route.useLoaderData();

	return (
		<div className="max-w-2xl mx-auto p-6">
			<Link to="/photos" className="text-blue-500 hover:underline text-sm mb-4 inline-block">
				← Về danh sách
			</Link>
			<h1 className="text-2xl font-bold mb-4">{photo.title}</h1>
			<img src={photo.url} alt={photo.title} className="w-full rounded-xl shadow-lg" />
			<p className="mt-3 text-gray-500 text-sm">
				Trang này hiện ra khi bạn mở URL trực tiếp (không qua mask).
			</p>
		</div>
	);
}
