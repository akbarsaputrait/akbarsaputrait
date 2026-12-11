export default function Education() {
	return (
		<div className="grid grid-cols-1 justify-center border-b md:grid-cols-[1fr_minmax(0,var(--width-landing-container))_1fr] lg:mx-auto">
			<div className="col-start-1 hidden md:block" />
			<div className="border-x">
				<div className="grid md:grid-cols-[1.809fr_0.9045fr]">
					<div className="flex flex-col p-8 lg:p-10">
						<h3 className="mb-4 font-mono font-semibold text-3xl tracking-6">
							Education
						</h3>
						<p className="text-muted-foreground text-sm leading-relaxed">
							Academic background in informatics engineering.
						</p>
					</div>
					<div className="hidden overflow-hidden border-l bg-line-repeat md:block" />
				</div>
				<article className="border-t p-8 transition-colors duration-200 hover:bg-muted/40 motion-reduce:transition-none lg:p-10">
					<div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
						<h4 className="font-bold text-xl">
							University of Muhammadiyah Malang
						</h4>
						<p className="shrink-0 text-muted-foreground text-xs">
							2019 – 2024
						</p>
					</div>
					<p className="mt-2 font-medium text-sm">
						Bachelor of Informatics Engineering
					</p>
					<p className="mt-5 text-muted-foreground text-sm leading-relaxed">
						GPA: 3.88 / 4.00
					</p>
				</article>
			</div>
			<div className="col-start-1 hidden md:block" />
		</div>
	);
}
