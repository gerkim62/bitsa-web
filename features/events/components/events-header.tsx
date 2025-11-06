import SearchInput from "@/shared/search/component";
import { Calendar, Sparkles, Ticket } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function EventsHeader() {
	return (
		<div className="relative bg-linear-to-br from-primary/8 via-background to-secondary/8 border-b border-border/50 overflow-hidden">
			{/* Decorative background elements */}
			<div className="absolute inset-0 overflow-hidden pointer-events-none">
				<div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/8 rounded-full blur-3xl animate-pulse" />
				<div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/8 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
				<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-3xl" />
			</div>

			{/* Content */}
			<div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
				<div className="flex flex-col gap-10">
					{/* Text Content with enhanced styling */}
					<div className="space-y-6 text-center lg:text-left">
						{/* Title with icon */}
						<div className="space-y-4">
							<div className="flex items-center justify-center lg:justify-start gap-3">
								<div className="p-3 bg-linear-to-br from-primary/15 to-primary/5 rounded-2xl shadow-lg border border-primary/20">
									<Calendar className="w-7 h-7 text-primary" />
								</div>
								<h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
									<span className="bg-linear-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
										BITSA
									</span>
									<span className="text-primary"> Events</span>
								</h1>
								<Sparkles className="w-6 h-6 text-primary animate-pulse" />
							</div>

							{/* Stats or decorative elements */}
							<div className="flex items-center justify-center lg:justify-start gap-4">
								<div className="flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
									<Ticket className="w-4 h-4 text-primary" />
									<span className="text-foreground font-medium">Upcoming Events</span>
								</div>
							</div>
						</div>

						{/* Subtitle with enhanced styling */}
						<div className="space-y-3">
							<p className="text-muted-foreground text-base sm:text-lg max-w-2xl leading-relaxed mx-auto lg:mx-0">
								Join us for exciting workshops, competitions, and meetups designed to
								<span className="text-primary font-semibold"> inspire</span> and
								<span className="text-primary font-semibold"> connect</span> IT enthusiasts
							</p>
							<div className="flex items-center justify-center lg:justify-start gap-3 text-sm text-muted-foreground/70">
								<div className="h-px w-12 bg-linear-to-r from-transparent to-border" />
								<span className="italic">Building tomorrow's tech community, today</span>
								<div className="h-px w-12 bg-linear-to-l from-transparent to-border" />
							</div>
						</div>
					</div>

					{/* Search Controls with enhanced styling */}
					<div className="w-full max-w-xl mx-auto lg:mx-0">
						<div className="relative group">
							<div className="absolute -inset-1 bg-linear-to-r from-primary/20 to-secondary/20 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-300" />
							<div className="relative">
								<SearchInput placeholder="Search events..." />
								<div className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
