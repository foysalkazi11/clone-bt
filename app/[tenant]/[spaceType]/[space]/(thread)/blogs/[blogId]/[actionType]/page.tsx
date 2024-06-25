"use client";
import { useMutation, useQuery } from "@apollo/client";
import { useEditor } from "@tiptap/react";
import { useUser } from "context/Auth.context";
import React, { useState } from "react";

import styles from "./page.module.scss";
import { GET_ARCHIVES } from "@graphql/archive.graphql";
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
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { toastSuccess } from "library/toast";
import { useRoom } from "context/Room.context";

interface BlogDetailsProps {
  params: {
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
  const { id: user, name, image } = useUser();
  const navigator = useNavigation();

  const [title, setTitle] = useState("");
  const [archive, setArchive] = useState("");
  const [isEditMode, setIsEditMode] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({}),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      TiptapLink.configure({
        openOnClick: false,
      }),
      Image,
    ],
    autofocus: true,
    content: ``,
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

      const content = JSON.parse(blog.body!);
      editor!.commands.setContent(content);
    },
  });

  const blog = data?.getASpaceBlogById ?? null;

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
              spaceId: space,
              roomId: roomId,
            },
          },
          (prevCache) => {
            return {
              getAllSpaceBlogs: [
                ...(prevCache?.getAllSpaceBlogs || []),
                createNewSpaceBlog,
              ],
            };
          },
        );
      },
    },
  );

  const [editBlog, { loading: editLoading }] = useMutation(EDIT_SPACE_BLOG, {
    refetchQueries: [GET_ARCHIVES],
    update(cache, { data }) {
      if (!data) return;
      const editASpaceBlog = data.editASpaceBlog;
      // cache.modify({
      //   id: cache.identify({ __typename: "SpaceBlog", _id: blog?._id }),
      //   fields: editASpaceBlog,
      // });

      // cache.updateQuery(
      //   {
      //     query: GET_SPACE_BLOGS,
      //     variables: {
      //       spaceId: space,
      //     },
      //   },
      //   (prevCache) => {
      //     return {
      //       getAllSpaceBlogs: prevCache!.getAllSpaceBlogs.map((blog) => {
      //         if (blog._id === editASpaceBlog._id) return editASpaceBlog;
      //         else return blog;
      //       }),
      //     };
      //   },
      // );
    },
  });

  const onSubmit = async () => {
    if (!title) return;
    const text = editor!.getText();
    const description = text.length > 200 ? text.slice(0, 200) + "..." : text;
    const body = JSON.stringify(editor!.getJSON());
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
        router.push(
          navigator.toSpace({
            page: routes.library.blogs,
            extension: [blog?.data?.createNewSpaceBlog.slug],
          }),
        );
    }
  };

  return (
    <div className={styles.editor}>
      <input
        className={styles.editor__title}
        type="text"
        placeholder="Title"
        autoComplete="false"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <div className={styles.editor__info}>
        <Avatar
          src={blog?.author?.image || image}
          size="2.5rem"
          className="mr-20"
        />
        <span>{isEdit ? blog?.author?.displayName : name}</span>
      </div>
      <DocumentEditor editor={editor} archiveState={[archive, setArchive]} />
      <button
        className={styles.editor__button}
        onClick={onSubmit}
        disabled={!Boolean(editor?.state.doc.textContent.trim().length)}
      >
        {createLoading || editLoading ? <Spinner /> : "Save"}
      </button>
    </div>
  );
};

export default BlogEditor;
