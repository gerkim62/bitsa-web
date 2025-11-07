import React from 'react';
import { Users, ArrowRight, Zap } from 'lucide-react';
import AuthDialog from '@/features/auth/components/auth-dialog';
import { SignedIn, SignedOut } from '@/features/auth/components';
import Link from 'next/link';
import { ClientOnly } from '@/components/client-only';

export default function CTASection() {
    return (
        <div className="relative px-6 sm:px-10 py-16 md:py-20 text-center overflow-hidden bg-linear-to-br from-accent via-background to-accent">
            {/* Subtle animated circles */}
            <div className="absolute top-10 left-10 w-72 h-72 bg-muted/30 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-muted/30 rounded-full blur-3xl [animation-delay:1s] animate-pulse"></div>

            {/* Content */}
            <div className="relative z-10">
                {/* Icon with subtle glow effect */}
                <div className="inline-block relative mb-6">
                    <div className="absolute inset-0 bg-primary/10 blur-xl rounded-full scale-150"></div>
                    <div className="relative p-4 bg-card backdrop-blur-sm rounded-2xl shadow-lg border border-border">
                        <Users className="w-12 h-12 md:w-14 md:h-14 text-primary" strokeWidth={1.5} />
                    </div>
                </div>

                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 tracking-tight">
                    Join the <span className="text-primary whitespace-nowrap">BITSA Community</span>
                </h2>

                <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                    Sign in to access member-exclusive events, articles, and updates.
                    <span className="block mt-1 font-medium text-foreground/80">Connect with fellow IT enthusiasts today.</span>
                </p>

                {/* CTA Buttons */}
                <ClientOnly>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <SignedOut>
                            <div className="inline-block relative group">
                                <div className="absolute -inset-1 bg-primary/20 rounded-xl blur opacity-50 group-hover:opacity-75 transition duration-300"></div>
                                <AuthDialog>
                                    <button className="relative px-8 py-4 bg-primary text-primary-foreground text-base font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2">
                                        Sign In Now
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </AuthDialog>
                            </div>
                        </SignedOut>
                        <SignedIn>
                            <Link href="/dashboard" className="inline-block relative group">
                                <div className="absolute -inset-1 bg-primary/20 rounded-xl blur opacity-50 group-hover:opacity-75 transition duration-300"></div>
                                <button className="relative px-8 py-4 bg-primary text-primary-foreground text-base font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2">
                                    Go to Dashboard
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </Link>
                        </SignedIn>
                    </div>
                </ClientOnly>

                {/* Feature badges */}
                <div className="mt-8 flex flex-wrap justify-center gap-6 text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium">Exclusive Events</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium">Instant Access</span>
                    </div>
                </div>
            </div>
        </div>
    );
}