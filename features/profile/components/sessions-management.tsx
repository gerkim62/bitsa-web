"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { authClient } from "@/lib/auth-client";
import { ErrorUI } from "@/components/error-ui";
import { Monitor, Smartphone, Tablet, Globe, Shield, LogOut, AlertTriangle, RefreshCw } from "lucide-react";
import { formatDateTime } from "@/lib/formaters";
import { toast } from "sonner";
import { useRouter } from "nextjs-toploader/app";
import { useTransition } from "react";

interface Session {
    id: string;
    token: string;
    userId: string;
    expiresAt: Date;
    ipAddress?: string | null;
    userAgent?: string | null;
    createdAt: Date;
    updatedAt: Date;
    deviceInfo: {
        device: string;
        browser: string;
        os: string;
    };
    isCurrentSession: boolean;
}

interface SessionsManagementProps {
    sessions: Session[];
    sessionsError: boolean;
}

export default function SessionsManagement({ sessions, sessionsError }: SessionsManagementProps) {
    const [revoking, setRevoking] = useState<string | null>(null);
    const [isRefreshing, startTransition] = useTransition();
    const router = useRouter();

    const handleRevokeSession = async (token: string) => {
        setRevoking(token);
        try {
            await authClient.revokeSession({ token });
            toast.success("Session revoked successfully");
            // Refresh the page to get updated sessions
            startTransition(() => {
                router.refresh();
            });
        } catch {
            toast.error("Failed to revoke session");
        } finally {
            setRevoking(null);
        }
    };

    const handleRevokeOtherSessions = async () => {
        setRevoking("others");
        try {
            await authClient.revokeOtherSessions();
            toast.success("Other sessions revoked successfully");
            // Refresh the page to get updated sessions
            startTransition(() => {
                router.refresh();
            });
        } catch {
            toast.error("Failed to revoke other sessions");
        } finally {
            setRevoking(null);
        }
    };

    const handleRevokeAllSessions = async () => {
        setRevoking("all");
        try {
            await authClient.revokeSessions();
            toast.success("All sessions revoked successfully");
            // Refresh the page to get updated sessions
            startTransition(() => {
                router.refresh();
            });
        } catch {
            toast.error("Failed to revoke all sessions");
        } finally {
            setRevoking(null);
        }
    };

    const getDeviceIcon = (deviceType: string) => {
        if (deviceType.toLowerCase().includes("mobile") || deviceType.toLowerCase().includes("phone")) {
            return <Smartphone className="h-4 w-4" />;
        }
        if (deviceType.toLowerCase().includes("tablet")) {
            return <Tablet className="h-4 w-4" />;
        }
        return <Monitor className="h-4 w-4" />;
    };

    if (sessionsError) {
        return (
            <Card className="shadow-lg">
                <CardHeader className="pb-4">
                    <CardTitle className="flex items-center gap-3">
                        <Shield className="h-5 w-5 text-primary" />
                        <span>Active Sessions</span>
                    </CardTitle>
                    <CardDescription className="text-base">
                        Manage your active sessions across all devices
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <ErrorUI
                        title="Failed to Load Sessions"
                        subtitle="Unable to retrieve your active sessions. This may be a temporary issue."
                        icon={<AlertTriangle className="h-8 w-8" />}
                        refreshLabel="Retry Loading Sessions"
                    />
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="shadow-lg">
            <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-primary" />
                    <span>Active Sessions</span>
                </CardTitle>
                <CardDescription className="text-base">
                    Manage your active sessions across all devices
                </CardDescription>
                <div className="flex flex-col sm:flex-row gap-2 mt-4">
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button
                                variant="outline"
                                size="sm"
                                disabled={revoking === "others" || sessions.filter(s => !s.isCurrentSession).length === 0 || isRefreshing}
                            >
                                {isRefreshing ? (
                                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                                ) : (
                                    <LogOut className="h-4 w-4 mr-2" />
                                )}
                                Log out of all other devices
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Log out of all other devices</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This will sign you out from all other devices. You will remain signed in on this device.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                    onClick={handleRevokeOtherSessions}
                                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                >
                                    Log out of all other devices
                                </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>

                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button
                                variant="destructive"
                                size="sm"
                                disabled={revoking === "all" || isRefreshing}
                            >
                                {isRefreshing ? (
                                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                                ) : (
                                    <AlertTriangle className="h-4 w-4 mr-2" />
                                )}
                                Log out of all devices
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Log out of all devices</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This will sign you out from all devices, including this one. You will need to sign in again.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                    onClick={handleRevokeAllSessions}
                                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                >
                                    Log out of all devices
                                </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                {sessions.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                        No active sessions found
                    </div>
                ) : (
                    sessions.map((session) => (
                        <div
                            key={session.id}
                            className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors gap-4"
                        >
                            <div className="flex items-start gap-4 flex-1">
                                <div className="p-2 rounded-lg bg-primary/10">
                                    {getDeviceIcon(session.deviceInfo.device)}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <p className="font-medium truncate">
                                            {session.deviceInfo.device}
                                        </p>
                                        {session.isCurrentSession && (
                                            <Badge variant="secondary" className="text-xs">
                                                Current Session
                                            </Badge>
                                        )}
                                    </div>
                                    <p className="text-sm text-muted-foreground mb-1">
                                        {session.deviceInfo.browser} on {session.deviceInfo.os}
                                    </p>
                                    <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                                        <span className="flex items-center gap-1">
                                            <Globe className="h-3 w-3" />
                                            {session.ipAddress || "Unknown IP"}
                                        </span>
                                        <span>
                                            Signed in: {formatDateTime(session.createdAt)}
                                        </span>
                                        <span>
                                            Expires: {formatDateTime(session.expiresAt)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            {!session.isCurrentSession && (
                                <div className="flex justify-end sm:justify-start">
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                disabled={revoking === session.token || isRefreshing}
                                            >
                                                <LogOut className="h-4 w-4 mr-2" />
                                                Revoke
                                            </Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Revoke Session</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    This will sign out the session on {session.deviceInfo.device}.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction
                                                    onClick={() => handleRevokeSession(session.token)}
                                                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                                >
                                                    Revoke Session
                                                </AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </CardContent>
        </Card>
    );
}