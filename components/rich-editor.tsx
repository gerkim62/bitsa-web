"use client";

import React, { useState } from 'react';
import { useEditor, EditorContent, Editor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import Highlight from '@tiptap/extension-highlight';
import { Table, TableRow, TableHeader, TableCell } from '@tiptap/extension-table';
import {
    Bold,
    Italic,
    Strikethrough,
    Code,
    Heading1,
    Heading2,
    List,
    ListOrdered,
    Quote,
    Undo,
    Redo,
    Link2,
    Link2Off,
    Highlighter,
    Table as TableIcon,
    Maximize
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface RichEditorProps {
    value?: string;
    placeholder?: string;
    onChange?: (value: string) => void;
    className?: string;
}

const MenuBar = ({ editor, onToggleFullscreen }: { editor: Editor | null, onToggleFullscreen: () => void }) => {
    if (!editor) return null;

    const setLink = () => {
        const url = window.prompt('Enter URL:');
        if (url) {
            editor.chain().focus().setLink({ href: url }).run();
        }
    };

    const toggleHighlight = (color: string) => {
        if (editor.isActive('highlight', { color })) {
            editor.chain().focus().unsetMark('highlight').run();
        } else {
            editor.chain().focus().setMark('highlight', { color }).run();
        }
    };

    return (
        <div className="border-b border-border p-2 flex flex-wrap gap-1 bg-muted">
            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleBold().run()}
                className={editor.isActive('bold') ? 'bg-accent' : ''}
            >
                <Bold className="h-4 w-4" />
            </Button>

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleItalic().run()}
                className={editor.isActive('italic') ? 'bg-accent' : ''}
            >
                <Italic className="h-4 w-4" />
            </Button>

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleStrike().run()}
                className={editor.isActive('strike') ? 'bg-accent' : ''}
            >
                <Strikethrough className="h-4 w-4" />
            </Button>

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleCode().run()}
                className={editor.isActive('code') ? 'bg-accent' : ''}
            >
                <Code className="h-4 w-4" />
            </Button>

            <div className="w-px h-6 bg-border mx-1" />

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                className={editor.isActive('heading', { level: 1 }) ? 'bg-accent' : ''}
            >
                <Heading1 className="h-4 w-4" />
            </Button>

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                className={editor.isActive('heading', { level: 2 }) ? 'bg-accent' : ''}
            >
                <Heading2 className="h-4 w-4" />
            </Button>

            <div className="w-px h-6 bg-border mx-1" />

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleBulletList().run()}
                className={editor.isActive('bulletList') ? 'bg-accent' : ''}
            >
                <List className="h-4 w-4" />
            </Button>

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleOrderedList().run()}
                className={editor.isActive('orderedList') ? 'bg-accent' : ''}
            >
                <ListOrdered className="h-4 w-4" />
            </Button>

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleBlockquote().run()}
                className={editor.isActive('blockquote') ? 'bg-accent' : ''}
            >
                <Quote className="h-4 w-4" />
            </Button>

            <div className="w-px h-6 bg-border mx-1" />

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}
            >
                <TableIcon className="h-4 w-4" />
            </Button>

            <div className="w-px h-6 bg-border mx-1" />

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={setLink}
            >
                <Link2 className="h-4 w-4" />
            </Button>

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().unsetLink().run()}
                disabled={!editor.isActive('link')}
            >
                <Link2Off className="h-4 w-4" />
            </Button>

            <div className="w-px h-6 bg-border mx-1" />

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => toggleHighlight('yellow')}
                className={editor.isActive('highlight', { color: 'yellow' }) ? 'bg-accent' : ''}
            >
                <Highlighter className="h-4 w-4" />
            </Button>

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => toggleHighlight('green')}
                className={editor.isActive('highlight', { color: 'green' }) ? 'bg-accent' : ''}
            >
                <Highlighter className="h-4 w-4" />
            </Button>

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => toggleHighlight('blue')}
                className={editor.isActive('highlight', { color: 'blue' }) ? 'bg-accent' : ''}
            >
                <Highlighter className="h-4 w-4" />
            </Button>

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => toggleHighlight('red')}
                className={editor.isActive('highlight', { color: 'red' }) ? 'bg-accent' : ''}
            >
                <Highlighter className="h-4 w-4" />
            </Button>

            <div className="w-px h-6 bg-border mx-1" />

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={onToggleFullscreen}
            >
                <Maximize className="h-4 w-4" />
            </Button>

            <div className="w-px h-6 bg-border mx-1" />

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().undo().run()}
                disabled={!editor.can().undo()}
            >
                <Undo className="h-4 w-4" />
            </Button>

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().redo().run()}
                disabled={!editor.can().redo()}
            >
                <Redo className="h-4 w-4" />
            </Button>
        </div>
    );
};

export default function RichEditor({
    value = '<p></p>',
    placeholder = 'Start writing...',
    onChange,
    className
}: RichEditorProps) {
    const [isFullscreen, setIsFullscreen] = useState(false);

    const editor = useEditor({
        extensions: [
            StarterKit,
            Link.configure({
                openOnClick: false,
            }),
            Placeholder.configure({
                placeholder,
            }),
            Highlight.configure({ multicolor: true }),
            Table.configure({
                resizable: true,
            }),
            TableRow,
            TableHeader,
            TableCell,
        ],
        content: value,
        immediatelyRender: false,
        editorProps: {
            attributes: {
                class: cn('p-4 w-full', className),
            },
        },
        onUpdate: ({ editor }: { editor: Editor }) => {
            const html = editor.getHTML();
            onChange?.(html);
        },
    });

    return (
        <div className={cn("w-full", isFullscreen ? "fixed inset-0 z-50 bg-background p-8 overflow-auto" : "", )}>
            <div className="border border-border rounded-lg overflow-hidden bg-background shadow-sm">
                <MenuBar editor={editor} onToggleFullscreen={() => setIsFullscreen(!isFullscreen)} />
                <EditorContent className={className} editor={editor} />
            </div>
        </div>
    );
}