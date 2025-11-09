
type OverlayLoaderProps = {
    isLoading: boolean;
    message?: string;
};

const OverlayLoader = ({ isLoading, message }: OverlayLoaderProps) => {
    if (!isLoading) return null;

    return (
        <div className="fixed inset-0 bg-[rgba(0,0,0,.2)] flex items-center justify-center z-50">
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