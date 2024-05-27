import { Color } from "@tiptap/extension-color";
import ListItem from "@tiptap/extension-list-item";
import TextStyle from "@tiptap/extension-text-style";
import { EditorProvider, useCurrentEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import React from "react";
import { generateHTML, generateJSON } from "@tiptap/html";
import { HardBreak } from "@tiptap/extension-hard-break";
import { Gapcursor } from "@tiptap/extension-gapcursor";

const MenuBar = () => {
  const { editor } = useCurrentEditor();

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
        className={`btn btn-xs ${editor.isActive("bold") ? "is-active" : ""}`}
      >
        bold
      </button>
      <button
        onClick={(e) => {
          editor.chain().focus().toggleItalic().run();
          e.preventDefault();
          return false;
        }}
        disabled={!editor.can().chain().focus().toggleItalic().run()}
        className={`btn btn-xs ${editor.isActive("italic") ? "is-active" : ""}`}
      >
        italic
      </button>
      <button
        onClick={(e) => {
          editor.chain().focus().toggleBulletList().run();
          e.preventDefault();
          return false;
        }}
        className={editor.isActive("bulletList") ? "is-active" : ""}
      >
        bullet list
      </button>
      <button
        onClick={(e) => {
          editor.chain().focus().toggleOrderedList().run();
          e.preventDefault();
          return false;
        }}
        className={editor.isActive("orderedList") ? "is-active" : ""}
      >
        ordered list
      </button>
    </div>
  );
};

const extensions = [
  Color.configure({ types: [TextStyle.name, ListItem.name] }),
  //  TextStyle.configure({ types: [ListItem.name] }),
  StarterKit.configure({
    paragraph: {
      HTMLAttributes: {
        class: "mb-2 inline-block",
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
  }),
  HardBreak.extend({
    addKeyboardShortcuts() {
      return {
        Enter: () => this.editor.commands.setHardBreak(),
      };
    },
  }),
  Gapcursor,
];

export default ({ content, onUpdate }: { content: string; onUpdate: any }) => {
  return (
    <div className={"border-2 rounded p-2 min-h-40"}>
      <EditorProvider
        onUpdate={(e) => {
          onUpdate(generateHTML(e.editor.getJSON(), extensions));
        }}
        slotBefore={<MenuBar />}
        extensions={extensions}
        content={generateJSON(content, extensions)}
      ></EditorProvider>
    </div>
  );
};
