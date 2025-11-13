"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { app } from "@/shared/constants";
import AuthDialog from "@/features/auth/components/auth-dialog";
import { SignedIn, SignedOut } from "@/features/auth/components";
import { UserButton } from "@/features/auth/components/user-button";
import useScrollAwareNav from "@/hooks/use-scroll-aware-nav";
import { Bell } from "lucide-react";
import MobileNavigation from "./mobile-navigation";
import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";
import { ClientOnly } from "@/components/client-only";
import { cn } from "@/lib/utils";

const ThemeSwitcher = dynamic(() => import("@/components/theme-switcher").then(m => ({ default: m.ThemeSwitcher })), { 
  ssr: false,
  loading: () => <Skeleton className="h-8 w-10 rounded-md" />
});

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/events", label: "Events" },
    { href: "/announcements", label: "Announcements" },
    { href: "/blog", label: "Blog" },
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
                <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent" />
            </div>

            <div className="relative container mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6">
                {/* Logo with effects */}
                <Link href="/" className="group/logo relative flex items-center space-x-3 z-10">
                    <div className="relative">
                        <div className="absolute -inset-1 rounded-2xl bg-primary/30 opacity-0 blur-xl transition-all duration-500 group-hover/logo:opacity-100 animate-pulse" />
                        <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-[#ebedec] shadow-lg transition-all duration-300 group-hover/logo:scale-110 group-hover/logo:rotate-6 group-hover/logo:shadow-primary/50 overflow-hidden">
                            <img 
                                src="/logo.jpeg" 
                                alt="BITSA Logo" 
                                className="h-full w-full object-contain"
                            />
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
                <ClientOnly>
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
                                                <div className="absolute inset-0 bg-linear-to-r from-transparent via-primary-foreground/30 to-transparent -translate-x-full animate-shimmer" />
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
                </ClientOnly>

                {/* Desktop Auth and Theme */}
                <div className="hidden md:flex items-center gap-2 relative z-10">
                    <ThemeSwitcher />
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
                        <Link href="/my/notifications" className="relative p-2 rounded-full hover:bg-accent transition-colors">
                            <Bell className="h-5 w-5" />
                        </Link>
                        <UserButton />
                    </SignedIn>
                </div>

                {/* Mobile Menu */}
                <div className="md:hidden flex items-center gap-2 relative z-10">
                    <SignedIn>
                        <Link href="/my/notifications" className="relative p-2 rounded-full hover:bg-accent transition-colors">
                            <Bell className="h-5 w-5" />
                        </Link>
                        <UserButton />
                    </SignedIn>
                    <MobileNavigation isOpen={isOpen} setIsOpen={setIsOpen} />
                </div>
            </div>

            {/* animation moved to global CSS to avoid styled-jsx hydration differences */}
        </header>
    );
}