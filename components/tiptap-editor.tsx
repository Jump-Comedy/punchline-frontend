import { Color } from "@tiptap/extension-color";
import ListItem from "@tiptap/extension-list-item";
import TextStyle from "@tiptap/extension-text-style";
import { EditorContent, useEditor } from "@tiptap/react";
import Underline from "@tiptap/extension-underline";
import StarterKit from "@tiptap/starter-kit";
import React, { useEffect } from "react";
import { generateHTML } from "@tiptap/html";
import {
  FaBold,
  FaItalic,
  FaListOl,
  FaListUl,
  FaQuoteLeft,
  FaUnderline,
} from "react-icons/fa6";

const MenuBar = ({ editor }: { editor: any }) => {
  if (!editor) {
    return null;
  }

  return (
    <div className={"flex gap-x-2 pb-2 border-b-2"}>
      <button
        onClick={(e) => {
          editor.chain().focus().toggleBold().run();
          e.preventDefault();
          return false;
        }}
        disabled={!editor.can().chain().focus().toggleBold().run()}
      >
        {editor.isActive("bold") ? (
          <FaBold className={"bg-gray-800 text-white rounded p-0.5"} />
        ) : (
          <FaBold className={"bg-gray-100 text-black rounded p-0.5"} />
        )}
      </button>
      <button
        onClick={(e) => {
          editor.chain().focus().toggleItalic().run();
          e.preventDefault();
          return false;
        }}
        disabled={!editor.can().chain().focus().toggleItalic().run()}
      >
        {editor.isActive("italic") ? (
          <FaItalic className={"bg-gray-800 text-white rounded p-0.5"} />
        ) : (
          <FaItalic className={"bg-gray-100 text-black rounded p-0.5"} />
        )}{" "}
      </button>

      <button
        onClick={(e) => {
          editor.chain().focus().toggleUnderline().run();
          e.preventDefault();
          return false;
        }}
        disabled={!editor.can().chain().focus().toggleUnderline().run()}
      >
        {editor.isActive("underline") ? (
          <FaUnderline className={"bg-gray-800 text-white rounded p-0.5"} />
        ) : (
          <FaUnderline className={"bg-gray-100 text-black rounded p-0.5"} />
        )}{" "}
      </button>

      <button
        onClick={(e) => {
          editor.chain().focus().toggleBlockquote().run();
          e.preventDefault();
          return false;
        }}
        disabled={!editor.can().chain().focus().toggleBlockquote().run()}
      >
        {editor.isActive("blockquote") ? (
          <FaQuoteLeft className={"bg-gray-800 text-white rounded p-0.5"} />
        ) : (
          <FaQuoteLeft className={"bg-gray-100 text-black rounded p-0.5"} />
        )}{" "}
      </button>

      <button
        onClick={(e) => {
          editor.chain().focus().toggleBulletList().run();
          e.preventDefault();
          return false;
        }}
      >
        {editor.isActive("bulletList") ? (
          <FaListUl className={"bg-gray-800 text-white rounded p-0.5"} />
        ) : (
          <FaListUl className={"bg-gray-100 text-black rounded p-0.5"} />
        )}{" "}
      </button>

      <button
        onClick={(e) => {
          editor.chain().focus().toggleOrderedList().run();
          e.preventDefault();
          return false;
        }}
      >
        {editor.isActive("orderedList") ? (
          <FaListOl className={"bg-gray-800 text-white rounded p-0.5"} />
        ) : (
          <FaListOl className={"bg-gray-100 text-black rounded p-0.5"} />
        )}{" "}
      </button>
    </div>
  );
};

const extensions = [
  Color.configure({ types: [TextStyle.name, ListItem.name] }),
  StarterKit.configure({
    paragraph: {
      HTMLAttributes: {
        class: "mb-2",
      },
    },
    bulletList: {
      HTMLAttributes: {
        class: "list-disc list-inside",
      },
      keepMarks: true,
      keepAttributes: false, // TODO : Making this as `false` becase marks are not preserved when I try to preserve attrs, awaiting a bit of help
    },
    orderedList: {
      HTMLAttributes: {
        class: "list-decimal list-inside",
      },
      keepMarks: true,
      keepAttributes: false, // TODO : Making this as `false` becase marks are not preserved when I try to preserve attrs, awaiting a bit of help
    },
    blockquote: {
      HTMLAttributes: {
        class: "border-l-2 border-gray-300 pl-4 ml-4",
      },
    },
  }),
  Underline,
];

export default function TiptapEditor({
  content,
  onUpdate,
  height,
}: {
  content: string;
  onUpdate: any;
  height?: number;
}) {
  const editor = useEditor({
    extensions,
    content,
    onBlur: (e) => onUpdate(generateHTML(e.editor.getJSON(), extensions)),
  });

  useEffect(() => {
    if (!editor) return;
    editor.commands.setContent(content);
  }, [content]);
  return (
    <div
      className={"border-2 rounded p-2 min-h-40 block overflow-scroll"}
      style={{ height }}
    >
      <MenuBar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
}
