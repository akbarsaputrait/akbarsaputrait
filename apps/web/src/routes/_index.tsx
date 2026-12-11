import Education from "@/components/education";
import Footer from "@/components/footer";
import Hero from "@/components/hero";
import PersonalLibrary from "@/components/library";
import Project from "@/components/project";
import WorkExperience from "@/components/work-experience";
import { ArrowUpRight } from "lucide-react";

export default function Home() {
	return (
		<>
			<Hero />
			<div className="grid grid-cols-1 justify-center border-b md:grid-cols-[1fr_minmax(0,var(--width-landing-container))_1fr]">
				<div className="hidden md:block" />
				<a
					href="https://sela.akbarsaputrait.tech"
					target="_blank"
					rel="noopener noreferrer"
					className="group flex items-center justify-between gap-4 border-x px-8 py-5 transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-[-2px] lg:px-10"
				>
					<img src="/sela-icon.png" alt="" className="size-11 shrink-0" />
					<div className="flex-1 space-y-1">
						<p className="font-mono text-muted-foreground text-xs">
							INTRODUCING SELA · macOS
						</p>
						<p className="text-sm">
							A calm reminder app for Mac, designed with ADHD in mind.
						</p>
					</div>
					<ArrowUpRight
						aria-hidden="true"
						className="group-hover:-translate-y-0.5 size-5 shrink-0 transition-transform group-hover:translate-x-0.5"
					/>
				</a>
				<div className="hidden md:block" />
			</div>
			<SectionBreak />

			<WorkExperience />
			<SectionBreak />

			<Project />
			<SectionBreak />

			<PersonalLibrary />
			<SectionBreak />

			<Education />
			<SectionBreak />

			<Footer />
		</>
	);
}

const SectionBreak = () => (
	<div className="h-16 w-full border-b bg-line-repeat">
		<div className="mx-auto h-full w-full max-w-5xl border-x" />
	</div>
);
