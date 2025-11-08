"use client";

import React from 'react';
import { useEditor, EditorContent, Editor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Placeholder from '@tiptap/extension-placeholder';
import Highlight from '@tiptap/extension-highlight';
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
    Highlighter
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface RichEditorProps {
    initialContent?: string;
    placeholder?: string;
    onSave?: (html: string) => void;
    onChange?: (html: string) => void;
    className?: string;
}

const MenuBar = ({ editor }: { editor: Editor | null }) => {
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
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleBold().run()}
                className={editor.isActive('bold') ? 'bg-accent' : ''}
            >
                <Bold className="h-4 w-4" />
            </Button>

            <Button
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleItalic().run()}
                className={editor.isActive('italic') ? 'bg-accent' : ''}
            >
                <Italic className="h-4 w-4" />
            </Button>

            <Button
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleStrike().run()}
                className={editor.isActive('strike') ? 'bg-accent' : ''}
            >
                <Strikethrough className="h-4 w-4" />
            </Button>

            <Button
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleCode().run()}
                className={editor.isActive('code') ? 'bg-accent' : ''}
            >
                <Code className="h-4 w-4" />
            </Button>

            <div className="w-px h-6 bg-border mx-1" />

            <Button
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                className={editor.isActive('heading', { level: 1 }) ? 'bg-accent' : ''}
            >
                <Heading1 className="h-4 w-4" />
            </Button>

            <Button
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                className={editor.isActive('heading', { level: 2 }) ? 'bg-accent' : ''}
            >
                <Heading2 className="h-4 w-4" />
            </Button>

            <div className="w-px h-6 bg-border mx-1" />

            <Button
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleBulletList().run()}
                className={editor.isActive('bulletList') ? 'bg-accent' : ''}
            >
                <List className="h-4 w-4" />
            </Button>

            <Button
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleOrderedList().run()}
                className={editor.isActive('orderedList') ? 'bg-accent' : ''}
            >
                <ListOrdered className="h-4 w-4" />
            </Button>

            <Button
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleBlockquote().run()}
                className={editor.isActive('blockquote') ? 'bg-accent' : ''}
            >
                <Quote className="h-4 w-4" />
            </Button>

            <div className="w-px h-6 bg-border mx-1" />

            <Button
                variant="ghost"
                size="sm"
                onClick={setLink}
            >
                <Link2 className="h-4 w-4" />
            </Button>

            <Button
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().unsetLink().run()}
                disabled={!editor.isActive('link')}
            >
                <Link2Off className="h-4 w-4" />
            </Button>

            <div className="w-px h-6 bg-border mx-1" />

            <Button
                variant="ghost"
                size="sm"
                onClick={() => toggleHighlight('yellow')}
                className={editor.isActive('highlight', { color: 'yellow' }) ? 'bg-accent' : ''}
            >
                <Highlighter className="h-4 w-4" />
            </Button>

            <Button
                variant="ghost"
                size="sm"
                onClick={() => toggleHighlight('green')}
                className={editor.isActive('highlight', { color: 'green' }) ? 'bg-accent' : ''}
            >
                <Highlighter className="h-4 w-4" />
            </Button>

            <Button
                variant="ghost"
                size="sm"
                onClick={() => toggleHighlight('blue')}
                className={editor.isActive('highlight', { color: 'blue' }) ? 'bg-accent' : ''}
            >
                <Highlighter className="h-4 w-4" />
            </Button>

            <Button
                variant="ghost"
                size="sm"
                onClick={() => toggleHighlight('red')}
                className={editor.isActive('highlight', { color: 'red' }) ? 'bg-accent' : ''}
            >
                <Highlighter className="h-4 w-4" />
            </Button>

            <div className="w-px h-6 bg-border mx-1" />

            <Button
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().undo().run()}
                disabled={!editor.can().undo()}
            >
                <Undo className="h-4 w-4" />
            </Button>

            <Button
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
    initialContent = '<p>Welcome to your blog editor! Start writing...</p>',
    placeholder = 'Start writing your blog post...',
    onSave,
    onChange,
    className
}: RichEditorProps) {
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
        ],
        content: initialContent,
        immediatelyRender: false,
        editorProps: {
            attributes: {
                class: 'typography focus:outline-none min-h-[400px] p-8',
            },
        },
        onUpdate: ({ editor }: { editor: Editor }) => {
            const html = editor.getHTML();
            onChange?.(html);
        },
    });

    const saveContent = () => {
        if (editor) {
            const html = editor.getHTML();
            onSave?.(html);
        }
    };

    return (
        <div className={cn("max-w-5xl mx-auto p-4", className)}>
            <div className="mb-4">
                <h1 className="text-3xl font-bold mb-2">Blog Post Editor</h1>
                <p className="text-muted-foreground">Create and format your blog content</p>
            </div>

            <div className="border border-border rounded-lg overflow-hidden bg-background shadow-sm">
                <MenuBar editor={editor} />
                <EditorContent editor={editor} />
            </div>

            <div className="mt-4 flex gap-2">
                <Button onClick={saveContent}>
                    Save Post
                </Button>
                <Button
                    variant="outline"
                    onClick={() => editor?.commands.clearContent()}
                >
                    Clear Content
                </Button>
            </div>
        </div>
    );
}