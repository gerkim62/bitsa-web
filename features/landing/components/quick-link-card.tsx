interface QuickLinkCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    pattern: 'dots' | 'grid' | 'diagonal' | 'circles';
}

export function QuickLinkCard({ icon, title, description, pattern }: QuickLinkCardProps) {
    const patterns = {
        dots: (
            <div className="absolute inset-0 opacity-5">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-2 h-2 bg-primary rounded-full"
                        style={{
                            left: `${(i % 5) * 20 + 10}%`,
                            top: `${Math.floor(i / 5) * 25 + 10}%`,
                        }}
                    />
                ))}
            </div>
        ),
        grid: (
            <div className="absolute inset-0 opacity-5">
                <div className="w-full h-full" style={{
                    backgroundImage: 'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                }}></div>
            </div>
        ),
        diagonal: (
            <div className="absolute inset-0 opacity-5">
                <div className="w-full h-full" style={{
                    backgroundImage: 'repeating-linear-gradient(45deg, currentColor 0, currentColor 2px, transparent 2px, transparent 12px)',
                }}></div>
            </div>
        ),
        circles: (
            <div className="absolute inset-0 opacity-5">
                {[...Array(3)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute border-2 border-primary rounded-full"
                        style={{
                            width: `${(i + 1) * 40}%`,
                            height: `${(i + 1) * 40}%`,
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
        <div className="group bg-card text-card-foreground rounded-xl shadow-md border hover:shadow-xl transition-all hover:-translate-y-2 cursor-pointer p-6 relative overflow-hidden">
            {patterns[pattern]}
            <div className="relative z-10">
                <div className="bg-primary text-primary-foreground w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                    {icon}
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{title}</h3>
                <p className="text-muted-foreground text-sm">{description}</p>
            </div>
        </div>
    );
}
