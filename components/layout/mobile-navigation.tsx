"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Calendar, Bell, Image, Mail, ChevronRight, Menu, X, BookOpen } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ThemeSwitcher } from "@/components/theme-switcher";

const menuItems = [
    { name: "Home", href: "/", icon: Home },
    { name: "Events", href: "/events", icon: Calendar },
    { name: "Announcements", href: "/announcements", icon: Bell },
    { name: "Blog", href: "/blog", icon: BookOpen },
    { name: "Gallery", href: "/gallery", icon: Image },
    { name: "Contact", href: "/contact-us", icon: Mail },
];

interface MobileNavigationProps {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
}

export default function MobileNavigation({ isOpen, setIsOpen }: MobileNavigationProps) {
    const pathname = usePathname();

    const isActive = (href: string) => {
        if (href === "/") return pathname === "/";
        return pathname.startsWith(href);
    };

    return (
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Toggle menu"
                    className="relative hover:bg-accent transition-all duration-300 hover:scale-110"
                >
                    <div
                        className={cn(
                            "absolute inset-0 rounded-lg bg-primary/10 opacity-0 transition-opacity",
                            isOpen && "opacity-100"
                        )}
                    />
                    {isOpen ? (
                        <X className="h-5 w-5 relative z-10 transition-transform rotate-90" />
                    ) : (
                        <Menu className="h-5 w-5 relative z-10" />
                    )}
                </Button>
            </SheetTrigger>

            <SheetContent side="right" className="w-[300px] sm:w-[350px] p-4 flex flex-col">
                {/* Header (uses ShadCN's default spacing) */}
                <div className="flex items-center gap-3 mb-4">
                    <div>
                        <h2 className="text-foreground font-semibold text-lg">Menu</h2>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-1 overflow-y-auto">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const active = isActive(item.href);

                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className={cn(
                                    "flex items-center justify-between rounded-xl p-3 transition-colors",
                                    active
                                        ? "bg-primary text-primary-foreground shadow"
                                        : "hover:bg-accent hover:text-accent-foreground"
                                )}
                            >
                                <div className="flex items-center gap-3">
                                    <div
                                        className={cn(
                                            "p-2 rounded-md transition-colors",
                                            active ? "bg-primary-foreground" : "bg-muted"
                                        )}
                                    >
                                        <Icon
                                            className={cn(
                                                "w-4 h-4",
                                                active
                                                    ? "text-primary"
                                                    : "text-muted-foreground group-hover:text-accent-foreground"
                                            )}
                                        />
                                    </div>
                                    <span className="font-medium">{item.name}</span>
                                </div>
                                <ChevronRight
                                    className={cn(
                                        "w-4 h-4 transition-transform",
                                        active
                                            ? "text-primary-foreground/70 translate-x-1"
                                            : "text-muted-foreground group-hover:translate-x-1"
                                    )}
                                />
                            </Link>
                        );
                    })}
                </nav>

                {/* Footer (uses ShadCN's default spacing) */}
                <div className="mt-4 border-t pt-4 space-y-3">
                    <ThemeSwitcher />
                    <Link href="/contact-us" className="bg-muted rounded-xl p-3 block">
                        <p className="text-foreground text-sm font-medium underline">Contact Us?</p>
                    </Link>
                </div>
            </SheetContent>
        </Sheet>
    );
}
