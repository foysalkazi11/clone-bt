"use client";

import { faDash, faSend } from "@fortawesome/pro-regular-svg-icons";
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
import { useLazyQuery, useQuery } from "@apollo/client";
import { GET_MENTION_SUGGESTION } from "@graphql/mentions.graphql";
import { useSpace } from "context/Space.context";
import parseLink from "./utils/parseLink";
import parseMentions from "./utils/parseMentions";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import useEditorHandler, { EditorRef } from "./hooks/useEditor";
import useEditorResize from "./hooks/useEditorResize";
import Tippy from "library/tippy";
import useImageUpload from "./hooks/useImageUpload";
import ContentPreview from "./partials/ContentPreview";
import {
  ContentFragment,
  MediaContentFragment,
  RoleAccessEnum,
} from "@type/graphql";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import { usePathname, useSearchParams } from "next/navigation";
import { GET_CONTENT_BY_ID } from "@graphql/contents.graphql";
import useMessageDraft from "./hooks/useMessageDraft";
import parsePrivateMessages from "./utils/parsePrivateMessages";
import { useContentUploadSubscription } from "./hooks/useContentUploadSubscription";
import ContentSubscription from "./partials/ContentSubscription";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { uploadFile, getUploadUrl, uploadToUrl } from "utils/image/uploadFile";
import Toolbar from "./partials/Toolbar";
import { getMediaType } from "./partials/Toolbar/_File";
import { useUser } from "context/Auth.context";
import { useUserRoleAccess } from "context/UserRoleAccess.context";
import AdminMessageToggle from "./partials/AdminMessageToggle";
import { ShopLinkNode } from "../extensions/ShopLinkNode";
import { GalleryLinkNode } from "../extensions/GalleryLinkNode";

export interface MessageContent {
  content: string;
  files: ContentFragment[];
  linkUrls: string[];
  mentions: string[];
  isPrivate: boolean;
  privateMessageReceivers: string[];
  plainContent: string;
  messageAsAdmin: boolean;
}
interface DocumentEditorProps {
  id?: string;
  draftKeys?: string[];
  placeholder?: string;
  onClick: (
    content: MessageContent,
    editId: string,
    messageAsAdmin: boolean,
  ) => void;
  loading?: boolean;
}

const initialHeight = 60;

const PrivateMention = Mention.extend({ name: "PrivateMessage" });

const MessageForm = forwardRef<EditorRef | null, DocumentEditorProps>(
  (props, ref) => {
    const { id, draftKeys, onClick, placeholder, loading = false } = props;
    const searchParams = useSearchParams();
    const shareId = searchParams.get(SearchParams.MESSAGE_SHARE_POINTER) ?? "";
    const user = useUser();
    const { id: space } = useSpace();
    const { currentLibraryAccess, hasAccessData } = useUserRoleAccess();
    const disableMessageFrom =
      user?.id === "" ||
      (hasAccessData &&
        (currentLibraryAccess?.stream?.messages === RoleAccessEnum.Na ||
          currentLibraryAccess?.stream?.messages === RoleAccessEnum.Read ||
          currentLibraryAccess?.stream?.messages === RoleAccessEnum.Edit));
    const [messageAsAdmin, setMessageAsAdmin] = useState(false);

    // const { contents, setContents, onContentsUpload } = useContents(id);
    const [contents, setContents] = useState<ContentFragment[]>([]);
    const [contentsWithSubscriptions, setContentsWithSubscriptions] = useState<
      ContentFragment[]
    >([]);
    const [pendingUploads, setPendingUploads] = useState<
      Map<string, { file: File; uploadUrl: string }>
    >(new Map());

    // Handle content upload subscriptions
    const { handleThumbnailUpdate } = useContentUploadSubscription({
      contents: contentsWithSubscriptions,
      setContents,
      setContentsWithSubscriptions,
    });
    const onContentsUpload = async (files: FileList | null) => {
      if (!files) return;

      try {
        // Create loading content items for all files first
        const loadingContents = Array.from(files).map((file) => {
          const fileNameParts = file.name.split(".");
          const extension = fileNameParts.pop() || "";
          const name = fileNameParts.join(".");
          const tempId = crypto.randomUUID();

          return {
            _id: tempId,
            name,
            loading: true,
            type: extension,
            mediaType: getMediaType(file.type),
            size: file.size.toString() || "",
            image: "",
            url: "",
          };
        });

        // Add all loading states at once
        setContents((prev) => [...prev, ...loadingContents]);
        setContentsWithSubscriptions((prev) => [...prev, ...loadingContents]);

        // Get upload URLs for all files and collect upload data
        const uploadDataList: Array<{
          file: File;
          uploadUrl: string;
          fileData: any;
          loadingContent: any;
        }> = [];

        const uploadUrlPromises = Array.from(files).map(async (file, index) => {
          const loadingContent = loadingContents[index];
          try {
            const { uploadUrl, fileData } = await getUploadUrl(file);
            //const isImage = file.type.startsWith("image");
            // make a function that convert image to base64 and return the base64 string , so it can be use withing img tag
            // let base64: string | ArrayBuffer | null = null;
            // if (isImage) {
            // const convertImageToBase64 = async (file: File) => {
            //   const reader = new FileReader();
            //   reader.readAsDataURL(file);
            //   return reader.result as string;
            // };
            // base64 = await convertImageToBase64(file);
            // console.log({ base64 });
            // }
            // Update state with file data but keep loading=true
            const updatedContent = {
              _id: fileData.fileId,
              name: loadingContent.name,
              type: loadingContent.type,
              mediaType: loadingContent.mediaType,
              size: loadingContent.size,
              image: fileData.thumbnail,
              url: fileData.url,
              loading: true, // Keep loading until upload completes
            };

            // Update both states
            setContents((prev) =>
              prev.map((content) =>
                content._id === loadingContent._id ? updatedContent : content,
              ),
            );
            setContentsWithSubscriptions((prev) =>
              prev.map((content) =>
                content._id === loadingContent._id ? updatedContent : content,
              ),
            );

            // Store upload data for later use
            uploadDataList.push({ file, uploadUrl, fileData, loadingContent });

            return {
              success: true,
              tempId: loadingContent._id,
              fileId: fileData.fileId,
            };
          } catch (error) {
            console.error(
              `Failed to get upload URL for ${loadingContent.name}:`,
              error,
            );
            return { success: false, tempId: loadingContent._id };
          }
        });

        // Wait for all upload URLs to be obtained
        await Promise.all(uploadUrlPromises);

        // Start background uploads using the collected upload data
        for (const {
          file,
          uploadUrl,
          fileData,
          loadingContent,
        } of uploadDataList) {
          console.log({ file, uploadUrl, fileData, loadingContent });

          try {
            await uploadToUrl(uploadUrl, file);

            // Update state to mark upload as complete
            setContents((prev) =>
              prev.map((content) =>
                content._id === fileData.fileId
                  ? { ...content, loading: false }
                  : content,
              ),
            );
            setContentsWithSubscriptions((prev) =>
              prev.map((content) =>
                content._id === fileData.fileId
                  ? { ...content, loading: false }
                  : content,
              ),
            );
          } catch (error) {
            console.error(`Failed to upload file:`, error);
            // Remove failed upload from state
            setContents((prev) =>
              prev.filter((content) => content._id !== fileData.fileId),
            );
            setContentsWithSubscriptions((prev) =>
              prev.filter((content) => content._id !== fileData.fileId),
            );
          }
        }
      } catch (error) {
        console.error("Error in upload process:", error);
      }
    };

    useEffect(() => {
      if (shareId) {
        const jsonContent = sessionStorage.getItem(shareId);
        if (!jsonContent) return;

        const content = JSON.parse(jsonContent) as MediaContentFragment;
        setContents([content]);
      }
    }, [shareId]);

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
      editable: !disableMessageFrom,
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
                      return true; // handled
                    },
                  },
                },
              }),
            ];
          },
        }),
        CodeBlock.configure({}),
        ShopLinkNode,
        GalleryLinkNode,
      ],
      editorProps: {
        handleKeyDown: (view, event) => {
          // Handle Enter key
          if (event.key === "Enter") {
            if (event.shiftKey) {
              console.log("Shift + Enter shift key");
              // Shift + Enter: Insert line break
              event.preventDefault();
              editor?.chain().focus().setHardBreak().run();
              return true; // Handled
            } else {
              console.log("Enter enter key");
              // Enter only: Submit message
              event.preventDefault();
              onSubmit();
              return true; // Handled
            }
          }
          return false; // Let TipTap handle other keys
        },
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

    const onEnterPress = (e: React.KeyboardEvent<HTMLDivElement>) => {
      /**
       * Enter was pressed
       * Editor is focused
       * Enter + Shift was not pressed together
       */
      if (e.key === "Enter" && editor?.isFocused) {
        if (e.shiftKey) {
          // Shift + Enter: Insert a line break
          e.preventDefault();
          editor.chain().focus().setHardBreak().run();
        } else {
          // Enter only: Submit the message
          e.preventDefault();
          onSubmit();
        }
      }
    };

    const onSubmit = async () => {
      if (!editor) return;
      if (disableMessageFrom) return;

      const content = editor.getJSON();
      const plainContent = editor.getText().trim();

      // Check if plainContent is empty and all files have empty URLs
      const hasEmptyFiles = contents.every((file) => !file.url);
      // shopLink is an atom with no text so getText() misses it — walk the doc
      let hasShopLink = false;
      editor.state.doc.descendants((node) => { if (node.type.name === "shopLink") hasShopLink = true; });
      const hasEmptyContent = !plainContent && !hasShopLink;

      if (hasEmptyContent && hasEmptyFiles) {
        console.log("Cannot send message: no content and no valid files");
        return; // Don't send message if no content and no valid files
      }

      localStorage.removeItem("tiptap:" + draftKeys?.join(":"));

      const privateMentions = parsePrivateMessages(content);
      const adminMessage =
        messageAsAdmin ||
        currentLibraryAccess?.isDirectAdmin !== RoleAccessEnum.Na;
      // const filteredContents = contents?.filter(
      //   (content) => content?.url !== "",
      // );
      // if (!filteredContents?.length && !plainContent) {
      //   return;
      // }
      onClick(
        {
          content: JSON.stringify(content),
          files: contents,
          linkUrls: parseLink(editor),
          mentions: parseMentions(content),
          isPrivate: privateMentions.length > 0,
          privateMessageReceivers: privateMentions,
          plainContent,
          messageAsAdmin: adminMessage,
        },
        editId,
        adminMessage,
      );
      localStorage.removeItem("tiptap:" + draftKey);
      setHeight(initialHeight);
    };

    const onRemoveFile = (content: ContentFragment) => {
      const newContents = contents.filter((media) => media._id !== content._id);
      setContents(newContents);

      // Also remove from subscription state
      setContentsWithSubscriptions((prev) =>
        prev.filter((media) => media._id !== content._id),
      );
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
          <div
            className={` ${disableMessageFrom ? "opacity-80 cursor-not-allowed" : ""}`}
          >
            <EditorContent
              id={id}
              data-testid={id}
              editor={editor}
              contentEditable={!disableMessageFrom}
              style={{
                height: isMd ? `${height}px` : "auto",
                maxHeight: isMd
                  ? "auto"
                  : contents.length > 0
                    ? "calc(15.6250rem - 60px)"
                    : "15.6250rem",
              }}
              className={`${styles.editor__field}`}
              onClick={() => !editor.isFocused && editor.chain().focus()}
              // Remove onKeyDown from here since we handle it in editorProps
            />
            {/* Admin message toggle */}
            {currentLibraryAccess?.isDirectAdmin === RoleAccessEnum.Na &&
              currentLibraryAccess?.canSendAdminMessage !==
                RoleAccessEnum.Na && (
                <AdminMessageToggle
                  messageAsAdmin={messageAsAdmin}
                  setMessageAsAdmin={setMessageAsAdmin}
                />
              )}
            {
              <section className={styles.images}>
                {/* Render subscription components for each content item */}
                {contentsWithSubscriptions.map((content, idx) => (
                  <ContentSubscription
                    key={`subscription-${content._id || idx}`}
                    content={content}
                    onThumbnailUpdate={handleThumbnailUpdate}
                  />
                ))}
                {/* Render content preview components */}
                {contents.map((content, idx) => (
                  <ContentPreview
                    key={idx}
                    content={content}
                    setContents={setContents}
                    onRemoveFile={onRemoveFile}
                  />
                ))}
              </section>
            }
            <Toolbar
              id={id}
              loading={loading}
              editor={editor}
              onSubmit={onSubmit}
              onUpload={onContentsUpload}
              disabled={disableMessageFrom}
            />
          </div>
        </div>
        <div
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
