import { faTimes } from "@fortawesome/pro-light-svg-icons";
import {
  faArrowTurnDownRight,
  faBold,
  faItalic,
  faListOl,
  faListUl,
  faQuoteRight,
  faSend,
  faStrikethrough,
} from "@fortawesome/pro-regular-svg-icons";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Mention from "@tiptap/extension-mention";
import TextAlign from "@tiptap/extension-text-align";
import { Editor, EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import React, { Fragment, useCallback, useMemo, useState } from "react";

import styles from "./Message.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import useImage from "hooks/utils/useImage";
import suggestion from "./partials/Mentions";
import getBtnClass from "./utils/getBtnClass";
import ImageTool from "./partials/Image";
import LinkTool from "./partials/Link";

interface DocumentEditorProps {
  onClick: (editor: Editor, images: string[], saveImages: () => void) => void;
  onResize?: () => void;
}

const MessageForm = (props: DocumentEditorProps) => {
  const { onClick, onResize } = props;

  const [mentions, setMentions] = useState([]);
  const { images, setImages, postImages } = useImage([]);
  const imageBlobs = useMemo(() => {
    return images.map((image) => ({ file: image, blob: URL.createObjectURL(image as File) }));
  }, [images]);

  const handleMentions = useCallback(
    (mention) => {
      if (!mentions.includes(mention.id)) {
        setMentions((mentions) => [...mentions, mention.id]);
      }
    },
    [mentions],
  );

  console.log(mentions);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({}),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Link.configure({
        openOnClick: false,
      }),
      Mention.configure({
        HTMLAttributes: {
          class: styles.mention,
        },
        suggestion: suggestion(handleMentions),
        // renderLabel({ options, node }) {
        //   console.log(options, node);
        //   return `Hello WOreld`;
        // },
      }),
      Image,
    ],
    autofocus: true,
    content: ``,
  });

  const onEnterPress = (e: React.KeyboardEvent<HTMLDivElement>) => {
    /**
     * Enter was pressed
     * Editor is focused
     * Enter + Shift was not pressed together
     */
    if (e.keyCode === 13 && editor?.isFocused && !e.shiftKey) {
      onSubmit();
    } else {
      if (onResize) onResize();
    }
  };

  const onSubmit = async () => {
    if (!editor) return;
    // const images = await postImages();
    onClick(
      editor,
      imageBlobs.map((image) => image.blob),
      postImages,
    );
    setImages([]);
  };

  const onRemoveImage = (image: File) => {
    const newImages = images.filter(
      (img) =>
        (img as File).name !== image.name &&
        (img as File).lastModified !== image.lastModified &&
        image.size !== (img as File).size,
    );

    setImages(newImages);
  };

  if (!editor) return <Fragment />;

  return (
    <div className={styles.editor}>
      <EditorContent
        data-testid="editor"
        editor={editor}
        // Adjusting the height of the editor based on if there are images or not
        style={{ maxHeight: imageBlobs.length > 0 ? "calc(25rem - 60px)" : "25rem" }}
        className={styles.editor__field}
        onClick={() => !editor.isFocused && editor.chain().focus()}
        onKeyDown={onEnterPress}
      />

      {imageBlobs.length > 0 ? (
        <section className={styles.images}>
          {imageBlobs.map((image, idx) => {
            return (
              <figure key={idx} className={styles.images__figure}>
                <img src={image.blob} alt="" />
                <IconButton
                  variant="white"
                  icon={faTimes}
                  size={20}
                  iconSize={12}
                  className={styles.images__icon}
                  onClick={() => onRemoveImage(image.file as File)}
                />
              </figure>
            );
          })}
        </section>
      ) : null}
      <div className={styles.toolbar}>
        <div className={styles.toolbar__btns}>
          <button className={getBtnClass()} onClick={() => editor.commands.enter()}>
            <Icon icon={faArrowTurnDownRight} size={13} />
          </button>
          <button
            className={getBtnClass(editor?.isActive("bold"))}
            onClick={() => editor.chain().focus().toggleBold().run()}
          >
            <Icon icon={faBold} size={13} />
          </button>
          <button
            className={getBtnClass(editor?.isActive("italic"))}
            onClick={() => editor.chain().focus().toggleItalic().run()}
          >
            <Icon icon={faItalic} size={13} />
          </button>
          <button className={getBtnClass()} onClick={() => editor.chain().focus().toggleStrike().run()}>
            <Icon icon={faStrikethrough} size={13} />
          </button>
          <button
            className={getBtnClass(editor?.isActive("blockquote"))}
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
          >
            <Icon icon={faQuoteRight} size={13} />
          </button>
          <button className={getBtnClass()} onClick={() => editor.chain().focus().toggleOrderedList().run()}>
            <Icon icon={faListOl} size={13} />
          </button>
          <button className={getBtnClass()} onClick={() => editor.chain().focus().toggleBulletList().run()}>
            <Icon icon={faListUl} size={13} />
          </button>
          <LinkTool editor={editor} />
          <ImageTool setImages={setImages} onResize={onResize} />
        </div>
        <button aria-label="Submit" className={styles.toolbar__send} onClick={onSubmit}>
          <Icon size={13} icon={faSend} />
        </button>
      </div>
    </div>
  );
};

export default MessageForm;

// https://github.com/ueberdosis/tiptap/discussions/990
// https://github.com/ueberdosis/tiptap/discussions/2569#discussioncomment-2235356
