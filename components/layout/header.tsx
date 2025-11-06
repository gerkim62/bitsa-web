"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { app } from "@/shared/constants";
import AuthDialog from "@/features/auth/components/auth-dialog";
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
    const { showNav } = useScrollAwareNav();

    return (
        <header
            className={cn(
                "sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 transition-transform duration-300",
                showNav ? "translate-y-0" : "-translate-y-full"
            )}
        >
            <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
                {/* Logo */}
                <Link href="/" className="flex items-center space-x-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <span className="text-lg font-bold">{app.name.charAt(0)}</span>
                    </div>
                    <span className="text-xl font-bold text-foreground">{app.name}</span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden items-center space-x-6 md:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Desktop Auth Button */}
                <div className="hidden md:flex">
                    <AuthDialog>
                        <Button variant="default" size="sm">
                            Sign In
                        </Button>
                    </AuthDialog>
                </div>

                {/* Mobile Menu */}
                <Sheet open={isOpen} onOpenChange={setIsOpen}>
                    <SheetTrigger asChild className="md:hidden">
                        <Button variant="ghost" size="icon" aria-label="Toggle menu">
                            {isOpen ? (
                                <X className="h-5 w-5" />
                            ) : (
                                <Menu className="h-5 w-5" />
                            )}
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="right" className="w-[250px] sm:w-[300px]">
                        <div className="flex flex-col space-y-4 mt-6">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-base font-medium text-foreground transition-colors hover:text-primary"
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <div className="pt-4 border-t">
                                <AuthDialog>
                                    <Button variant="default" className="w-full">
                                        Sign In
                                    </Button>
                                </AuthDialog>
                            </div>
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
        </header>
    );
}
