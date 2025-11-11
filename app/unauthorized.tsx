import { Button } from '@/components/ui/button';
import AuthDialog from '@/features/auth/components/auth-dialog';
import { Lock } from 'lucide-react';

export default function Unauthorized() {
    return (
        <div className="min-h-full bg-linear-to-br from-background via-background to-primary/5 flex items-center justify-center p-4 relative overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-20 w-96 h-96 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-pulse"></div>
                <div className="absolute bottom-20 right-20 w-96 h-96 bg-primary/15 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>

            {/* Main content */}
            <div className="w-full max-w-2xl relative z-10 text-center space-y-10">
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    {/* Icon */}
                    <div className="mx-auto w-28 h-28 bg-linear-to-br from-primary to-primary/80 rounded-3xl flex items-center justify-center shadow-2xl shadow-primary/20 transform hover:scale-105 transition-transform duration-300">
                        <Lock className="w-14 h-14 text-primary-foreground" />
                    </div>

                    {/* Heading */}
                    <div className="space-y-4">
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-linear-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                            Authentication Required
                        </h1>
                        <p className="text-xl md:text-2xl text-muted-foreground font-light">
                            Please sign in to continue
                        </p>
                    </div>
                </div>



                {/* CTA Button */}
                <div className="pt-6 animate-in fade-in slide-in-from-bottom-4 duration-700" >
                    <AuthDialog doFullRefreshOnSuccess>
                        <Button
                         
                            className="w-full max-w-md font-semibold py-7 text-lg shadow-2xl shadow-primary/20 hover:shadow-primary/30 transition-all duration-300 bg-linear-to-r from-primary to-primary/90"
                        >

                            Sign In
                        </Button>
                    </AuthDialog>
                </div>
            </div>
        </div>
    );
}