"use client";
import { useMutation } from "@apollo/client";
import { faChevronLeft, faChevronRight, faTimes } from "@fortawesome/pro-light-svg-icons";
import { Editor, useEditor } from "@tiptap/react";
import { useUser } from "context/Auth.context";
import React, { useEffect, useState } from "react";

import styles from "./page.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { GET_ARCHIVES } from "@graphql/archive.graphql";
import { CREATE_SPACE_BLOG, GET_SPACE_BLOGS, EDIT_SPACE_BLOG } from "@graphql/blog.graphql";
import { useSpace } from "hooks/useSpace";
import publish from "utils/publish";
import DocumentEditor from "@atomic/molecules/Editor/Document";

import TextAlign from "@tiptap/extension-text-align";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";

const BlogEditor = () => {
  const blog = { _id: 1, title: "title", description: "description", content: "content" };
  const { id: space } = useSpace();
  const { id: user, name, image } = useUser();

  const [title, setTitle] = useState("");
  const [archive, setArchive] = useState("");
  const [isEditMode, setIsEditMode] = useState(false);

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

  const [createBlog, createState] = useMutation(CREATE_SPACE_BLOG, {
    update(cache, { data: { createNewSpaceBlog } }) {
      cache.updateQuery(
        {
          query: GET_SPACE_BLOGS,
          variables: {
            spaceId: space,
          },
        },
        (prevCache) => {
          return {
            getAllSpaceBlogs: [...prevCache.getAllSpaceBlogs, createNewSpaceBlog],
          };
        },
      );
    },
  });

  const [editBlog, editState] = useMutation(EDIT_SPACE_BLOG, {
    refetchQueries: [GET_ARCHIVES],
    update(cache, { data: { editASpaceBlog } }) {
      cache.updateQuery(
        {
          query: GET_SPACE_BLOGS,
          variables: {
            spaceId: space,
          },
        },
        (prevCache) => {
          return {
            getAllSpaceBlogs: prevCache.getAllSpaceBlogs.map((blog) => {
              if (blog._id === editASpaceBlog._id) return editASpaceBlog;
              else return blog;
            }),
          };
        },
      );
    },
  });

  // Setting the form in Edit mode
  // useEffect(() => {
  //   // Resetting the state for edit
  //   if (blog) {
  //     setTitle(blog?.title);
  //     setIsEditMode(true);
  //     const content = JSON.parse(blog.body);
  //     editor.commands.setContent(content);
  //   }
  //   // Resetting the state for add
  //   else {
  //     setTitle("");
  //     setIsEditMode(false);
  //     editor.commands.clearContent();
  //   }
  // }, [blog, editor]);

  const onReset = () => {
    setTitle("");
    setIsEditMode(false);
    editor.commands.clearContent();
    // if (onClose) onClose();
  };

  const onSubmit = async () => {
    if (!title) return;
    const text = editor.getText();
    const description = text.length > 200 ? text.slice(0, 200) + "..." : text;
    const body = JSON.stringify(editor.getJSON());

    if (isEditMode) {
      await publish({
        mutate: editBlog,
        state: editState,
        variables: {
          blog: blog?._id,
          archive,
          data: { title, description, body },
        },
        success: "Edited a new blog post",
        onSuccess: onReset,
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

  return (
    <div className={styles.editor}>
      <div className={styles.editor__menu}>
        <h5>Blog</h5>
        <span>
          <Icon icon={faChevronLeft} size={15} />1 of 1<Icon icon={faChevronRight} size={15} />
        </span>
        <IconButton icon={faTimes} onClick={onReset} />
      </div>
      <input
        className={styles.editor__title}
        type="text"
        placeholder="Title"
        autoComplete="false"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <div className={styles.editor__info}>
        <img src={image || "/user-profile.png"} alt="Author Picture" />
        <span>{name}</span>
      </div>
      <DocumentEditor editor={editor} archiveState={[archive, setArchive]} />
      <button className={styles.editor__action} onClick={onSubmit}>
        Save & Close
      </button>
    </div>
  );
};

export default BlogEditor;
