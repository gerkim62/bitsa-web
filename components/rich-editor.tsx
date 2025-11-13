"use client";

import React, { useState } from 'react';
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
    Highlighter,
    Maximize,
    Minimize
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface RichEditorProps {
    value?: string;
    placeholder?: string;
    onChange?: (value: string) => void;
    className?: string;
}

const MenuBar = ({ editor, onToggleFullscreen, isFullscreen }: { editor: Editor | null, onToggleFullscreen: () => void, isFullscreen: boolean }) => {
    const [, forceUpdate] = useState({});
    
    React.useEffect(() => {
        if (!editor) return;
        
        const update = () => forceUpdate({});
        editor.on('selectionUpdate', update);
        editor.on('transaction', update);
        
        return () => {
            editor.off('selectionUpdate', update);
            editor.off('transaction', update);
        };
    }, [editor]);
    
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
                className={editor.isActive('bold') ? 'bg-red-500 text-white hover:bg-red-600' : ''}
            >
                <Bold className="h-4 w-4" />
            </Button>

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleItalic().run()}
                className={editor.isActive('italic') ? 'bg-red-500 text-white hover:bg-red-600' : ''}
            >
                <Italic className="h-4 w-4" />
            </Button>

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleStrike().run()}
                className={editor.isActive('strike') ? 'bg-red-500 text-white hover:bg-red-600' : ''}
            >
                <Strikethrough className="h-4 w-4" />
            </Button>

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleCode().run()}
                className={editor.isActive('code') ? 'bg-red-500 text-white hover:bg-red-600' : ''}
            >
                <Code className="h-4 w-4" />
            </Button>

            <div className="w-px h-6 bg-border mx-1" />

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                className={editor.isActive('heading', { level: 1 }) ? 'bg-red-500 text-white hover:bg-red-600' : ''}
            >
                <Heading1 className="h-4 w-4" />
            </Button>

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                className={editor.isActive('heading', { level: 2 }) ? 'bg-red-500 text-white hover:bg-red-600' : ''}
            >
                <Heading2 className="h-4 w-4" />
            </Button>

            <div className="w-px h-6 bg-border mx-1" />

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleBulletList().run()}
                className={editor.isActive('bulletList') ? 'bg-red-500 text-white hover:bg-red-600' : ''}
            >
                <List className="h-4 w-4" />
            </Button>

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleOrderedList().run()}
                className={editor.isActive('orderedList') ? 'bg-red-500 text-white hover:bg-red-600' : ''}
            >
                <ListOrdered className="h-4 w-4" />
            </Button>

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => editor.chain().focus().toggleBlockquote().run()}
                className={editor.isActive('blockquote') ? 'bg-red-500 text-white hover:bg-red-600' : ''}
            >
                <Quote className="h-4 w-4" />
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
                className={editor.isActive('highlight', { color: 'yellow' }) ? 'bg-red-500 text-white hover:bg-red-600' : 'hover:bg-yellow-100'}
            >
                <Highlighter className="h-4 w-4 text-yellow-500" />
            </Button>

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => toggleHighlight('green')}
                className={editor.isActive('highlight', { color: 'green' }) ? 'bg-red-500 text-white hover:bg-red-600' : 'hover:bg-green-100'}
            >
                <Highlighter className="h-4 w-4 text-green-500" />
            </Button>

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => toggleHighlight('blue')}
                className={editor.isActive('highlight', { color: 'blue' }) ? 'bg-red-500 text-white hover:bg-red-600' : 'hover:bg-blue-100'}
            >
                <Highlighter className="h-4 w-4 text-blue-500" />
            </Button>

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => toggleHighlight('red')}
                className={editor.isActive('highlight', { color: 'red' }) ? 'bg-red-500 text-white hover:bg-red-600' : 'hover:bg-red-100'}
            >
                <Highlighter className="h-4 w-4 text-red-500" />
            </Button>

            <div className="w-px h-6 bg-border mx-1" />

            <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={onToggleFullscreen}
            >
                {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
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

    React.useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isFullscreen) {
                setIsFullscreen(false);
            }
        };

        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [isFullscreen]);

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
        <div className={cn("w-full", isFullscreen ? "fixed inset-0 z-50 bg-background p-4 sm:p-8 overflow-auto" : "", )}>
            <div className="border border-border rounded-lg overflow-hidden bg-background shadow-sm typography">
                <MenuBar editor={editor} onToggleFullscreen={() => setIsFullscreen(!isFullscreen)} isFullscreen={isFullscreen} />
                <EditorContent className={className} editor={editor} />
            </div>
        </div>
    );
}