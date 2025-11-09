"use client";

import { authClient } from "@/lib/auth-client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    CheckCircle2,
    FileText,
    LogOut,
    Mail,
    Shield,
    User,
    XCircle,
} from "lucide-react";
import Link from "next/link";

export function UserButton() {
    const { data: session } = authClient.useSession();

    if (!session?.user) {
        return null;
    }

    const user = session.user;

    // Get user initials for avatar fallback
    const getInitials = (name: string) => {
        return name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase();
    };

    const handleSignOut = async () => {
        await authClient.signOut();
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="ghost"
                    className="relative size-8 rounded-full ring-1 hover:ring-2 ring-offset-2 ring-offset-background ring-primary/20 hover:ring-primary/40 transition-all"
                >
                    <Avatar className="size-10">
                        <AvatarImage src={user.image || undefined} alt={user.name || user.email} />
                        <AvatarFallback className="bg-linear-to-br from-primary to-accent text-primary-foreground font-semibold">
                            {getInitials(user.name || user.email)}
                        </AvatarFallback>
                    </Avatar>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-80" align="end" forceMount>
                <DropdownMenuLabel className="font-normal p-4">
                    <div className="flex items-start space-x-3">
                        <Avatar className="h-12 w-12">
                            <AvatarImage src={user.image || undefined} alt={user.name || user.email} />
                            <AvatarFallback className="bg-linear-to-br from-primary to-accent text-primary-foreground font-semibold">
                                {getInitials(user.name || user.email)}
                            </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col space-y-2 flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                                <p className="text-sm font-semibold leading-none truncate">
                                    {user.name || user.email}
                                </p>
                                <Badge
                                    variant={user.role === "ADMIN" ? "default" : "secondary"}
                                    className="shrink-0"
                                >
                                    {user.role === "ADMIN" ? (
                                        <Shield className="w-3 h-3 mr-1" />
                                    ) : (
                                        <User className="w-3 h-3 mr-1" />
                                    )}
                                    {user.role}
                                </Badge>
                            </div>
                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                <Mail className="w-3 h-3 shrink-0" />
                                <p className="truncate">{user.email}</p>
                            </div>
                            <div className="flex items-center gap-1.5">
                                {user.emailVerified ? (
                                    <>
                                        <CheckCircle2 className="w-3 h-3 text-chart-2" />
                                        <span className="text-xs text-chart-2 font-medium">
                                            Email Verified
                                        </span>
                                    </>
                                ) : (
                                    <>
                                        <XCircle className="w-3 h-3 text-chart-5" />
                                        <span className="text-xs text-chart-5 font-medium">
                                            Email Not Verified
                                        </span>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                    <Link href="/my/profile">
                        <DropdownMenuItem className="cursor-pointer">
                            <User className="mr-2 h-4 w-4" />
                            <span>My Profile</span>
                        </DropdownMenuItem>
                    </Link>
                    <Link href="/my/articles">
                        <DropdownMenuItem className="cursor-pointer">
                            <FileText className="mr-2 h-4 w-4" />
                            <span>My Articles</span>
                        </DropdownMenuItem>
                    </Link>
                    {user.role === "ADMIN" && (
                        <Link href="/admin">
                            <DropdownMenuItem className="cursor-pointer">
                                <Shield className="mr-2 h-4 w-4" />
                                <span>Admin Dashboard</span>
                            </DropdownMenuItem>
                        </Link>
                    )}
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="cursor-pointer text-destructive focus:text-destructive" onClick={handleSignOut}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}