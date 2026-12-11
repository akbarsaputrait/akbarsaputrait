import { MailOpen } from "lucide-react";
import { useTheme } from "./theme-provider";
import { Button } from "./ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

export default function Hero() {
	const { theme } = useTheme();

	return (
		<div className="grid grid-cols-1 justify-center border-b md:grid-cols-[1fr_minmax(0,var(--width-landing-container))_1fr] lg:mx-auto">
			<div className="col-start-1 hidden md:block"></div>
			<div className="relative border-x border-b-0">
				<div className="relative grid overflow-hidden lg:grid-cols-[1.809fr_0.9045fr]">
					<div className="col-[1] flex flex-col gap-6 border-r px-8 pt-10 md:row-[1/span_2] lg:gap-8 lg:px-10">
						<h1 className="text-balance font-medium font-mono text-[52px] leading-[60px] lg:text-[68px] lg:leading-[76px] dark:font-normal">
							Full-stack Engineer
						</h1>
						<p className="text-balance text-muted-foreground text-sm leading-6 tracking-wide">
							Full-stack engineer with 7+ years building production apps across
							SaaS, logistics, fintech, and Web3. Specialized in TypeScript,
							Angular, React/Next.js, and backend systems. Helped scale
							logistics software to 200+ clients and 100,000 orders on peak
							days.
						</p>
						<div className="grid w-fit grid-cols-[min-content_min-content] gap-2 min-[430px]:grid-cols-[min-content_min-content_min-content] ">
							<Tooltip>
								<TooltipTrigger className="mr-auto">
									<Button
										className="mr-auto cursor-pointer hover:underline"
										asChild
									>
										<a
											href="mailto:akbarsaputrait@outlook.com"
											className="flex items-center gap-2"
										>
											<MailOpen />
											Contact me
										</a>
									</Button>
								</TooltipTrigger>
								<TooltipContent>
									<p>akbarsaputrait@outlook.com</p>
								</TooltipContent>
							</Tooltip>

							<Tooltip>
								<TooltipTrigger className="mr-auto">
									<Button
										className="mr-auto cursor-pointer hover:underline"
										variant="outline"
										asChild
									>
										<a
											href="https://github.com/akbarsaputrait"
											className="flex items-center gap-2"
											target="_blank"
											rel="noreferrer"
										>
											<img
												src={
													theme === "light"
														? "https://cdn.simpleicons.org/github/171717"
														: "https://cdn.simpleicons.org/github/d4d4d4"
												}
												className="size-4"
												alt="Github"
											/>
											Github
										</a>
									</Button>
								</TooltipTrigger>
								<TooltipContent>
									<p>akbarsaputrait</p>
								</TooltipContent>
							</Tooltip>

							<Button
								className="mr-auto cursor-pointer hover:underline"
								variant="outline"
								asChild
							>
								<a
									href="https://linkedin.com/in/akbarsaputrait"
									className="flex items-center gap-2"
									target="_blank"
									rel="noreferrer"
								>
									<img src="/linkedin.png" className="h-4 w-4.5" alt="Github" />
									Linkedin
								</a>
							</Button>
						</div>
					</div>
					<div className="col-[1] flex flex-col gap-4 p-8 md:col-[2] md:row-[1]">
						<img
							src="/profile-no-bg.png"
							alt="Profile"
							className="mx-auto aspect-square w-40 max-w-full object-contain grayscale hover:grayscale-0 md:w-full"
						/>
					</div>
					<div className="col-[1] border-t p-8 md:col-[2] md:row-[2]">
						<p className="text-balance font-mono text-muted-foreground text-xs tracking-wide">
							I don't wait to be told what to build. I find the problem, own the
							solution, and ship it — frontend to backend.
						</p>
					</div>
				</div>
			</div>
			<div className="col-start-1 hidden md:block"></div>
		</div>
	);
}
