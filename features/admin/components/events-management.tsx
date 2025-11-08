import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Construction } from "lucide-react";

export function EventsManagement() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Construction className="h-5 w-5" />
                    Events Management
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Events management features coming soon...</p>
            </CardContent>
        </Card>
    );
}