import ExperienceCard from "./experience/card";
import { projects } from "./experience/model";

export default function Project() {
	return (
		<div className="grid grid-cols-1 justify-center border-b md:grid-cols-[1fr_minmax(0,var(--width-landing-container))_1fr] lg:mx-auto">
			<div className="col-start-1 hidden md:block" />
			<div className="min-w-0 border-x">
				<div className="grid md:grid-cols-[1.809fr_0.9045fr]">
					<div className="flex flex-col p-8 lg:p-10">
						<h3 className="mb-4 font-mono font-semibold text-3xl tracking-6">
							Selected Projects
						</h3>
						<p className="text-muted-foreground text-sm leading-relaxed">
							Selected collaborations across finance, workforce management, and
							commerce.
						</p>
					</div>
					<div className="hidden overflow-hidden border-l bg-line-repeat md:block" />
				</div>
				<div className="divide-y border-t">
					{projects.map((experience) => (
						<ExperienceCard props={experience} key={experience.company} />
					))}
				</div>
			</div>
			<div className="col-start-1 hidden md:block" />
		</div>
	);
}
