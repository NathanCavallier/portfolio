'use client'

import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { TextStyle } from '@tiptap/extension-text-style'
import Color from '@tiptap/extension-color'
import TextAlign from '@tiptap/extension-text-align'
import { 
  BoldIcon, 
  ItalicIcon, 
  UnderlineIcon,
  ListBulletIcon,
  NumberedListIcon,
  CodeBracketIcon,
  ChatBubbleLeftIcon,
  Bars3BottomLeftIcon,
  Bars3Icon,
  Bars3BottomRightIcon
} from '@heroicons/react/24/outline'
import { useEffect, useState } from 'react'

interface WYSIWYGEditorProps {
  content: string
  onChange: (content: string) => void
  placeholder?: string
  minHeight?: string
  maxHeight?: string
  className?: string
}

export default function WYSIWYGEditor({ 
  content, 
  onChange, 
  placeholder = "Commencez à écrire...",
  minHeight = "120px",
  maxHeight = "400px",
  className = ""
}: WYSIWYGEditorProps) {
  const [isClient, setIsClient] = useState(false)
  
  useEffect(() => {
    setIsClient(true)
  }, [])

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3]
        }
      }),
      TextStyle,
      Color,
      TextAlign.configure({
        types: ['heading', 'paragraph']
      })
    ],
    content: content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML())
    },
    editorProps: {
      attributes: {
        class: `prose prose-invert max-w-none focus:outline-none px-4 py-3`,
        style: `min-height: ${minHeight}; max-height: ${maxHeight}; overflow-y: auto;`
      }
    }
  })

  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content)
    }
  }, [content, editor])

  if (!editor) {
    return null
  }

  const toolbarButtons = [
    {
      name: 'bold',
      icon: BoldIcon,
      action: () => editor.chain().focus().toggleBold().run(),
      isActive: () => editor.isActive('bold'),
      tooltip: 'Gras'
    },
    {
      name: 'italic',
      icon: ItalicIcon,
      action: () => editor.chain().focus().toggleItalic().run(),
      isActive: () => editor.isActive('italic'),
      tooltip: 'Italique'
    },
    {
      name: 'code',
      icon: CodeBracketIcon,
      action: () => editor.chain().focus().toggleCode().run(),
      isActive: () => editor.isActive('code'),
      tooltip: 'Code'
    },
    {
      name: 'bulletList',
      icon: ListBulletIcon,
      action: () => editor.chain().focus().toggleBulletList().run(),
      isActive: () => editor.isActive('bulletList'),
      tooltip: 'Liste à puces'
    },
    {
      name: 'orderedList',
      icon: NumberedListIcon,
      action: () => editor.chain().focus().toggleOrderedList().run(),
      isActive: () => editor.isActive('orderedList'),
      tooltip: 'Liste numérotée'
    },
    {
      name: 'blockquote',
      icon: ChatBubbleLeftIcon,
      action: () => editor.chain().focus().toggleBlockquote().run(),
      isActive: () => editor.isActive('blockquote'),
      tooltip: 'Citation'
    },
    {
      name: 'alignLeft',
      icon: Bars3BottomLeftIcon,
      action: () => editor.chain().focus().setTextAlign('left').run(),
      isActive: () => editor.isActive({ textAlign: 'left' }),
      tooltip: 'Aligner à gauche'
    },
    {
      name: 'alignCenter',
      icon: Bars3Icon,
      action: () => editor.chain().focus().setTextAlign('center').run(),
      isActive: () => editor.isActive({ textAlign: 'center' }),
      tooltip: 'Centrer'
    },
    {
      name: 'alignRight',
      icon: Bars3BottomRightIcon,
      action: () => editor.chain().focus().setTextAlign('right').run(),
      isActive: () => editor.isActive({ textAlign: 'right' }),
      tooltip: 'Aligner à droite'
    }
  ]

  if (!isClient || !editor) {
    return (
      <div className={`bg-gray-800/50 border border-gray-700 rounded-lg ${className}`}>
        <div className="flex items-center justify-center h-32 text-gray-500">
          Chargement de l'éditeur...
        </div>
      </div>
    )
  }

  return (
    <div className={`border border-gray-700 rounded-lg bg-gray-800/50 ${className}`}>
      {/* Barre d'outils */}
      <div className="border-b border-gray-700 p-2 flex flex-wrap gap-1">
        {/* Titres */}
        <div className="flex gap-1 mr-4">
          <button
            onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
            className={`
              px-2 py-1 text-xs font-medium rounded transition-colors
              ${editor.isActive('heading', { level: 1 })
                ? 'bg-amber-600 text-white'
                : 'text-gray-400 hover:bg-gray-700 hover:text-white'
              }
            `}
            title="Titre 1"
          >
            H1
          </button>
          <button
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
            className={`
              px-2 py-1 text-xs font-medium rounded transition-colors
              ${editor.isActive('heading', { level: 2 })
                ? 'bg-amber-600 text-white'
                : 'text-gray-400 hover:bg-gray-700 hover:text-white'
              }
            `}
            title="Titre 2"
          >
            H2
          </button>
          <button
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
            className={`
              px-2 py-1 text-xs font-medium rounded transition-colors
              ${editor.isActive('heading', { level: 3 })
                ? 'bg-amber-600 text-white'
                : 'text-gray-400 hover:bg-gray-700 hover:text-white'
              }
            `}
            title="Titre 3"
          >
            H3
          </button>
        </div>

        {/* Séparateur */}
        <div className="w-px h-6 bg-gray-600 mx-2" />

        {/* Boutons d'outils */}
        {toolbarButtons.map((button) => (
          <button
            key={button.name}
            onClick={button.action}
            className={`
              p-1.5 rounded transition-colors
              ${button.isActive()
                ? 'bg-amber-600 text-white'
                : 'text-gray-400 hover:bg-gray-700 hover:text-white'
              }
            `}
            title={button.tooltip}
          >
            <button.icon className="w-4 h-4" />
          </button>
        ))}

        {/* Séparateur */}
        <div className="w-px h-6 bg-gray-600 mx-2" />

        {/* Couleurs de texte */}
        <div className="flex gap-1">
          {[
            { color: '#ffffff', name: 'Blanc' },
            { color: '#f59e0b', name: 'Ambre' },
            { color: '#3b82f6', name: 'Bleu' },
            { color: '#10b981', name: 'Vert' },
            { color: '#ef4444', name: 'Rouge' },
            { color: '#8b5cf6', name: 'Violet' }
          ].map(({ color, name }) => (
            <button
              key={color}
              onClick={() => editor.chain().focus().setColor(color).run()}
              className={`
                w-6 h-6 rounded border-2 transition-all
                ${editor.isActive('textStyle', { color })
                  ? 'border-white scale-110'
                  : 'border-gray-600 hover:border-gray-400'
                }
              `}
              style={{ backgroundColor: color }}
              title={name}
            />
          ))}
        </div>
      </div>

      {/* Zone d'édition */}
      <div className="relative">
        <EditorContent 
          editor={editor}
          className="text-white"
        />
        {editor.isEmpty && (
          <div className="absolute top-3 left-4 text-gray-500 pointer-events-none">
            {placeholder}
          </div>
        )}
      </div>

      {/* Compteur de caractères */}
      <div className="border-t border-gray-700 px-4 py-2 text-xs text-gray-500 bg-gray-900/50">
        {editor.storage.characterCount?.characters() || content.length} caractères
      </div>
    </div>
  )
}