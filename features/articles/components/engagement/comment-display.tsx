"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArticleComment } from "../../schemas/engagement";
import { formatDateTime } from "@/lib/formaters";
import { deleteCommentAction } from "../../actions/delete-comment";
import { authClient } from "@/lib/auth-client";
import { MoreHorizontal, Edit2, Trash2 } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { EditComment } from "./edit-comment";
import { ActionButton } from "@/components/action-button";

interface CommentDisplayProps {
    comment: ArticleComment;
}

export function CommentDisplay({ comment }: CommentDisplayProps) {
    const { data: session } = authClient.useSession();
    const isOwnComment = session?.user?.id === comment.commenter.id;

    return (
        <div className="flex gap-3">
            <Avatar className="h-8 w-8">
                <AvatarImage src={comment.commenter.image || undefined} />
                <AvatarFallback>
                    {comment.commenter.name?.[0]?.toUpperCase() || comment.commenter.email[0].toUpperCase()}
                </AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">
                        {comment.commenter.name || comment.commenter.email}
                    </span>
                    <span className="text-xs text-muted-foreground">
                        {formatDateTime(comment.commentedAt)}
                    </span>
                    {isOwnComment && (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                    <MoreHorizontal className="h-3 w-3" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <EditComment comment={comment}>
                                    <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                        <Edit2 className="h-3 w-3 mr-2" />
                                        Edit
                                    </DropdownMenuItem>
                                </EditComment>
                                <ActionButton
                                    action={deleteCommentAction.bind(null, { commentId: comment.id })}
                                    requireAreYouSure={true}
                                    areYouSureDescription="This will permanently delete your comment."
                                    variant="ghost"
                                    size="sm"
                                    className="w-full justify-start text-destructive hover:text-destructive"
                                >
                                    <Trash2 className="h-3 w-3 mr-2" />
                                    Delete
                                </ActionButton>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    )}
                </div>
                <p className="text-sm whitespace-pre-wrap">{comment.content}</p>
            </div>
        </div>
    );
}