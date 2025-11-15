import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import UpdateProfileDialog from "@/features/profile/components/update-profile-dialog";
import SessionsManagement from "@/features/profile/components/sessions-management";
import ChangePasswordDialog from "@/features/profile/components/change-password-dialog";
import { getServerSessionWithCaching } from "@/lib/cached-auth-fns";
import { listUserSessions } from "@/features/profile/server/sessions";
import { Calendar, Edit, Mail, Shield, User, CheckCircle2 } from "lucide-react";
import { unauthorized } from "next/navigation";
import { formatDate } from "@/lib/formaters";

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

export default async function ProfilePage() {
    const session = await getServerSessionWithCaching();

    if (!session) {
        throw unauthorized();
    }

    const user = session.user;

    // Fetch sessions with device info parsing
    let sessions: Session[] = [];
    let sessionsError = false;
    
    try {
        const sessionsResult = await listUserSessions({});
        if (sessionsResult?.data?.success && sessionsResult.data.payload) {
            sessions = sessionsResult.data.payload;
        } else {
            sessionsError = true;
        }
    } catch {
        sessionsError = true;
    }

    const initials = user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase();

    return (
        <div className="min-h-screen bg-background">
            <div className="container mx-auto py-12 px-4 max-w-4xl">
                {/* Header */}
                <div className="mb-8 space-y-2">
                    <h1 className="text-4xl font-bold tracking-tight">
                        Profile
                    </h1>
                    <p className="text-muted-foreground text-lg">
                        Manage your account settings and preferences
                    </p>
                </div>

                <div className="grid gap-6">
                    {/* Profile Overview Card */}
                    <Card className="shadow-lg">
                        <CardHeader className="pb-4">
                            <CardTitle className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-primary/10">
                                        <User className="h-5 w-5 text-primary" />
                                    </div>
                                    <span>Profile Overview</span>
                                </div>
                                <UpdateProfileDialog initialName={user.name} initialImage={user.image}>
                                    <Button 
                                        variant="outline" 
                                        size="sm"
                                        className="transition-colors"
                                    >
                                        <Edit className="h-4 w-4 mr-2" />
                                        Edit Profile
                                    </Button>
                                </UpdateProfileDialog>
                            </CardTitle>
                            <CardDescription className="text-base">
                                Your basic account information and settings
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {/* Avatar and Name Section */}
                            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 p-4 sm:p-6 rounded-xl bg-muted/50 border">
                                <div className="relative">
                                    <Avatar className="h-20 w-20 sm:h-24 sm:w-24 ring-4 ring-background shadow-lg">
                                        <AvatarImage src={user.image || undefined} alt={user.name} />
                                        <AvatarFallback className="text-xl sm:text-2xl font-bold bg-primary text-primary-foreground">
                                            {initials}
                                        </AvatarFallback>
                                    </Avatar>
                                    {user.emailVerified && (
                                        <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1.5 ring-4 ring-background">
                                            <CheckCircle2 className="h-4 w-4 text-white" />
                                        </div>
                                    )}
                                </div>
                                <div className="flex-1 text-center sm:text-left">
                                    <h3 className="text-xl sm:text-2xl font-bold mb-1">{user.name}</h3>
                                    <p className="text-muted-foreground text-sm sm:text-base">{user.email}</p>
                                    <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-3">
                                        <Badge 
                                            variant="secondary" 
                                            className="capitalize"
                                        >
                                            {user.role.toLowerCase()}
                                        </Badge>
                                        {user.emailVerified && (
                                            <Badge 
                                                variant="secondary"
                                                className="bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300"
                                            >
                                                <CheckCircle2 className="h-3 w-3 mr-1" />
                                                Verified
                                            </Badge>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <Separator />

                            {/* Account Details Grid */}
                            <div className="grid gap-4 md:grid-cols-2">
                                {/* Email Card */}
                                <div className="group p-4 rounded-lg border hover:border-primary/50 hover:shadow-md transition-all duration-200">
                                    <div className="flex items-start gap-3">
                                        <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                                            <Mail className="h-5 w-5 text-primary" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-muted-foreground mb-1">Email Address</p>
                                            <p className="text-sm font-semibold truncate">{user.email}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Role Card */}
                                <div className="group p-4 rounded-lg border hover:border-primary/50 hover:shadow-md transition-all duration-200">
                                    <div className="flex items-start gap-3">
                                        <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                                            <Shield className="h-5 w-5 text-primary" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-muted-foreground mb-1">Account Role</p>
                                            <p className="text-sm font-semibold capitalize">{user.role.toLowerCase()}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Password Card */}
                                <div className="group p-4 rounded-lg border hover:border-primary/50 hover:shadow-md transition-all duration-200">
                                    <div className="flex items-start gap-3">
                                        <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                                            <Shield className="h-5 w-5 text-primary" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-muted-foreground mb-1">Password</p>
                                            <p className="text-sm text-muted-foreground mb-3">Last updated recently</p>
                                            <ChangePasswordDialog>
                                                <Button variant="outline" size="sm">
                                                    Change Password
                                                </Button>
                                            </ChangePasswordDialog>
                                        </div>
                                    </div>
                                </div>

                                {/* Member Since Card */}
                                <div className="group p-4 rounded-lg border hover:border-primary/50 hover:shadow-md transition-all duration-200 md:col-span-2">
                                    <div className="flex items-start gap-3">
                                        <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                                            <Calendar className="h-5 w-5 text-primary" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-muted-foreground mb-1">Member Since</p>
                                            <p className="text-sm font-semibold">
                                                {formatDate(user.createdAt)}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Sessions Management */}
                    <SessionsManagement sessions={sessions} sessionsError={sessionsError} />
                </div>
            </div>
        </div>
    );
}