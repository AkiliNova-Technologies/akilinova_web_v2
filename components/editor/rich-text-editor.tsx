"use client"

import { useEffect } from "react"
import { EditorContent, useEditor } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import Link from "@tiptap/extension-link"
import Image from "@tiptap/extension-image"
import Underline from "@tiptap/extension-underline"
import Placeholder from "@tiptap/extension-placeholder"
import {
  Bold,
  Heading1,
  Heading2,
  ImageIcon,
  Italic,
  LinkIcon,
  List,
  ListOrdered,
  Quote,
  Redo,
  Undo,
  Underline as UnderlineIcon,
  Code,
  Terminal,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { MediaSelectorDialog } from "@/components/media/media-selector-dialog"

type MediaAsset = {
  id: string
  name: string
  url: string
  mimeType: string
  size: number
  folder?: string | null
}

interface RichTextEditorProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  mediaAssets?: MediaAsset[]
}

export function RichTextEditor({
  value,
  onChange,
  placeholder = "Start writing your blog post...",
  mediaAssets = [],
}: RichTextEditorProps) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        // Default configurations work out of the box with tailwind prose
      }),
      Underline,
      Link.configure({
        openOnClick: false,
        autolink: true,
        linkOnPaste: true,
        HTMLAttributes: {
          class: "text-primary underline underline-offset-4 cursor-pointer",
        },
      }),
      Image.configure({
        HTMLAttributes: {
          class: "rounded-xl max-w-full my-4 border shadow-sm",
        },
      }),
      Placeholder.configure({
        placeholder,
      }),
    ],
    content: value,
    editorProps: {
      attributes: {
        class:
          "prose prose-sm sm:prose-base dark:prose-invert max-w-none min-h-[420px] p-5 focus:outline-none",
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML())
    },
  })

  // Keep value inside editor updated if state is changed externally
  useEffect(() => {
    if (!editor) return

    if (value !== editor.getHTML()) {
      editor.commands.setContent(value || "", { emitUpdate: false })
    }
  }, [value, editor])

  if (!editor) return null

  const handleLinkAction = () => {
    // If text already contains a link, clicking the link button removes it
    if (editor.isActive("link")) {
      editor.chain().focus().unsetLink().run()
      return
    }

    const previousUrl = editor.getAttributes("link").href
    const url = window.prompt("Enter link URL", previousUrl || "https://")

    if (url === null) return

    if (url.trim() === "") {
      editor.chain().focus().unsetLink().run()
      return
    }

    editor.chain().focus().setLink({ href: url.trim() }).run()
  }

  return (
    <div className="overflow-hidden rounded-2xl border bg-background transition-colors focus-within:border-primary/50">
      {/* Rich Text Toolbar Container */}
      <div className="flex flex-wrap items-center gap-1 border-b bg-muted/30 p-2 sticky top-0 z-10 backdrop-blur-sm">
        
        {/* Inline Formatting */}
        <ToolbarButton
          active={editor.isActive("bold")}
          onClick={() => editor.chain().focus().toggleBold().run()}
          title="Bold"
        >
          <Bold className="size-4" />
        </ToolbarButton>

        <ToolbarButton
          active={editor.isActive("italic")}
          onClick={() => editor.chain().focus().toggleItalic().run()}
          title="Italic"
        >
          <Italic className="size-4" />
        </ToolbarButton>

        <ToolbarButton
          active={editor.isActive("underline")}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          title="Underline"
        >
          <UnderlineIcon className="size-4" />
        </ToolbarButton>

        <div className="w-px h-4 bg-border mx-1" />

        {/* Structural Typography */}
        <ToolbarButton
          active={editor.isActive("heading", { level: 1 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          title="Heading 1"
        >
          <Heading1 className="size-4" />
        </ToolbarButton>

        <ToolbarButton
          active={editor.isActive("heading", { level: 2 })}
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          title="Heading 2"
        >
          <Heading2 className="size-4" />
        </ToolbarButton>

        <div className="w-px h-4 bg-border mx-1" />

        {/* Block Elements */}
        <ToolbarButton
          active={editor.isActive("bulletList")}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          title="Bullet List"
        >
          <List className="size-4" />
        </ToolbarButton>

        <ToolbarButton
          active={editor.isActive("orderedList")}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          title="Numbered List"
        >
          <ListOrdered className="size-4" />
        </ToolbarButton>

        <ToolbarButton
          active={editor.isActive("blockquote")}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          title="Quote"
        >
          <Quote className="size-4" />
        </ToolbarButton>

        <div className="w-px h-4 bg-border mx-1" />

        {/* Code & Rich Assets */}
        <ToolbarButton
          active={editor.isActive("code")}
          onClick={() => editor.chain().focus().toggleCode().run()}
          title="Inline Code"
        >
          <Code className="size-4" />
        </ToolbarButton>

        <ToolbarButton
          active={editor.isActive("codeBlock")}
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          title="Code Block"
        >
          <Terminal className="size-4" />
        </ToolbarButton>

        <ToolbarButton
          active={editor.isActive("link")}
          onClick={handleLinkAction}
          title={editor.isActive("link") ? "Remove Link" : "Insert Link"}
        >
          <LinkIcon className="size-4" />
        </ToolbarButton>

        <MediaSelectorDialog
          assets={mediaAssets}
          triggerLabel=""
          onSelect={(asset) => {
            editor.chain().focus().setImage({
              src: asset.url,
              alt: asset.name,
            }).run()
          }}
          trigger={
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-8 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
              title="Insert Image"
              onMouseDown={(e) => e.preventDefault()}
            >
              <ImageIcon className="size-4" />
            </Button>
          }
        />

        {/* History Controls */}
        <div className="ml-auto flex items-center gap-1">
          <ToolbarButton
            onClick={() => editor.chain().focus().undo().run()}
            disabled={!editor.can().undo()}
            title="Undo"
          >
            <Undo className="size-4" />
          </ToolbarButton>

          <ToolbarButton
            onClick={() => editor.chain().focus().redo().run()}
            disabled={!editor.can().redo()}
            title="Redo"
          >
            <Redo className="size-4" />
          </ToolbarButton>
        </div>
      </div>

      {/* Editor Content Box */}
      <div className="bg-background cursor-text" onClick={() => editor.commands.focus()}>
        <EditorContent editor={editor} />
      </div>
    </div>
  )
}

interface ToolbarButtonProps {
  active?: boolean
  disabled?: boolean
  onClick: () => void
  children: React.ReactNode
  title?: string
}

function ToolbarButton({
  active,
  disabled,
  onClick,
  children,
  title,
}: ToolbarButtonProps) {
  return (
    <Button
      type="button"
      variant={active ? "secondary" : "ghost"}
      size="icon"
      disabled={disabled}
      title={title}
      // Keeps input focused when clicking text tools
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={cn(
        "size-8 rounded-lg text-muted-foreground transition-all hover:bg-muted hover:text-foreground",
        active && "bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary"
      )}
    >
      {children}
    </Button>
  )
}