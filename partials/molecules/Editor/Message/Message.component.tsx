import { faCheck, faTimes } from "@fortawesome/pro-light-svg-icons";
import {
  faArrowTurnDownRight,
  faBold,
  faImage,
  faItalic,
  faLink,
  faListOl,
  faListUl,
  faQuoteRight,
  faSend,
  faStrikethrough,
} from "@fortawesome/pro-regular-svg-icons";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import TextAlign from "@tiptap/extension-text-align";
import { Editor, EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import React, { Fragment, useEffect, useMemo, useRef, useState } from "react";

import styles from "./Message.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import useImage from "hooks/utils/useImage";

const getBtnClass = (isActive?: boolean, customClass?: string) => {
  return `${styles.toolbar__btn} ${isActive ? styles["toolbar__btn--active"] : ""} ${customClass || ""}`;
};

interface DocumentEditorProps {
  onClick?: (editor: Editor, images: string[], saveImages: () => void) => void;
  onResize?: () => void;
}

const MessageForm = (props: DocumentEditorProps) => {
  const { onClick, onResize } = props;

  const { images, setImages, postImages } = useImage([]);
  const imageBlobs = useMemo(() => {
    return images.map((image) => ({ file: image, blob: URL.createObjectURL(image as File) }));
  }, [images]);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({}),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Link.configure({
        openOnClick: false,
      }),
      Image,
    ],
    autofocus: true,
    content: ``,
  });

  // if (!editor) return <Fragment />;

  const onEnterPress = (e) => {
    /**
     * Enter was pressed
     * Editor is focused
     * Enter + Shift was not pressed together
     */
    if (e.keyCode === 13 && editor.isFocused && !e.shiftKey) {
      onSubmit();
    } else {
      onResize();
    }
  };

  const onSubmit = async () => {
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
      (img: File) => img.name !== image.name && img.lastModified !== image.lastModified && image.size !== img.size,
    );
    setImages(newImages);
  };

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

const LinkTool = ({ editor }: { editor: Editor }) => {
  const [open, setOpen] = useState(false);
  const [link, setLink] = useState("");

  useEffect(() => {
    if (editor?.isFocused) {
      setOpen(false);
    }
  }, [editor?.isFocused]);

  const onLinkOpen = () => {
    const previousUrl = editor.getAttributes("link").href;
    setLink(previousUrl);
    setOpen((prev) => !prev);
  };

  const onLinkSave = (level) => {
    // cancelled
    if (link === null) {
      return setOpen(false);
    }

    // empty
    if (link === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();

      return setOpen(false);
    }

    editor.chain().focus().extendMarkRange("link").setLink({ href: link }).run();
    setOpen(false);
  };

  return (
    <div className={styles.link}>
      <button className={getBtnClass(editor?.isActive("link"), styles.align__active)} onClick={onLinkOpen}>
        <Icon icon={faLink} size={13} />
      </button>
      {open && (
        <div className={styles.link__options}>
          <input type="text" value={link} onChange={(e) => setLink(e.target.value)} className={styles.link__field} />
          <button className={getBtnClass(true)} onClick={onLinkSave}>
            <Icon icon={faCheck} size={13} />
          </button>
        </div>
      )}
    </div>
  );
};

const ImageTool = ({ setImages, onResize }) => {
  const fileRef = useRef(null);
  const onUpload = (e) => {
    onResize();
    const files = e.target.files;
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      setImages((images) => images.concat(file));
    }
    fileRef.current.value = "";
  };

  return (
    <div className={styles.upload}>
      <label htmlFor="file-upload" className={getBtnClass()}>
        <Icon icon={faImage} size={13} />
      </label>
      <input ref={fileRef} type="file" id="file-upload" onChange={onUpload} />
    </div>
  );
};

export default MessageForm;
