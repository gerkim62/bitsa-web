import React from 'react';
import { SearchX, Home, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Error404Page() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-6 py-4">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Link>
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="max-w-xl w-full space-y-6 text-center">
          {/* Icon */}
          <div className="flex justify-center">
            <div className="rounded-full bg-primary/10 p-5">
              <SearchX className="w-12 h-12 text-primary" strokeWidth={2} />
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-2">
            <h1 className="text-5xl font-bold text-foreground">
              Oops!
            </h1>
            <h2 className="text-xl font-semibold text-muted-foreground">
              Page Not Found
            </h2>
            <p className="text-sm text-muted-foreground font-mono">
              404 - Not Found
            </p>
          </div>

          {/* Description */}
          <p className="text-muted-foreground leading-relaxed">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
            Please check the URL or return to the homepage.
          </p>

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
          Error Code: 404
        </div>
      </footer>
    </div>
  );
}