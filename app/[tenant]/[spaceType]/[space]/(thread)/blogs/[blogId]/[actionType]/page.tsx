"use client";
import { useMutation, useQuery } from "@apollo/client";
import { useEditor } from "@tiptap/react";
import { useUser } from "context/Auth.context";
import React, { useEffect, useState } from "react";

import styles from "./page.module.scss";
import { GET_ARCHIVES } from "@graphql/archive.graphql";
import {
  CREATE_SPACE_BLOG,
  GET_SPACE_BLOGS,
  EDIT_SPACE_BLOG,
  GET_BLOG,
} from "@graphql/blog.graphql";
import { useSpace } from "context/Space.context";
import publish from "utils/publish";
import DocumentEditor from "@atomic/molecules/Editor/Document";

import TextAlign from "@tiptap/extension-text-align";
import StarterKit from "@tiptap/starter-kit";
import TiptapLink from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Link from "next/link";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { useRouter } from "next/navigation";
import { faMessagePen } from "@fortawesome/pro-solid-svg-icons";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import AdminHeader from "@atomic/organism/Header/admin/AdminHeader.component";
import { SpaceBlog } from "@type/graphql";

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
  const { id: user, name, image } = useUser();
  console.log(isEdit, name);

  const [title, setTitle] = useState("");
  const [archive, setArchive] = useState("");
  const [isEditMode, setIsEditMode] = useState(false);
  const { toSpace } = useNavigation();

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

  const [createBlog, createState] = useMutation(CREATE_SPACE_BLOG, {
    update(cache, { data }) {
      if (!data) return;
      const createNewSpaceBlog = data.createNewSpaceBlog;
      // cache.modify<SpaceBlog>({
      //   id: cache.identify({ __typename: "SpaceBlog", _id: blog?._id }),
      //   fields: {

      //   },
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
      //       getAllSpaceBlogs: [
      //         ...prevCache!.getAllSpaceBlogs,
      //         createNewSpaceBlog,
      //       ],
      //     };
      //   },
      // );
    },
  });

  const [editBlog, editState] = useMutation(EDIT_SPACE_BLOG, {
    refetchQueries: [GET_ARCHIVES],
    update(cache, { data }) {
      if (!data) return;
      const editASpaceBlog = data.editASpaceBlog;
      cache.updateQuery(
        {
          query: GET_SPACE_BLOGS,
          variables: {
            spaceId: space,
          },
        },
        (prevCache) => {
          return {
            getAllSpaceBlogs: prevCache!.getAllSpaceBlogs.map((blog) => {
              if (blog._id === editASpaceBlog._id) return editASpaceBlog;
              else return blog;
            }),
          };
        },
      );
    },
  });

  const onReset = () => {
    setTitle("");
    setIsEditMode(false);
    editor!.commands.clearContent();
    // if (onClose) onClose();
  };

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
    } else {
      await publish({
        mutate: createBlog,
        state: createState,
        variables: {
          archive,
          user,
          space,
          title,
          description,
          body,
        },
        success: "Created a new blog post",
        onSuccess: onReset,
      });
    }
  };

  const blogs = toSpace({
    spaceType: blog?.spaceId?.spaceType,
    space: blog?.spaceId.slug,
    page: routes.library.blogs,
  });

  return (
    <div>
      <AdminHeader
        middleText="Blog"
        onClose={() => router.push(blogs)}
        middleIcon={faMessagePen}
      />

      <div className={styles.editor}>
        {/* <div className={styles.editor__menu}>
        <h5>Blog</h5>
        <span>
          <Icon icon={faChevronLeft} size={15} />1 of 1<Icon icon={faChevronRight} size={15} />
        </span>
        <Link href={`/${space}/blogs/`}>
          <IconButton icon={faTimes} />
        </Link>
      </div> */}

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
        <button className={styles.editor__action} onClick={onSubmit}>
          Save
        </button>
      </div>
    </div>
  );
};

export default BlogEditor;
