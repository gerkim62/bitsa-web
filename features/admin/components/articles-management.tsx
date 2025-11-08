import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Construction } from "lucide-react";

export function ArticlesManagement() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Construction className="h-5 w-5" />
                    Articles Management
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Articles management features coming soon...</p>
            </CardContent>
        </Card>
    );
}