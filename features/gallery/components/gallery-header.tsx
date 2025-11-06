import SearchInput from "@/shared/search/component";
import { Camera, Sparkles } from "lucide-react";

export function GalleryHeader() {
	return (
		<div className="relative bg-linear-to-br from-primary/5 via-background to-secondary/5 border-b border-border/50">
			{/* Decorative background elements */}
			<div className="absolute inset-0 overflow-hidden pointer-events-none">
				<div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse" />
				<div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse delay-1000" />
			</div>

			{/* Content */}
			<div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
				<div className="flex flex-col md:flex-row justify-between items-center gap-8">
					
					{/* Text Content with enhanced styling */}
					<div className="space-y-4 text-center md:text-left">
						{/* Title with icon */}
						<div className="flex items-center justify-center md:justify-start gap-3">
							<div className="p-2 bg-primary/10 rounded-xl">
								<Camera className="w-6 h-6 text-primary" />
							</div>
							<h1 className="text-4xl sm:text-5xl font-bold tracking-tight bg-linear-to-r from-foreground via-foreground to-foreground/80 bg-clip-text text-transparent">
								BITSA Gallery
							</h1>
							<Sparkles className="w-5 h-5 text-primary animate-pulse" />
						</div>
						
						{/* Subtitle with enhanced styling */}
						<div className="space-y-2">
							<p className="text-muted-foreground text-lg max-w-2xl leading-relaxed">
								Professional event photography capturing moments that inspire
								<span className="text-primary font-medium"> innovation</span> and 
								<span className="text-primary font-medium"> collaboration</span>
							</p>
							<div className="flex items-center justify-center md:justify-start gap-2 text-sm text-muted-foreground/80">
								<div className="h-px w-8 bg-border" />
								<span>Preserving memories, one frame at a time</span>
								<div className="h-px w-8 bg-border" />
							</div>
						</div>
					</div>

					{/* Search Controls with enhanced styling */}
					<div className="w-full md:w-auto md:min-w-[320px]">
						<div className="relative">
							<SearchInput placeholder="Search events..." />
							<div className="absolute -bottom-1 left-0 right-0 h-px bg-linear-to-r from-transparent via-primary/30 to-transparent" />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}