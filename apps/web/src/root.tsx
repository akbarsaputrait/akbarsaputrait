import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import {
	Links,
	Meta,
	Outlet,
	Scripts,
	ScrollRestoration,
	isRouteErrorResponse,
} from "react-router";
import type { Route } from "./+types/root";
import Header from "./components/header";
import { ThemeProvider } from "./components/theme-provider";
import { Toaster } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import "./index.css";
import { queryClient } from "./utils/trpc";

export function meta() {
	return [
		{ title: "Akbar Anung Yudha Saputra — Full-stack Engineer" },
		{
			name: "description",
			content:
				"Akbar Anung Yudha Saputra is a full-stack engineer with 7+ years building production-grade apps across SaaS, logistics, fintech, and Web3. Angular, React, Next.js, and NestJS. Based in Malang, Indonesia.",
		},
		{ name: "viewport", content: "width=device-width, initial-scale=1" },
		{
			name: "keywords",
			content:
				"Akbar Anung Yudha Saputra, Full-stack Engineer, Angular Developer, React Developer, Next.js, NestJS, TypeScript, RxJS, Web3, Frontend Developer Indonesia, Malang",
		},
		{ name: "author", content: "@akbarsaputrait" },
		{ name: "theme-color", content: "#d4d4d4" },
		{ name: "robots", content: "index, follow" },
		{
			name: "og:title",
			content: "Akbar Anung Yudha Saputra — Full-stack Engineer",
		},
		{
			name: "og:description",
			content:
				"Akbar Anung Yudha Saputra is a full-stack engineer with 7+ years building production-grade apps across SaaS, logistics, fintech, and Web3. Angular, React, Next.js, and NestJS. Based in Malang, Indonesia.",
		},
		{
			name: "og:image",
			content: "https://avatars.githubusercontent.com/u/27531592?v=4",
		},
		{
			name: "og:url",
			content: "https://akbarsaputrait.pages.dev/",
		},
		{ name: "twitter:card", content: "summary" },
		{
			name: "twitter:title",
			content: "Akbar Anung Yudha Saputra — Full-stack Engineer",
		},
		{
			name: "twitter:description",
			content:
				"Akbar Anung Yudha Saputra is a full-stack engineer with 7+ years building production-grade apps across SaaS, logistics, fintech, and Web3. Angular, React, Next.js, and NestJS. Based in Malang, Indonesia.",
		},
		{
			name: "twitter:image",
			content: "https://avatars.githubusercontent.com/u/27531592?v=4",
		},
		{
			name: "apple-mobile-web-app-title",
			content: "akbarsaputrait",
		},
	];
}

export const links: Route.LinksFunction = () => [
	{ rel: "preconnect", href: "https://fonts.googleapis.com" },
	{
		rel: "preconnect",
		href: "https://fonts.gstatic.com",
		crossOrigin: "anonymous",
	},
	{
		rel: "stylesheet",
		href: "https://fonts.googleapis.com/css2?family=Geist+Mono:wght@100..900&family=Special+Gothic+Expanded+One&display=swap",
	},
	{
		rel: "icon",
		type: "image/png",
		href: "/favicon-96x96.png",
		sizes: "96x96",
	},
	{
		rel: "icon",
		type: "image/svg+xml",
		href: "/favicon.svg",
	},
	{
		rel: "shortcut icon",
		href: "/favicon.ico",
	},
	{
		rel: "apple-touch-icon",
		sizes: "180x180",
		href: "/apple-touch-icon.png",
	},
	{
		rel: "manifest",
		href: "/site.webmanifest",
	},
];

export function Layout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<Meta />
				<Links />
				<script type="application/ld+json">
					{JSON.stringify({
						"@context": "https://schema.org",
						"@type": "Person",
						name: "Akbar Anung Yudha Saputra",
						url: "https://akbarsaputrait.pages.dev/",
						description:
							"Full-stack engineer with 7+ years building production apps across SaaS, logistics, fintech, and Web3.",
						sameAs: [
							"https://github.com/akbarsaputrait",
							"https://linkedin.com/in/akbarsaputrait",
						],
					})}
				</script>
			</head>
			<body>
				{children}
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	);
}

export default function App() {
	return (
		<QueryClientProvider client={queryClient}>
			<ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
				<TooltipProvider>
					<div className="grid min-h-screen grid-rows-[auto_1fr_auto] selection:bg-neutral-300 selection:text-neutral-900">
						<Header />
						<main className="row-start-2 row-end-3 pt-(--header-height)">
							<Outlet />
						</main>
					</div>
					<Toaster richColors />
				</TooltipProvider>
			</ThemeProvider>
			<ReactQueryDevtools position="bottom" buttonPosition="bottom-right" />
		</QueryClientProvider>
	);
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
	let message = "Oops!";
	let details = "An unexpected error occurred.";
	let stack: string | undefined;

	if (isRouteErrorResponse(error)) {
		message = error.status === 404 ? "404" : "Error";
		details =
			error.status === 404
				? "The requested page could not be found."
				: error.statusText || details;
	} else if (import.meta.env.DEV && error && error instanceof Error) {
		details = error.message;
		stack = error.stack;
	}

	return (
		<main className="container mx-auto p-4 pt-16">
			<h1>{message}</h1>
			<p>{details}</p>
			{stack && (
				<pre className="w-full overflow-x-auto p-4">
					<code>{stack}</code>
				</pre>
			)}
		</main>
	);
}
