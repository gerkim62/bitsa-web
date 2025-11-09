"use client";

import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const CreateAnnouncementDialog = ({ children }) => {
    return (
        <Dialog>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle className="text-xl sm:text-2xl">
                        New Announcement
                    </DialogTitle>
                    <DialogDescription>
                        Create a new announcement for your users.
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="create-title">Title</Label>
                        <Input
                            id="create-title"
                            placeholder="Enter announcement title"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="create-content">Content</Label>
                        <Textarea
                            id="create-content"
                            placeholder="Enter announcement content"
                            rows={6}
                            className="resize-none"
                        />
                    </div>
                </div>
                <DialogFooter className="flex-col sm:flex-row gap-2">
                    <Button variant="outline" className="w-full sm:w-auto">
                        Cancel
                    </Button>
                    <Button onClick={() => { }} className="w-full sm:w-auto">
                        Create Announcement
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default CreateAnnouncementDialog;