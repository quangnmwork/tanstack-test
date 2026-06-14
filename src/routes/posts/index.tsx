import { createFileRoute, Link, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/posts/")({
	component: RouteComponent,
});

const posts = [
	{
		id: 1,
		title: "Post 1",
		previewContent: "This is the preview content of Post 1",
	},
	{
		id: 2,
		title: "Post 2",
		previewContent: "This is the preview content of Post 2",
	},
	{
		id: 3,
		title: "Post 3",
		previewContent: "This is the preview content of Post 3",
	},
	{
		id: 4,
		title: "Post 4",
		previewContent: "This is the preview content of Post 4",
	},
];

function RouteComponent() {
	return (
		<div className="p-4">
			<h2 className="text-xl font-bold mb-4">Posts</h2>

			{/* List luôn hiện, không bị unmount khi mở modal */}
			<ul className="grid grid-cols-2 gap-4">
				{posts.map((post) => (
					<li
						key={post.id}
						className="border rounded-lg p-4 cursor-pointer hover:bg-gray-50"
					>
						<Link
							to="/posts/$postId"
							params={{ postId: post.id.toString() }}
							mask={{
								to: "/posts",
								// URL hiện trên thanh địa chỉ vẫn là /posts
								// nhưng thực ra đang render /posts/$postId
							}}
						>
							<p className="font-medium">{post.title}</p>
							<p className="text-sm text-gray-500 truncate">
								{post.previewContent}
							</p>
						</Link>
					</li>
				))}
			</ul>

			{/* Modal render ở đây — Outlet nhét $postId.tsx vào */}
			<Outlet />
		</div>
	);
}
