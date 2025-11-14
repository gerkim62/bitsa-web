import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Clock, FileText, PenSquare, XCircle } from 'lucide-react';
import Link from 'next/link';

interface EmptyStateProps {
  status: 'all' | 'DRAFT' | 'PUBLISHED' | 'PENDING_REVIEW' | 'REJECTED';
}

export function EmptyState({ status }: EmptyStateProps) {
  const messages = {
    all: {
      title: "No articles yet",
      description: "Start writing your first article and share your thoughts with the world.",
      icon: FileText
    },
    DRAFT: {
      title: "No draft articles",
      description: "You don't have any draft articles. Unsubmitted articles are saved here.",
      icon: FileText
    },
    PUBLISHED: {
      title: "No published articles",
      description: "You don't have any published articles yet. Keep writing!",
      icon: CheckCircle
    },
    PENDING_REVIEW: {
      title: "No pending articles",
      description: "You don't have any articles waiting for review.",
      icon: Clock
    },
    REJECTED: {
      title: "No rejected articles",
      description: "None of your articles have been rejected. Great work!",
      icon: XCircle
    }
  };

  const message = messages[status] || messages.all;
  const Icon = message.icon;

  return (
    <Card className="border-dashed">
      <CardContent className="flex flex-col items-center justify-center py-16">
        <div className="rounded-full bg-muted p-4 mb-4">
          <Icon className="h-10 w-10 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-semibold mb-2">{message.title}</h3>
        <p className="text-muted-foreground text-center mb-6 max-w-md">
          {message.description}
        </p>
        <Button asChild>
          <Link href="/write">
            <PenSquare className="mr-2 h-4 w-4" />
            Write Article
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}