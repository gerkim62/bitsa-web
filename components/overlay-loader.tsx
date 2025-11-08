
type OverlayLoaderProps = {
    isLoading: boolean;
    message?: string;
};

const OverlayLoader = ({ isLoading, message }: OverlayLoaderProps) => {
    if (!isLoading) return null;

    return (
        <div className="fixed inset-0 bg-background/80 flex items-center justify-center z-50 backdrop-blur-sm">
            <div className="flex flex-col items-center space-y-4">
                {/* Spinner */}
                <div className="relative w-20 h-20">
                    <div className="absolute inset-0 border-4 border-muted rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent animate-spin duration-100"></div>
                </div>

                {/* Loading Message - only show if provided */}
                {message && <p className="text-foreground font-medium text-xl">{message}</p>}
            </div>
        </div>
    );
};

export default OverlayLoader;