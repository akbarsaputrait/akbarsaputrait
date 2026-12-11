import copy from "copy-to-clipboard";
import { MailOpen } from "lucide-react";
import { toast } from "sonner";
import { Button } from "./ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip";

export default function Footer() {
	return (
		<div className="grid grid-cols-1 justify-center border-b md:grid-cols-[1fr_minmax(0,var(--width-landing-container))_1fr] lg:mx-auto">
			<div className="col-start-1 hidden md:block"></div>
			<div className="border-x">
				<div className="grid grid-cols-1">
					<div className="flex flex-col border-b p-8 text-right md:border-b-0 lg:p-10">
						<h3 className="mb-4 text-center font-mono font-semibold text-3xl leading-6 tracking-6">
							That's a wrap!
						</h3>
						<div className="flex flex-col gap-2 text-muted-foreground text-sm">
							<p className="mb-8">
								Thanks for scrolling this far — you're awesome. Got an idea or
								just wanna say hi? My inbox is always open!
							</p>
							<Tooltip>
								<TooltipTrigger>
									<Button
										className="mx-auto w-min cursor-pointer hover:underline"
										variant="outline"
										size="sm"
										onClick={async () => {
											if ("clipboard" in navigator) {
												await navigator.clipboard.writeText(
													"akbarsaputrait@outlook.com",
												);
											} else {
												copy("akbarsaputrait@outlook.com");
											}

											toast.success("Email copied to clipboard!");
										}}
									>
										<MailOpen />
										akbarsaputrait@outlook.com
									</Button>
								</TooltipTrigger>
								<TooltipContent>Click to copy</TooltipContent>
							</Tooltip>
						</div>
					</div>
				</div>
			</div>
			<div className="col-start-1 hidden md:block"></div>
		</div>
	);
}
