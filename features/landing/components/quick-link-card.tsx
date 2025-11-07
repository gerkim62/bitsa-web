import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

interface QuickLinkCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    href: string;
    gradient: string;
    index: number;
}

export function QuickLinkCard({ icon, title, description, href, gradient, index }: QuickLinkCardProps) {
    return (
        <Link 
            href={href} 
            className="group relative block"
            style={{ 
                animationDelay: `${index * 100}ms`,
            }}
        >
            <div className="relative h-full bg-card rounded-3xl border border-border/50 overflow-hidden transition-all duration-500 hover:border-transparent hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2">
                {/* Animated gradient background */}
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-linear-to-br ${gradient}`} />
                
                {/* Subtle mesh pattern overlay */}
                <div className="absolute inset-0 opacity-[0.02] group-hover:opacity-[0.05] transition-opacity duration-500"
                    style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
                        backgroundSize: '32px 32px'
                    }}
                />

                {/* Content */}
                <div className="relative p-8 flex flex-col h-full">
                    {/* Icon container */}
                    <div className="mb-6">
                        <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-linear-to-br ${gradient} shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                            <div className="text-white">
                                {icon}
                            </div>
                        </div>
                    </div>

                    {/* Text content */}
                    <div className="grow">
                        <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-white transition-colors duration-500">
                            {title}
                        </h3>
                        <p className="text-muted-foreground text-base leading-relaxed group-hover:text-white/90 transition-colors duration-500">
                            {description}
                        </p>
                    </div>

                    {/* Arrow indicator */}
                    <div className="mt-6 flex items-center justify-between">
                        <span className="text-sm font-medium text-muted-foreground group-hover:text-white/80 transition-colors duration-500">
                            Explore
                        </span>
                        <div className="w-10 h-10 rounded-full bg-muted group-hover:bg-white/20 group-hover:border-white/30 border border-transparent flex items-center justify-center transition-all duration-300">
                            <ArrowUpRight className="w-5 h-5 text-foreground group-hover:text-white transition-colors duration-500" />
                        </div>
                    </div>
                </div>

                {/* Decorative corner accent */}
                <div className="absolute -top-12 -right-12 w-24 h-24 rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-700"
                    style={{ background: gradient.split(' ')[1] }}
                />
            </div>
        </Link>
    );
}