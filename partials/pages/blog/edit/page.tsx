"use client";
import { useMutation, useQuery } from "@apollo/client";
import { useEditor } from "@tiptap/react";
import { useUser } from "context/Auth.context";
import React, { useEffect, useRef, useState } from "react";

import styles from "./page.module.scss";
import { GET_ARCHIVES } from "@graphql/shelf.graphql";
import {
  CREATE_SPACE_BLOG,
  EDIT_SPACE_BLOG,
  GET_BLOG,
  GET_SPACE_BLOGS,
} from "@graphql/blog.graphql";
import { useSpace } from "context/Space.context";
import DocumentEditor from "@atomic/molecules/Editor/Document";

import TextAlign from "@tiptap/extension-text-align";
import StarterKit from "@tiptap/starter-kit";
import TiptapLink from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import ImageResize from "tiptap-extension-resize-image";

import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { toastSuccess } from "library/toast";
import { useRoom } from "context/Room.context";
import parseImage from "@atomic/molecules/Editor/utils/parseImage";
import getUserName from "utils/string/userName";
import { getAvatarPath } from "configs/images";
import { convertToRelativeTime } from "utils/date/converToRelativeTime";
import { LinkEmbed } from "library/tiptap/LinkEmbed";
import { ImageEditor } from "library/tiptap/ImageEditor";

interface BlogDetailsProps {
  params: {
    tenant: string;
    blogId: string;
    actionType: "edit" | "create";
  };
}

const BlogEditor = (props: BlogDetailsProps) => {
  const router = useRouter();
  const { params } = props;
  const { blogId, actionType } = params;

  const isEdit = actionType === "edit";

  const { id: space } = useSpace();
  const { slug: roomId } = useRoom();
  const { name, id } = useUser();
  const navigator = useNavigation();

  const [title, setTitle] = useState("");
  const [archive, setArchive] = useState("");
  const [isEditMode, setIsEditMode] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({}),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      TiptapLink.configure({
        openOnClick: false,
      }),
      LinkEmbed,
      ImageEditor,
    ],
    autofocus: true,
    content: {
      type: "doc",
      content: [
        {
          type: "paragraph",
        },
      ],
    },
  });

  const { data } = useQuery(GET_BLOG, {
    variables: {
      input: {
        spaceId: space,
        spaceBlogId: blogId,
      },
    },
    skip: !blogId || !editor || actionType !== "edit",
    onCompleted(data) {
      if (!data) return;
      const blog = data.getASpaceBlogById;

      setTitle(blog?.title);
      setIsEditMode(true);

      // const content = JSON.parse(blog.body!);
      // if (editor) {
      //   editor?.commands.setContent(content);
      // }
    },
  });

  const blog = data?.getASpaceBlogById ?? null;

  useEffect(() => {
    if (editor && blog) {
      const content = JSON.parse(blog?.body!);
      editor?.commands.setContent(content);
    }
  }, [editor, blog]);

  const [createBlog, { loading: createLoading }] = useMutation(
    CREATE_SPACE_BLOG,
    {
      update(cache, { data }) {
        if (!data) return;
        const createNewSpaceBlog = data.createNewSpaceBlog;
        cache.updateQuery(
          {
            query: GET_SPACE_BLOGS,
            variables: {
              input: {
                spaceId: space,
                roomSlug: roomId,
              },
            },
          },
          (prevCache) => {
            return {
              getAllSpaceBlogs: {
                ...prevCache?.getAllSpaceBlogs!,
                blogs: [
                  ...(prevCache?.getAllSpaceBlogs.blogs || []),
                  createNewSpaceBlog,
                ],
              },
            };
          },
        );
      },
    },
  );

  const [editBlog, { loading: editLoading }] = useMutation(EDIT_SPACE_BLOG, {
    refetchQueries: [GET_ARCHIVES],
  });

  useEffect(() => {
    if (textareaRef.current) {
      // textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [title]);

  const onSubmit = async () => {
    if (!title || !editor) return;
    const text = editor!.getText();
    const description = text.length > 200 ? text.slice(0, 200) + "..." : text;
    const body = JSON.stringify(editor!.getJSON());
    const coverImage = parseImage(editor);
    if (isEditMode) {
      await editBlog({
        variables: {
          input: {
            archiveId: archive,
            spaceId: space,
            editId: blogId,
            editableObject: {
              title,
              description,
              body,
              coverImage,
            },
          },
        },
      });
      toastSuccess("Blog edited successfully");
      router.push(
        navigator.toSpace({
          page: routes.library.blogs,
          extension: [blogId],
        }),
      );
    } else {
      const blog = await createBlog({
        variables: {
          archive,
          space,
          title,
          description,
          body,
        },
      });
      toastSuccess("Blog created successfully");
      if (blog.data)
        window.location.replace(
          navigator.toSpace({
            page: routes.library.blogs,
            extension: [blog?.data?.createNewSpaceBlog.slug],
          }),
        );
    }
  };

  return (
    <div className={styles.editor}>
      <header className={styles.editor__header}>
        <div>
          <textarea
            ref={textareaRef}
            style={{ height: 32 }}
            className={styles.editor__title}
            placeholder="Title"
            autoComplete="false"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <div className={styles.editor__info}>
            <Avatar
              src={getAvatarPath(
                params.tenant,
                isEdit ? blog?.author._id! : id,
                {
                  domain: true,
                },
              )}
              size="3.5rem"
              className="mr-10"
            />
            <div>
              <h4>{isEdit ? getUserName(blog?.author) : name}</h4>
              {isEdit && <p>{convertToRelativeTime(blog?.createdAt)}</p>}
            </div>
          </div>
        </div>
        <button
          className={styles.editor__button}
          onClick={onSubmit}
          disabled={!Boolean(editor?.state.doc.textContent.trim().length)}
        >
          {createLoading || editLoading ? <Spinner /> : "Save"}
        </button>
      </header>
      <DocumentEditor
        height={`calc(100vh - (var(--header) + var(--center-panel-header) + ${padding} + 2.5rem + ${toolbarHeight} + ${textareaRef?.current?.scrollHeight}px))`}
        editor={editor}
        archiveState={[archive, setArchive]}
      />
    </div>
  );
};

const padding = "6rem";
const toolbarHeight = "5rem";

export default BlogEditor;
