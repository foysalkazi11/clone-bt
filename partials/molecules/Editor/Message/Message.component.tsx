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
} from "@fortawesome/pro-regular-svg-icons";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Mention from "@tiptap/extension-mention";
import TextAlign from "@tiptap/extension-text-align";
import Placeholder from "@tiptap/extension-placeholder";
import CodeBlock from "@tiptap/extension-code-block";
import { EditorContent, JSONContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import React, {
  Fragment,
  LegacyRef,
  forwardRef,
  useEffect,
  useRef,
  useState,
} from "react";
import { Plugin, PluginKey } from "prosemirror-state";

import styles from "./Message.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import suggestion, {
  CustomMention,
  ExtendedMention,
} from "./partials/Mentions";
import getBtnClass from "./utils/getBtnClass";
import LinkTool from "./partials/Link";
import { useLazyQuery, useQuery } from "@apollo/client";
import { GET_MENTION_SUGGESTION } from "@graphql/mentions.graphql";
import { useSpace } from "context/Space.context";
import parseLink from "./utils/parseLink";
import parseMentions from "./utils/parseMentions";
import FileTool, { getMediaType, useContents } from "./partials/File";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import useEditorHandler, { EditorRef } from "./hooks/useEditor";
import useEditorResize from "./hooks/useEditorResize";
import Tippy from "library/tippy";
import useImageUpload from "./hooks/useImageUpload";
import ContentPreview from "./partials/ContentPreview";
import { ContentFragment } from "@type/graphql";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import { usePathname, useSearchParams } from "next/navigation";
import { GET_CONTENT_BY_ID } from "@graphql/contents.graphql";
import useMessageDraft from "./hooks/useMessageDraft";
import parsePrivateMessages from "./utils/parsePrivateMessages";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { uploadFile } from "utils/image/uploadFile";

export interface MessageContent {
  content: string;
  files: ContentFragment[];
  linkUrls: string[];
  mentions: string[];
  isPrivate: boolean;
  privateMessageReceivers: string[];
  plainContent: string;
}
interface DocumentEditorProps {
  id?: string;
  draftKeys?: string[];
  placeholder?: string;
  onClick: (content: MessageContent, editId: string) => void;
  loading?: boolean;
}

const initialHeight = 60;

const PrivateMention = Mention.extend({ name: "PrivateMessage" });

const MessageForm = forwardRef<EditorRef | null, DocumentEditorProps>(
  (props, ref) => {
    const { id, draftKeys, onClick, placeholder, loading = false } = props;
    const searchParams = useSearchParams();
    const contentId =
      searchParams.get(SearchParams.MESSAGE_SHARE_POINTER) ?? "";

    const { id: space } = useSpace();

    // const { contents, setContents, onContentsUpload } = useContents(id);
    const [contents, setContents] = useState<ContentFragment[]>([]);
    const onContentsUpload = async (files: FileList | null) => {
      if (!files) return;
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const [name, ...extension] = file.name.split(".");
        const data = await uploadFile({ file: files[i] });
        setContents((prev) => [
          ...prev,
          {
            _id: data.fileId,
            name,
            image: data.thumbnail,
            url: data.url,
            loading: true,
            type: extension.pop(),
            mediaType: getMediaType(file.type),
            // size: `` + file.size,
          },
        ]);
      }
    };

    useQuery(GET_CONTENT_BY_ID, {
      variables: {
        mediaId: contentId,
      },
      skip: !contentId,
      onCompleted(data) {
        setContents([
          {
            _id: data.getAMediaData._id,
            image: data.getAMediaData.image,
            mediaType: data.getAMediaData.mediaType,
            name: data.getAMediaData.name,
            url: data.getAMediaData.url,
            downloadUrl: data.getAMediaData.downloadUrl,
            loading: data.getAMediaData.loading,
            type: data.getAMediaData.type,
          },
        ]);
      },
    });
    const [getSuggestion] = useLazyQuery(GET_MENTION_SUGGESTION, {
      variables: {
        input: {
          limit: 5,
          roomId: "",
        },
      },
    });

    const draftKey = draftKeys?.join(":");
    const storedText =
      typeof window !== "undefined" && draftKeys?.length
        ? localStorage.getItem("tiptap:" + draftKey)
        : "";
    const editor = useEditor({
      content: storedText ? JSON.parse(storedText) : "",
      extensions: [
        StarterKit.configure({}),
        TextAlign.configure({
          types: ["heading", "paragraph"],
        }),
        Link.configure({
          openOnClick: false,
        }),
        Mention.extend({ name: ExtendedMention.Mention }).configure({
          HTMLAttributes: {
            class: styles.mention,
          },
          suggestion: {
            char: "@",
            pluginKey: new PluginKey(ExtendedMention.Mention),
            ...suggestion(getSuggestion, space, "@"),
          },
        }),
        Mention.extend({ name: ExtendedMention.PrivateMention }).configure({
          HTMLAttributes: {
            class: styles.mention,
          },
          suggestion: {
            char: "!",
            pluginKey: new PluginKey(ExtendedMention.PrivateMention),
            ...suggestion(getSuggestion, space, "!"),
          },
        }),
        Placeholder.configure({
          emptyEditorClass: "is-editor-empty",
          placeholder: placeholder,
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
                      onContentsUpload(event.clipboardData.files);
                      // onUpload(event.clipboardData.files);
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
            onContentsUpload(event.dataTransfer.files);
            return true; // handled
          }
          return false; // not handled use default behaviour
        },
      },
      autofocus: false,
      onUpdate: ({ editor }) => {
        //console.log(editor.getJSON());
        onSaveText(editor);
      },
    });
    const onSaveText = useMessageDraft(draftKey, editor);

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
      setContents,
      placeholder,
    });

    const submitBtnRef = useRef<HTMLButtonElement>(null);
    // useEffect(() => {
    //   if (!editor?.isFocused && editor?.isEmpty && submitBtnRef.current) {
    //     submitBtnRef.current.style.top = `${10}px`;
    //   } else if (editor?.isFocused && submitBtnRef.current) {
    //     submitBtnRef.current.style.top = `${height + 10}px`;
    //   }
    // }, [editor?.isEmpty, editor?.isFocused, height]);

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
      localStorage.removeItem("tiptap:" + draftKeys?.join(":"));

      const content = editor.getJSON();
      const plainContent = editor.getText().trim();
      const privateMentions = parsePrivateMessages(content);
      onClick(
        {
          content: JSON.stringify(content),
          files: contents,
          linkUrls: parseLink(editor),
          mentions: parseMentions(content),
          isPrivate: privateMentions.length > 0,
          privateMessageReceivers: privateMentions,
          plainContent,
        },
        editId,
      );
      localStorage.removeItem("tiptap:" + draftKey);
      setHeight(initialHeight);
    };

    const onRemoveFile = (content: ContentFragment) => {
      const newContents = contents.filter((media) => media._id !== content._id);
      setContents(newContents);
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
          style={{ background: "red" }}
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
            id={id}
            data-testid={id}
            editor={editor}
            // Adjusting the height based on the availability of images
            style={{
              height: isMd ? `${height}px` : "auto",
              maxHeight: isMd
                ? "auto"
                : contents.length > 0
                  ? "calc(25rem - 60px)"
                  : "25rem",
            }}
            // style={{ height: `${height}px` }}
            className={styles.editor__field}
            onClick={() => !editor.isFocused && editor.chain().focus()}
            onKeyDown={onEnterPress}
          />
          {contents?.length ? (
            <section className={styles.images}>
              {contents.map((content, idx) => (
                <ContentPreview
                  key={idx}
                  content={content}
                  setContents={setContents}
                  onRemoveFile={onRemoveFile}
                />
              ))}
            </section>
          ) : null}

          <div
            // className={`${styles.toolbar} ${isMd && styles.toolbar__hideToolbar} ${
            //   isMd && editor.isFocused && styles.toolbar__isFocused
            // }`}
            className={`${styles.toolbar} 
          
            `}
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
              <FileTool onContentsUpload={onContentsUpload} />
            </div>

            <SubmitButton
              className={`${styles.toolbar__send}`}
              onClick={onSubmit}
              ref={null}
              loading={loading}
            />
          </div>
          {/* {isMd && (
            <SubmitButton
              className={`${styles.fakeSentBut}`}
              onClick={onSubmit}
              ref={submitBtnRef}
              loading={loading}
            />
          )} */}
        </div>
        <div
          // className={`${styles.editorPaddingBoxWhenFixed} ${isMd && styles.editorPaddingBoxWhenFixed__isMobile} ${
          //   isMd &&
          //   editor.isFocused &&
          //   styles.editorPaddingBoxWhenFixed__isFocused
          // }`}
          className={`${styles.editorPaddingBoxWhenFixed} ${isMd && styles.editorPaddingBoxWhenFixed__isMobile} ${
            isMd && styles.editorPaddingBoxWhenFixed__isFocused
          }`}
        />
      </Fragment>
    );
  },
);

MessageForm.displayName = "MessageForm";

type SubmitButtonProps = React.ComponentPropsWithRef<"button"> & {
  loading?: boolean;
};

const SubmitButton = forwardRef<HTMLButtonElement, SubmitButtonProps>(
  (props, ref) => {
    return (
      <button
        aria-label="Submit"
        {...props}
        ref={ref as LegacyRef<HTMLButtonElement> | undefined}
      >
        {props?.loading ? (
          <Spinner size={13} variant="white" />
        ) : (
          <Icon size={13} icon={faSend} />
        )}
      </button>
    );
  },
);

SubmitButton.displayName = "SubmitButton";

export default MessageForm;
