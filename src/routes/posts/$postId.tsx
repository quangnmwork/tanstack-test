import {
	createFileRoute,
	useLoaderData,
	useRouter,
} from "@tanstack/react-router";
import { fetchPosts } from "#/utils/fetch";

export const Route = createFileRoute("/posts/$postId")({
	component: PostsIdComponent,
	loader: async ({ params }) => {
		const data = await fetchPosts(params.postId);
		return data;
	},
});

function PostsIdComponent() {
	const { completed, title } = useLoaderData({ from: "/posts/$postId" });
	const router = useRouter();

	return (
		<>
			{/* Backdrop */}
			<button
				type="button"
				className="fixed inset-0 bg-black/50 z-40"
				onClick={() => router.history.back()}
			/>

			{/* Modal */}
			<div className="fixed inset-0 z-50 flex items-center justify-center p-4">
				<div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 relative">
					<button
						type="button"
						className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 text-xl"
						onClick={() => router.history.back()}
					>
						✕
					</button>
					<h1 className="text-2xl font-bold mb-2">{title}</h1>
					<span
						className={`inline-block px-2 py-1 rounded text-sm ${
							completed
								? "bg-green-100 text-green-700"
								: "bg-yellow-100 text-yellow-700"
						}`}
					>
						{completed ? "Completed" : "In Progress"}
					</span>
				</div>
			</div>
		</>
	);
}
