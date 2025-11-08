import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import AuthDialog from '@/features/auth/components/auth-dialog';
import { Lock, Sparkles } from 'lucide-react';

export default function LoginPage() {


    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-20 w-72 h-72 bg-primary/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
                <div className="absolute bottom-20 right-20 w-72 h-72 bg-primary/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse delay-700"></div>
            </div>

            <Card className="w-full max-w-md relative shadow-lg">
                <CardHeader className="text-center space-y-4 pb-4">
                    <div className="mx-auto w-20 h-20 bg-primary rounded-full flex items-center justify-center shadow-lg">
                        <Lock className="w-10 h-10 text-primary-foreground" />
                    </div>
                    <div className="space-y-2">
                        <CardTitle className="text-3xl font-bold">
                            Oops!
                        </CardTitle>
                        <CardDescription className="text-lg">
                            You must login to continue
                        </CardDescription>
                    </div>
                </CardHeader>

                <CardContent className="space-y-4">
                    <div className="bg-muted rounded-lg p-6 border">
                        <div className="flex items-start gap-3">
                            <Sparkles className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                            <p className="text-sm text-muted-foreground">
                                Sign in to access all the amazing features waiting for you! Your journey continues just one click away.
                            </p>
                        </div>
                    </div>
                </CardContent>

                <CardFooter className="pt-2">
                    <AuthDialog>

                        <Button
                            className="w-full font-semibold py-6 text-lg"
                        >
                            Login or Signup
                        </Button>
                    </AuthDialog>
                </CardFooter>
            </Card>
        </div>
    );
}