import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface QuickLinkCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    pattern: 'dots' | 'grid' | 'diagonal' | 'circles';
    href: string;
}

export function QuickLinkCard({ icon, title, description, pattern, href }: QuickLinkCardProps) {
    const patternColors = {
        dots: 'from-blue-500/10 to-blue-500/5',
        grid: 'from-purple-500/10 to-purple-500/5',
        diagonal: 'from-pink-500/10 to-pink-500/5',
        circles: 'from-orange-500/10 to-orange-500/5',
    };

    const patterns = {
        dots: (
          <div className="absolute inset-0 opacity-30">
              {[...Array(20)].map((_, i) => (
                  <div
                      key={i}
                className="absolute w-1.5 h-1.5 bg-primary rounded-full"
                style={{
                    left: `${(i % 5) * 20 + 10}%`,
                    top: `${Math.floor(i / 5) * 25 + 10}%`,
                }}
            />
        ))}
          </div>
      ),
      grid: (
        <div className="absolute inset-0 opacity-20">
            <div className="w-full h-full" style={{
                backgroundImage: 'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
              }}></div>
          </div>
      ),
      diagonal: (
        <div className="absolute inset-0 opacity-20">
            <div className="w-full h-full" style={{
                  backgroundImage: 'repeating-linear-gradient(45deg, currentColor 0, currentColor 1px, transparent 1px, transparent 10px)',
              }}></div>
          </div>
      ),
      circles: (
        <div className="absolute inset-0 opacity-20">
            {[...Array(3)].map((_, i) => (
                <div
                    key={i}
                className="absolute border border-primary rounded-full"
                style={{
                    width: `${(i + 1) * 35}%`,
                    height: `${(i + 1) * 35}%`,
                    left: '50%',
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                }}
            />
        ))}
          </div>
      ),
  };

    return (
      <Link href={href} className="block group">
        <div className="bg-card text-card-foreground rounded-2xl shadow-md border hover:shadow-xl hover:border-primary/20 transition-all duration-300 overflow-hidden h-full">
          {/* Header with icon and gradient */}
          <div className="h-40 bg-muted relative overflow-hidden">
              <div className={`absolute inset-0 bg-linear-to-br ${patternColors[pattern]} group-hover:opacity-80 transition-opacity`}></div>
              {patterns[pattern]}
              <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-primary text-primary-foreground w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg">
                      {icon}
                  </div>
              </div>
          </div>

          {/* Content */}
          <div className="p-6">
              <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                      {title}
                  </h3>
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                  {description}
              </p>
          </div>
        </div>
      </Link>
  );
}
