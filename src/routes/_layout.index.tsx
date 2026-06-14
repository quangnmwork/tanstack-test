import { createFileRoute, Link, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/_layout/")({ component: Home });

function Home() {
	return (
		<div className="p-8">
			<h1 className="text-4xl font-bold">Welcome to TanStack Start</h1>
			<nav className="flex gap-4">
				{["/about", "/setting", "/posts"].map((path) => (
					<Link
						to={path}
						className="text-blue-500 hover:text-blue-700"
						key={path}
					>
						{path}
					</Link>
				))}
			</nav>
			<Outlet />
		</div>
	);
}
