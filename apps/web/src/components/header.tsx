import { trpc } from "@/utils/trpc";
import { useQuery } from "@tanstack/react-query";
import { ModeToggle } from "./mode-toggle";

export default function Header() {
	const links = [{ to: "/", label: "Home" }];
	const healthCheck = useQuery(trpc.healthCheck.queryOptions());

	return (
		<header
			className="fixed top-0 right-0 left-0 z-10 row-start-1 row-end-2 h-(--header-height) border-b bg-background"
			style={{ transform: "none" }}
		>
			<div className="grid h-full max-w-7xl grid-cols-1 justify-center md:grid-cols-[var(--width-gutter)_minmax(0,calc(var(--width-landing-container)-var(--width-gutter)*2))_var(--width-gutter)] lg:mx-auto">
				<div className="col-start-1 hidden border-x md:block"></div>
				<div className="space-between flex items-center justify-between px-8 md:px-4">
					<div className="flex items-center gap-3 font-medium">
						<span>akbar anung yudha saputra.</span>
						<div
							className={`h-2 w-2 animate-pulse rounded-full ${
								healthCheck.isLoading
									? "bg-orange-500"
									: healthCheck.data
										? "bg-green-500"
										: "bg-red-500"
							}`}
						/>
					</div>

					<ModeToggle />
				</div>
				<div className="hidden border-x md:col-start-3 md:block"></div>
			</div>
		</header>
	);
}
