import { Button } from '@/components/ui/button';
import { AlertCircle, Home, ShieldAlert } from 'lucide-react';
import Link from 'next/link';

export default function Error403Page() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-6 py-4">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/">← Back to Home</Link>
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="max-w-xl w-full space-y-6 text-center">
          {/* Icon */}
          <div className="flex justify-center">
            <div className="rounded-full bg-destructive/10 p-5">
              <ShieldAlert className="w-12 h-12 text-destructive" strokeWidth={2} />
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-2">
            <h1 className="text-5xl font-bold text-foreground">
              Oops!
            </h1>
            <h2 className="text-xl font-semibold text-muted-foreground">
              Access Denied
            </h2>
            <p className="text-sm text-muted-foreground font-mono">
              403 - Forbidden
            </p>
          </div>

          {/* Description */}
          <p className="text-muted-foreground leading-relaxed">
            We&apos;re sorry, but you don&apos;t have access to the requested resource or action. 
            This area is restricted and requires special access privileges.
          </p>

          {/* Warning Alert */}
          <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 text-left">
            <div className="flex gap-3">
              <AlertCircle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
              <p className="text-sm text-foreground">
                <strong>Please note:</strong> Repeated unauthorized access attempts may result 
                in your account being temporarily or permanently banned. We take security 
                seriously to protect our community.
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-center pt-2">
            <Button size="lg" className="gap-2" asChild>
              <Link href="/">
                <Home className="w-4 h-4" />
                Return to Home
              </Link>
            </Button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t">
        <div className="container mx-auto px-6 py-4 text-center text-sm text-muted-foreground">
          Error Code: 403
        </div>
      </footer>
    </div>
  );
}