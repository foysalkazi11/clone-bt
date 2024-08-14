"use client";
import { faCode, faGripLines, faTimes } from "@fortawesome/pro-light-svg-icons";
import {
  faArrowTurnDownRight,
  faBold,
  faDash,
  faItalic,
  faListOl,
  faListUl,
  faQuoteRight,
  faSend,
  faStrikethrough,
  faImage,
} from "@fortawesome/pro-regular-svg-icons";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Mention from "@tiptap/extension-mention";
import TextAlign from "@tiptap/extension-text-align";
import Placeholder from "@tiptap/extension-placeholder";
import CodeBlock from "@tiptap/extension-code-block";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import React, {
  Fragment,
  LegacyRef,
  forwardRef,
  useEffect,
  useRef,
  useState,
} from "react";
import { Plugin } from "prosemirror-state";

import styles from "./Message.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import suggestion from "./partials/Mentions";
import getBtnClass from "./utils/getBtnClass";
import { ImageState } from "./partials/Image";
import LinkTool from "./partials/Link";
import { useLazyQuery } from "@apollo/client";
import { GET_MENTION_SUGGESTION } from "@graphql/mentions.graphql";
import { useSpace } from "context/Space.context";
import parseLink from "./utils/parseLink";
import parseMentions from "./utils/parseMentions";
import FileTool, { FileState } from "./partials/File";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { useTenant } from "context/Tenant.context";
import { FILE_TYPE_ICONS } from "data/icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import useEditorHandler, { EditorRef } from "./hooks/useEditor";
import useEditorResize from "./hooks/useEditorResize";
import Tippy from "library/tippy";
import useImageUpload from "./hooks/useImageUpload";
import { ContentMedia } from "@atomic/molecules/Docviewer/Viewer.component";

export interface MessageContent {
  content: string;
  images: ImageState[];
  files: FileState[];
  link: string;
  mentions: string[];
}
interface DocumentEditorProps {
  onClick: (content: MessageContent, editId: string) => void;
  placeholder?: string;
}

const initialHeight = 60;

const MessageForm = forwardRef<EditorRef | null, DocumentEditorProps>(
  (props, ref) => {
    const { onClick, placeholder = "Write message..." } = props;

    const { id: space } = useSpace();
    const { id: tenant } = useTenant();

    const [contents, setContents] = useState<ContentMedia[]>([]);
    const [images, setImages] = useState<ImageState[]>([]);
    const [files, setFiles] = useState<FileState[]>([]);

    const { fileRef, onUpload } = useImageUpload({ tenant, setImages });
    const [getSuggestion] = useLazyQuery(GET_MENTION_SUGGESTION, {
      variables: {
        input: {
          limit: 5,
          roomId: "",
        },
      },
    });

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
          suggestion: suggestion(getSuggestion, space),
        }),
        Placeholder.configure({
          emptyEditorClass: "is-editor-empty",
          // Use a placeholder:
          placeholder,
        }),
        Image.extend({
          addProseMirrorPlugins() {
            return [
              new Plugin({
                props: {
                  handleDOMEvents: {
                    paste(view, event) {
                      const hasFiles =
                        event.clipboardData &&
                        event.clipboardData.files &&
                        event.clipboardData.files.length;

                      if (!hasFiles) {
                        return;
                      }
                      event.preventDefault();
                      onUpload(event.clipboardData.files);
                      return true; // handled
                    },
                  },
                },
              }),
            ];
          },
        }),
        CodeBlock.configure({}),
      ],
      editorProps: {
        handleDrop: function (view, event, slice, moved) {
          if (
            !moved &&
            event.dataTransfer &&
            event.dataTransfer.files &&
            event.dataTransfer.files[0]
          ) {
            onUpload(event.dataTransfer.files);
            return true; // handled
          }
          return false; // not handled use default behaviour
        },
      },
      autofocus: false,
      content: ``,
    });

    const {
      handleTouchEnd,
      handleTouchMove,
      handleTouchStart,
      height,
      setHeight,
      resizeIconRef,
    } = useEditorResize();

    const editId = useEditorHandler({
      ref: ref,
      editor: editor,
      setImages: setImages,
      setFiles: setFiles,
    });

    const submitBtnRef = useRef<HTMLButtonElement>(null);
    useEffect(() => {
      if (!editor?.isFocused && editor?.isEmpty && submitBtnRef.current) {
        submitBtnRef.current.style.top = `${10}px`;
      } else if (editor?.isFocused && submitBtnRef.current) {
        submitBtnRef.current.style.top = `${height + 10}px`;
      }
    }, [editor?.isEmpty, editor?.isFocused, height]);

    const onEnterPress = (e: React.KeyboardEvent<HTMLDivElement>) => {
      /**
       * Enter was pressed
       * Editor is focused
       * Enter + Shift was not pressed together
       */
      if (e.keyCode === 13 && editor?.isFocused && !e.shiftKey) {
        onSubmit();
      }
    };

    const onSubmit = async () => {
      if (!editor) return;
      const content = editor.getJSON();
      onClick(
        {
          content: JSON.stringify(content),
          link: parseLink(editor),
          images,
          mentions: parseMentions(content),
          files,
        },
        editId,
      );

      setHeight(initialHeight);
    };

    const onRemoveImage = (image: string) => {
      const newImages = images.filter((img) => img.url !== image);
      setImages(newImages);
    };

    const onRemoveFile = (file: FileState) => {
      const newFiles = files.filter((f) => f.id !== file.id);
      setFiles(newFiles);
    };
    const isMd = useMediaQuery("md");

    // useEffect(() => {
    //   if (editor && !editor?.isFocused) {
    //     setHeight(initialHeight);
    //   }
    // }, [editor, editor?.isFocused]);

    if (!editor) return <Fragment />;
    // editorRef.current = editor;

    return (
      <Fragment>
        <div
          className={`${styles.editor} ${isMd && styles.editor__positionFixed}`}
          onDragEnter={() => editor?.chain().focus()}
        >
          <div
            className={styles.editor__grip}
            ref={resizeIconRef}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <FontAwesomeIcon icon={faDash} size="xl" />
          </div>

          <EditorContent
            data-testid="editor"
            editor={editor}
            // Adjusting the height based on the availability of images
            style={{
              height: isMd ? `${height}px` : "auto",
              maxHeight: isMd
                ? "auto"
                : images.length > 0
                  ? "calc(25rem - 60px)"
                  : "25rem",
            }}
            // style={{ height: `${height}px` }}
            className={styles.editor__field}
            onClick={() => !editor.isFocused && editor.chain().focus()}
            onKeyDown={onEnterPress}
          />

          {images.length > 0 || files.length > 0 ? (
            <section className={styles.images}>
              {images.map((image, idx) => {
                return (
                  <figure key={idx} className={styles.images__figure}>
                    <img src={image.objectUrl || image.url} alt="" />
                    {image.loading ? (
                      <Spinner
                        size={16}
                        stroke="blue"
                        className={styles.loader}
                      />
                    ) : null}
                    <button
                      title="Remove image"
                      className={styles.closebutton}
                      onClick={() => onRemoveImage(image.url!)}
                    >
                      <Icon icon={faTimes} size={12} />
                    </button>
                  </figure>
                );
              })}
              {files.map((file, idx) => {
                return (
                  <figure key={idx} className={styles.files}>
                    <Icon>{FILE_TYPE_ICONS[file.type] ?? "unknown"}</Icon>
                    <div>
                      <h4>{file.name} </h4>
                      <p>{file.type.toUpperCase()}</p>
                    </div>
                    {file.loading ? (
                      <Spinner
                        size={16}
                        stroke="blue"
                        className={styles.loader}
                      />
                    ) : null}
                    <button
                      title="Remove file"
                      className={styles.closebutton}
                      onClick={() => onRemoveFile(file)}
                    >
                      <Icon icon={faTimes} size={12} />
                    </button>
                  </figure>
                );
              })}
            </section>
          ) : null}
          <div
            className={`${styles.toolbar} ${isMd && styles.toolbar__hideToolbar} ${
              isMd && editor.isFocused && styles.toolbar__isFocused
            }`}
          >
            <div className={styles.toolbar__btns}>
              <Tippy content="Enter">
                <button
                  className={getBtnClass()}
                  onClick={() => editor.commands.enter()}
                >
                  <Icon icon={faArrowTurnDownRight} size={13} />
                </button>
              </Tippy>
              <Tippy content="Bold">
                <button
                  className={getBtnClass(editor?.isActive("bold"))}
                  onClick={() => editor.chain().focus().toggleBold().run()}
                >
                  <Icon icon={faBold} size={13} />
                </button>
              </Tippy>
              <Tippy content="Italic">
                <button
                  className={getBtnClass(editor?.isActive("italic"))}
                  onClick={() => editor.chain().focus().toggleItalic().run()}
                >
                  <Icon icon={faItalic} size={13} />
                </button>
              </Tippy>
              <Tippy content="Strikethrough">
                <button
                  className={getBtnClass()}
                  onClick={() => editor.chain().focus().toggleStrike().run()}
                >
                  <Icon icon={faStrikethrough} size={13} />
                </button>
              </Tippy>
              <Tippy content="Blockquote">
                <button
                  className={getBtnClass(editor?.isActive("blockquote"))}
                  onClick={() =>
                    editor.chain().focus().toggleBlockquote().run()
                  }
                >
                  <Icon icon={faQuoteRight} size={13} />
                </button>
              </Tippy>
              <Tippy content="Ordered List">
                <button
                  className={getBtnClass()}
                  onClick={() =>
                    editor.chain().focus().toggleOrderedList().run()
                  }
                >
                  <Icon icon={faListOl} size={13} />
                </button>
              </Tippy>
              <Tippy content="Unordered List">
                <button
                  className={getBtnClass()}
                  onClick={() =>
                    editor.chain().focus().toggleBulletList().run()
                  }
                >
                  <Icon icon={faListUl} size={13} />
                </button>
              </Tippy>
              <Tippy content="Codeblock">
                <button
                  className={getBtnClass(editor?.isActive("codeBlock"))}
                  onClick={() => editor.chain().focus().toggleCodeBlock().run()}
                >
                  <Icon icon={faCode} size={13} />
                </button>
              </Tippy>
              <LinkTool editor={editor} />
              <FileTool setContents={setContents} />

              {/* <ImageTool tenant={tenant} setImages={setImages} /> */}
              {/* <Tippy content="Image">
                <div className={styles.upload}>
                  <label htmlFor="image-upload" className={getBtnClass()}>
                    <Icon icon={faImage} size={13} />
                  </label>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    multiple
                    id="image-upload"
                    onChange={(e) => onUpload(e.target.files!)}
                  />
                </div>
              </Tippy> */}
            </div>
            {!isMd && (
              <SubmitButton
                className={`${styles.toolbar__send}`}
                onClick={onSubmit}
                ref={null}
              />
            )}
          </div>
          {isMd && (
            <SubmitButton
              className={`${styles.fakeSentBut}`}
              onClick={onSubmit}
              ref={submitBtnRef}
            />
          )}
        </div>
        <div
          className={`${styles.editorPaddingBoxWhenFixed} ${isMd && styles.editorPaddingBoxWhenFixed__isMobile} ${
            isMd &&
            editor.isFocused &&
            styles.editorPaddingBoxWhenFixed__isFocused
          }`}
        />
      </Fragment>
    );
  },
);

MessageForm.displayName = "MessageForm";

type SubmitButtonProps = React.ComponentPropsWithRef<"button">;

const SubmitButton = forwardRef<HTMLButtonElement, SubmitButtonProps>(
  (props, ref) => {
    return (
      <button
        aria-label="Submit"
        {...props}
        ref={ref as LegacyRef<HTMLButtonElement> | undefined}
      >
        <Icon size={13} icon={faSend} />
      </button>
    );
  },
);

SubmitButton.displayName = "SubmitButton";

export default MessageForm;
