import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Construction } from "lucide-react";

export function ContactManagement() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Construction className="h-5 w-5" />
                    Contact Management
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Contact management features coming soon...</p>
            </CardContent>
        </Card>
    );
}