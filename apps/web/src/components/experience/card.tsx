import { ExternalLink } from "lucide-react";
import type { Experience } from "./model";

export default function ExperienceCard({ props }: { props: Experience }) {
	return (
		<article className="p-8 transition-colors duration-200 focus-within:bg-muted/40 hover:bg-muted/40 motion-reduce:transition-none lg:p-10">
			<div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
				<h4 className="min-w-0 font-bold text-xl">
					{props.url ? (
						<a
							href={props.url}
							target="_blank"
							rel="noreferrer"
							className="inline-flex max-w-full items-center gap-2 rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4"
						>
							<span className="min-w-0 break-words">{props.company}</span>
							<ExternalLink
								className="size-4 shrink-0 text-muted-foreground"
								aria-hidden="true"
							/>
						</a>
					) : (
						props.company
					)}
				</h4>
				{props.startDate && (
					<p className="shrink-0 text-muted-foreground text-xs">
						{props.startDate}
						{props.endDate ? ` – ${props.endDate}` : ""}
					</p>
				)}
			</div>
			<p className="mt-2 font-medium text-sm">{props.role}</p>
			{(props.legalName || props.location) && (
				<div className="mt-2 space-y-1 text-muted-foreground text-xs leading-relaxed">
					{props.legalName && <p>{props.legalName}</p>}
					{props.location && <p>{props.location}</p>}
				</div>
			)}
			{props.highlights?.length ? (
				<ul className="mt-5 list-disc space-y-2 pl-4 text-muted-foreground text-sm leading-relaxed marker:text-muted-foreground/50">
					{props.highlights.map((highlight) => (
						<li key={highlight} className="pl-1">
							{highlight}
						</li>
					))}
				</ul>
			) : (
				<p className="mt-5 text-muted-foreground text-sm leading-relaxed">
					{props.description}
				</p>
			)}
			<ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
				{props.technologies.map((technology) => (
					<li
						key={technology}
						className="border px-2 py-1 text-muted-foreground text-xs"
					>
						{technology}
					</li>
				))}
			</ul>
		</article>
	);
}
