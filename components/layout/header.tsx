"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { app } from "@/shared/constants";
import AuthDialog from "@/features/auth/components/auth-dialog";
import { SignedIn, SignedOut } from "@/features/auth/components";
import { UserButton } from "@/features/auth/components/user-button";
import useScrollAwareNav from "@/hooks/use-scroll-aware-nav";
import { cn } from "@/lib/utils";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/events", label: "Events" },
    { href: "/announcements", label: "Announcements" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact-us", label: "Contact" },
] as const;

export default function PublicHeader() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const { showNav } = useScrollAwareNav();
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setMousePosition({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    const isActive = (href: string) => {
        if (href === "/") return pathname === "/";
        return pathname.startsWith(href);
    };

    return (
        <header
            onMouseMove={handleMouseMove}
            className={cn(
                "group/header sticky top-0 z-50 w-full transition-all duration-500",
                showNav ? "translate-y-0" : "-translate-y-full"
            )}
        >
            {/* Animated background layers */}
            <div className="absolute inset-0 overflow-hidden">
                <div
                    className={cn(
                        "absolute inset-0 bg-primary/5 transition-opacity duration-700",
                        scrolled ? "opacity-100" : "opacity-0"
                    )}
                    style={{
                        background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, hsl(var(--primary) / 0.1), transparent 40%)`,
                    }}
                />
                <div className="absolute inset-0 bg-background/80 backdrop-blur-2xl border-b border-border" />
                <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
            </div>

            <div className="relative container mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6">
                {/* Logo with effects */}
                <Link href="/" className="group/logo relative flex items-center space-x-3 z-10">
                    <div className="relative">
                        <div className="absolute -inset-1 rounded-2xl bg-primary/30 opacity-0 blur-xl transition-all duration-500 group-hover/logo:opacity-100 animate-pulse" />
                        <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-primary shadow-lg transition-all duration-300 group-hover/logo:scale-110 group-hover/logo:rotate-6 group-hover/logo:shadow-primary/50">
                            <span className="text-xl font-black text-primary-foreground drop-shadow-lg">
                                {app.name.charAt(0)}
                            </span>
                            <Sparkles className="absolute -top-1 -right-1 h-4 w-4 text-primary opacity-0 transition-opacity group-hover/logo:opacity-100 animate-pulse" />
                        </div>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xl font-black text-foreground transition-all duration-300 group-hover/logo:tracking-wide group-hover/logo:text-primary">
                            {app.name}
                        </span>
                        <span className="text-[10px] font-medium text-muted-foreground/60 -mt-1 transition-colors group-hover/logo:text-muted-foreground">
                            Where memories live
                        </span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden items-center space-x-2 md:flex">
                    {navLinks.map((link, idx) => {
                        const active = isActive(link.href);
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="group/link relative"
                                style={{ animationDelay: `${idx * 50}ms` }}
                            >
                                <div
                                    className={cn(
                                        "relative px-5 py-2.5 text-sm font-semibold transition-all duration-300 rounded-full overflow-hidden",
                                        active
                                            ? "text-primary-foreground shadow-lg shadow-primary/30"
                                            : "text-muted-foreground hover:text-foreground"
                                    )}
                                >
                                    {/* Active background with shimmer */}
                                    {active && (
                                        <>
                                            <div className="absolute inset-0 bg-primary" />
                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-foreground/30 to-transparent -translate-x-full animate-shimmer" />
                                        </>
                                    )}
                                    
                                    {/* Hover effect - only show on non-active links */}
                                    {!active && (
                                        <div className="absolute inset-0 bg-accent scale-0 rounded-full transition-transform duration-300 group-hover/link:scale-100" />
                                    )}
                                    
                                    <span className="relative z-10 flex items-center gap-1.5">
                                        {link.label}
                                        {active && (
                                            <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground animate-pulse shadow-sm shadow-primary-foreground" />
                                        )}
                                    </span>
                                </div>
                                
                                {/* Floating underline */}
                                {!active && (
                                    <span className="absolute -bottom-1 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-primary transition-all duration-300 group-hover/link:w-3/4" />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Desktop Auth Button */}
                <div className="hidden md:flex relative z-10">
                    <SignedOut>
                        <AuthDialog>
                            <Button 
                                className="relative group/btn overflow-hidden font-semibold px-6 shadow-lg hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:scale-105"
                                size="sm"
                            >
                                <span className="relative z-10">Sign In</span>
                                <div className="absolute inset-0 bg-primary/90 opacity-0 transition-opacity duration-300 group-hover/btn:opacity-100" />
                                <div className="absolute inset-0 bg-linear-to-r from-transparent via-primary-foreground/40 to-transparent -translate-x-full transition-transform duration-700 group-hover/btn:translate-x-full" />
                            </Button>
                        </AuthDialog>
                    </SignedOut>
                    <SignedIn>
                        <UserButton />
                    </SignedIn>
                </div>

                {/* Mobile Menu */}
                <Sheet open={isOpen} onOpenChange={setIsOpen}>
                    <SheetTrigger asChild className="md:hidden relative z-10">
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            aria-label="Toggle menu"
                            className="relative hover:bg-accent transition-all duration-300 hover:scale-110"
                        >
                            <div className={cn(
                                "absolute inset-0 rounded-lg bg-primary/10 opacity-0 transition-opacity",
                                isOpen && "opacity-100"
                            )} />
                            {isOpen ? (
                                <X className="h-5 w-5 relative z-10 transition-transform rotate-90" />
                            ) : (
                                <Menu className="h-5 w-5 relative z-10" />
                            )}
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-[300px] sm:w-[350px] border-r bg-background/95 backdrop-blur-2xl px-6">
                        <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                        <SheetDescription className="sr-only">
                            Navigate through the application using the links below
                        </SheetDescription>
                        <div className="flex flex-col space-y-2 mt-12 px-2">
                            {navLinks.map((link, idx) => {
                                const active = isActive(link.href);
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                        className="group/mobile relative"
                                        style={{ animationDelay: `${idx * 50}ms` }}
                                    >
                                        <div
                                            className={cn(
                                                "relative px-5 py-4 text-base font-semibold transition-all duration-300 rounded-2xl overflow-hidden",
                                                active
                                                    ? "text-primary-foreground"
                                                    : "text-foreground"
                                            )}
                                        >
                                            {active && (
                                                <>
                                                    <div className="absolute inset-0 bg-primary shadow-lg shadow-primary/20" />
                                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-foreground/20 to-transparent -translate-x-full animate-shimmer" />
                                                </>
                                            )}
                                            {!active && (
                                                <div className="absolute inset-0 bg-accent/50 scale-95 rounded-2xl transition-all duration-300 group-hover/mobile:scale-100 group-hover/mobile:bg-accent" />
                                            )}
                                            
                                            <span className="relative z-10 flex items-center justify-between">
                                                {link.label}
                                                {active && (
                                                    <span className="h-2 w-2 rounded-full bg-primary-foreground animate-pulse shadow-sm shadow-primary-foreground" />
                                                )}
                                            </span>
                                        </div>
                                        
                                        {active && (
                                            <div className="absolute left-0 top-1/2 h-12 w-1.5 -translate-y-1/2 rounded-r-full bg-primary shadow-xl shadow-primary/60 animate-pulse" />
                                        )}
                                    </Link>
                                );
                            })}
                            <div className="pt-8">
                                <SignedOut>
                                    <AuthDialog>
                                        <Button 
                                            className="w-full relative group/mobile-btn overflow-hidden font-semibold py-6 shadow-xl hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300"
                                        >
                                            <span className="relative z-10">Sign In</span>
                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-foreground/30 to-transparent -translate-x-full transition-transform duration-700 group-hover/mobile-btn:translate-x-full" />
                                        </Button>
                                    </AuthDialog>
                                </SignedOut>
                                <SignedIn>
                                    <div className="flex justify-center">
                                        <UserButton />
                                    </div>
                                </SignedIn>
                            </div>
                        </div>
                    </SheetContent>
                </Sheet>
            </div>

            <style jsx>{`
                @keyframes shimmer {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(100%); }
                }
                .animate-shimmer {
                    animation: shimmer 3s ease-in-out infinite;
                }
            `}</style>
        </header>
    );
}