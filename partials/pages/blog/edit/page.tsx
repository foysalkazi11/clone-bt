"use client";
import { useMutation, useQuery } from "@apollo/client";
import { useEditor } from "@tiptap/react";
import { useUser } from "context/Auth.context";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import styles from "./page.module.scss";
import { GET_ARCHIVES } from "@graphql/shelf.graphql";
import {
  CREATE_SPACE_BLOG,
  EDIT_SPACE_BLOG,
  GET_BLOG,
  GET_SPACE_BLOGS,
} from "@graphql/blog.graphql";
import { useSpace } from "context/Space.context";

import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { toastSuccess } from "library/toast";
import { useRoom } from "context/Room.context";
import parseImage, {
  parseImageFromJson,
} from "@atomic/molecules/Editor/utils/parseImage";
import getUserName from "utils/string/userName";
import { getAvatarPath } from "configs/images";
import { convertToRelativeTime } from "utils/date/converToRelativeTime";
import Datefield from "@atomic/atoms/Forms/datepicker/Datepicker.component";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import { format, formatISO, isFuture, parseISO } from "date-fns";
import { blogSchema, TBlog } from "./types";
import useStatus from "./hooks/useStatus";
import TiptapEditor from "./partials/Editor";
import { CreateEditSpaceBlog } from "@type/graphql";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faCheckCircle } from "@fortawesome/pro-solid-svg-icons";
import { AuthorSelector } from "@atomic/molecules/AuthorSelector/UserSelect.component";
import { GET_USER_LIST } from "@graphql/user.graphql";
import { input } from "@testing-library/user-event/dist/cjs/event/input.js";

interface BlogDetailsProps {
  params: {
    tenant: string;
    blogId: string;
    actionType: "edit" | "create";
  };
}

const BlogEditor = (props: BlogDetailsProps) => {
  const { params } = props;

  const { id, name } = useUser();
  const { id: space } = useSpace();
  const { slug: roomId } = useRoom();

  const hookForm = useForm<TBlog>({
    resolver: zodResolver(blogSchema),
    defaultValues: {
      title: "",
      description: "",
      publishDate: new Date(),
    },
    mode: "onChange",
  });

  const timeout = useRef<NodeJS.Timeout>();
  const isValueAlreadySet = useRef(false);
  const [type, setType] = useState<"Blog" | "Doc">("Blog");
  const [blogId, setBlogId] = useState("");
  const [author, setAuthor] = useState({ id: id, name: name });
  const [draft, setDraft] = useState("");

  const [isPublishing, setIsPublishing] = useState(false);
  const [modified, setModified] = useState(false);
  const [saved, setSaved] = useState(false);

  const { data: authors } = useQuery(GET_USER_LIST, {
    variables: {
      input: {
        spaceId: space,
        getAll: true,
      },
    },
  });
  const { data } = useQuery(GET_BLOG, {
    variables: {
      input: {
        spaceId: space,
        spaceBlogId: params.blogId,
      },
    },
    skip: params.actionType !== "edit",
    fetchPolicy: "network-only",
    onCompleted(data) {
      if (!data) return;
      const blog = data.getASpaceBlogById;
      const content = JSON.parse(blog?.body!);
      console.log(content);
      hookForm.reset({
        title: blog.title,
        description: blog.description || "",
        publishDate: parseISO(blog.publishDate),
        body: content,
      });
      setType(blog.type as any);
      setBlogId(params.blogId);
      setAuthor({
        id: blog.author._id,
        name: getUserName(blog.author),
      });
    },
  });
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
  const [editBlog] = useMutation(EDIT_SPACE_BLOG);

  const isEdit = blogId !== "";
  const blog = data?.getASpaceBlogById ?? null;
  const navigator = useNavigation();
  const onSubmit = useCallback(
    async (data: TBlog, isDraft: boolean) => {
      if (!isDraft) setIsPublishing(true);
      let slug: string;
      const content = JSON.stringify(data.body);
      const coverImage = parseImageFromJson(data.body);
      const blogData: CreateEditSpaceBlog = {
        title: data.title,
        description: data.description,
        type: type,
        publishDate: formatISO(data.publishDate!),
        isPublished: blog?.isPublished || !isDraft,
        body: isDraft ? blog?.body : content,
        isDraft: isDraft,
        draftBody: content,
        author: author.id,
        coverImage: coverImage,
      };
      try {
        if (isEdit) {
          const blog = await editBlog({
            variables: {
              input: {
                spaceId: space,
                editId: blogId,
                editableObject: blogData,
              },
            },
          });
          slug = blog.data?.editASpaceBlog.slug!;
        } else {
          const blog = await createBlog({
            variables: {
              input: {
                ...blogData,
                spaceSlug: space,
                title: blogData.title!,
              },
            },
          });
          slug = blog.data?.createNewSpaceBlog.slug!;
          setBlogId(blog.data?.createNewSpaceBlog.slug!);
        }
        if (!isDraft) {
          toastSuccess("Your blog has been published successfully!");
          window.location.replace(
            navigator.toSpace({
              page: routes.library.blogs,
              extension: [slug],
            }),
          );
        }
      } catch (error) {
        console.log(error);
      } finally {
        if (isDraft) setSaved(true);
        setIsPublishing(false);
      }
    },
    [
      author.id,
      blog?.body,
      blog?.isPublished,
      blogId,
      createBlog,
      editBlog,
      isEdit,
      navigator,
      space,
      type,
    ],
  );

  // useEffect(() => {
  //   const requiredFields = ["title", "description", "body"] as const;
  //   const isFilled = requiredFields.every(
  //     (field) => hookForm.getValues()[field] !== "",
  //   );
  //   if (!isFilled) return;
  //   setModified(true);
  // }, [hookForm]);

  const values = useWatch({ control: hookForm.control });

  // Checking if value was already placed
  // useEffect(() => {
  //   if (isValueAlreadySet.current) return;
  //   isValueAlreadySet.current = true;
  // }, [values]);

  useEffect(() => {
    // // If the page is in edit mode and it hasn't been modified yet we will skip this effect call
    if (isEdit && !isValueAlreadySet.current) return;

    if (timeout.current) {
      clearTimeout(timeout.current);
    }

    timeout.current = setTimeout(() => {
      hookForm.handleSubmit((data) => onSubmit(data, true))();
    }, 5000);

    return () => {
      if (timeout.current) {
        clearTimeout(timeout.current);
      }
    };
  }, [values, hookForm, onSubmit, isEdit]);

  return (
    <FormProvider {...hookForm}>
      <div className={styles.editor}>
        <header className={styles.editor__header}>
          <section className={styles.editor__action}>
            {hookForm.formState.isValid ? (
              <span>
                Draft
                {saved && (
                  <Icon
                    icon={faCheckCircle}
                    color="var(--color-accepted)"
                    className="ml-5"
                  />
                )}
              </span>
            ) : (
              <i>&nbsp;</i>
            )}
            <div>
              <button
                className={styles.editor__btn_publish}
                disabled={!hookForm.formState.isValid}
                onClick={hookForm.handleSubmit((data) => onSubmit(data, false))}
              >
                {isPublishing ? (
                  <Spinner />
                ) : blog?.isPublished ? (
                  "Published"
                ) : (
                  "Publish"
                )}
              </button>
            </div>
          </section>
          <section className={styles.editor__meta}>
            <AuthorSelector
              authors={authors?.getAllMembersOfASpace.users! || []}
              selectedAuthor={author}
              onAuthorSelect={(author) => {
                setAuthor(author);
              }}
            />
            <fieldset className={styles.editor__type}>
              <label>Type</label>
              <RadioButton
                options={["Blog", "Doc"]}
                selected={type}
                onChange={(e) => {
                  setType(e.target.value as "Blog" | "Doc");
                }}
              />
            </fieldset>
            <fieldset style={{ textAlign: "right" }}>
              <Datefield
                name="publishDate"
                active={
                  blog?.publishDate
                    ? isFuture(parseISO(blog.publishDate))
                    : false
                }
              />
            </fieldset>
          </section>
          <section className="mt-20">
            <Textfield name="title" label="Title" className="mb-20" />
            <Textarea
              name="description"
              label="Description"
              style={{ minHeight: 80 }}
            />
          </section>
        </header>
        <TiptapEditor
          control={hookForm.control}
          onModify={() => {
            // if (!modified) setModified(true);
          }}
        />
      </div>
    </FormProvider>
  );
};

export default BlogEditor;
