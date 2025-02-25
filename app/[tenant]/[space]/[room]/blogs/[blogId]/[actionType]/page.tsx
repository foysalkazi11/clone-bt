"use client";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Tabs from "@atomic/atoms/Tabs/Tabs.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import AddMember, {
  AddUserSuggestion,
} from "@atomic/organism/AddMember/AddMember.organism";
import { SpaceAccessEnum } from "@type/graphql";
import { CONTENT_ACCESS } from "data/access";
import React, { Fragment, useState } from "react";

import styles from "./page.module.scss";
import StatusTracker from "./partials/StatusTracker";
import { useMutation, useQuery } from "@apollo/client";
import {
  EDIT_SPACE_BLOG,
  GET_BLOG,
  GET_BLOG_ACCESS_STATUS,
} from "@graphql/blog.graphql";
import { useParams } from "next/navigation";
import {
  faCloudArrowUp,
  faPlus,
  faSave,
  faTimes,
} from "@fortawesome/pro-regular-svg-icons";
import { AuthorSelector } from "@atomic/molecules/AuthorSelector/UserSelect.component";
import { useUser } from "context/Auth.context";
import { useSpace } from "context/Space.context";
import { isFuture, parseISO } from "date-fns";
import getUserName from "utils/string/userName";
import { GET_USER_LIST } from "@graphql/user.graphql";
import Datefield from "@atomic/atoms/Forms/datepicker/Datepicker.component";
import { FormProvider, useForm, useFormContext } from "react-hook-form";
import { TBlog, blogSchema } from "@atomic/pages/blog/edit/types";
import { zodResolver } from "@hookform/resolvers/zod";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import getImage from "utils/image/getImage";
import Upload from "@atomic/organism/Upload/Upload.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Button from "@atomic/atoms/Button/Button.component";
import Tag from "@atomic/atoms/Tag/Tag.component";

const BlogPage = () => {
  const { blogId, space, room, actionType } = useParams<
    Params & { blogId: string; actionType: "edit" | "create" }
  >();
  const [access, setAccess] = React.useState<SpaceAccessEnum>(
    SpaceAccessEnum.Public,
  );

  const { id, name } = useUser();

  const [users, setUsers] = useState<AddUserSuggestion[]>([]);
  const [author, setAuthor] = useState({ id: id, name: name });

  const hookForm = useForm<TBlog>({
    resolver: zodResolver(blogSchema),
    defaultValues: {
      title: "",
      description: "",
      publishDate: new Date(),
    },
    mode: "onChange",
  });

  const { data: blogData } = useQuery(GET_BLOG, {
    variables: {
      input: {
        spaceId: space,
        spaceBlogId: blogId,
      },
    },
    skip: actionType !== "edit",
    fetchPolicy: "network-only",
    onCompleted(data) {
      if (!data) return;
      const blog = data.getASpaceBlogById;
      const content = JSON.parse(blog?.body!);
      console.log(content);
      setAuthor({
        id: blog.author._id,
        name: getUserName(blog.author),
      });
    },
  });
  const blog = blogData?.getASpaceBlogById ?? null;

  const { data: authors } = useQuery(GET_USER_LIST, {
    variables: {
      input: {
        spaceId: space,
        getAll: true,
      },
    },
  });

  const { data } = useQuery(GET_BLOG_ACCESS_STATUS, {
    variables: {
      input: {
        spaceBlogId: blogId,
        spaceId: space,
        roomSlug: room === "room" ? "" : room,
      },
    },
    // onCompleted: (data) => {
    //   if (!data) return;
    //   setAccess(
    //     data.getASpaceBlogById.accessStatus
    //   );
    // },
  });
  const [editSpace] = useMutation(EDIT_SPACE_BLOG);
  const onPublish = (note: string) => {
    editSpace({
      variables: {
        input: {
          editId: blogId,
          spaceId: space,
          editableObject: {
            isPublishedToHub: true,
            note: note,
          },
        },
      },
    });
  };

  function onInvite() {
    editSpace({
      variables: {
        input: {
          editId: blogId,
          spaceId: space,
          editableObject: {
            users: users.map((user) => user._id),
          },
        },
      },
    });
  }
  return (
    <Fragment>
      <Actionbar title="Blog Settings">
        <IconButton
          icon={faSave}
          variant="outline"
          onClick={() => {
            editSpace({
              variables: {
                input: {
                  editId: blogId,
                  spaceId: space,
                  editableObject: {
                    blogAccess: access,
                  },
                },
              },
            });
          }}
        />
      </Actionbar>
      <FormProvider {...hookForm}>
        <div className="px-24 py-12">
          <Tabs
            centered
            ariaLabel="Latest Data from Participants"
            tabs={[
              {
                label: "Details",
                content: (
                  <form>
                    <fieldset className="columns-2">
                      <AuthorSelector
                        authors={authors?.getAllMembersOfASpace.users! || []}
                        selectedAuthor={author}
                        onAuthorSelect={(author) => {
                          setAuthor(author);
                        }}
                      />
                      <Datefield
                        name="publishDate"
                        active={
                          blog?.publishDate
                            ? isFuture(parseISO(blog.publishDate))
                            : false
                        }
                      />
                    </fieldset>
                    <fieldset className="mt-12">
                      <Textarea
                        name="description"
                        label="Description"
                        style={{ minHeight: 120 }}
                      />
                    </fieldset>
                    <fieldset>
                      <TenantImage />
                    </fieldset>
                    <fieldset className="mt-20">
                      <Tags />
                    </fieldset>
                  </form>
                ),
              },
              {
                label: "Access",
                content: (
                  <Fragment>
                    <div className="flex ai-center jc-between">
                      <RadioButton
                        size={10}
                        options={CONTENT_ACCESS}
                        selected={access}
                        onChange={(e) =>
                          setAccess(e.target.value as SpaceAccessEnum)
                        }
                      />
                    </div>
                    {access !== SpaceAccessEnum.Public && (
                      <fieldset className={styles.settings__access}>
                        <p>Invite People and Groups</p>
                        <AddMember
                          className="mt-30"
                          usersState={[users, setUsers]}
                        />
                        <button
                          className={styles.settings__invite}
                          onClick={onInvite}
                        >
                          Send Invitation
                        </button>
                      </fieldset>
                    )}
                    <fieldset className={styles.settings__publish}>
                      <label>Publish to Hub</label>
                      <StatusTracker
                        {...data?.getASpaceBlogById.approveStatus}
                        onPublish={onPublish}
                      />
                    </fieldset>
                  </Fragment>
                ),
              },
            ]}
          />
        </div>
      </FormProvider>
    </Fragment>
  );
};

export default BlogPage;

const TenantImage = ({ title, recommended, state, setState }: any) => {
  const onUpload = (files: FileList) => {
    setState(files[0]);
  };

  return (
    <fieldset className={styles.upload}>
      <h5>{title}</h5>
      <p>Recommended {recommended}</p>

      {state ? (
        <div className={styles.upload__preview}>
          <IconButton
            icon={faTimes}
            variant="primary"
            size={20}
            iconSize={12}
            onClick={() => setState("")}
          />
          <img src={getImage(state)} alt="" />
        </div>
      ) : (
        <Upload dragClass={styles.upload_dragging} onUpload={onUpload}>
          {(isDragging) =>
            isDragging ? (
              <Icon icon={faCloudArrowUp} size={50} />
            ) : (
              <p>
                Drag and drop file here or <i>browse</i> to choose file
              </p>
            )
          }
        </Upload>
      )}
    </fieldset>
  );
};

const Tags = () => {
  const formContext = useFormContext();
  const tagsWatch: string[] = formContext.watch("tags");

  const addTag = () => {
    const newTags = [...tagsWatch, formContext.getValues().tag];
    formContext.setValue("tags", newTags);
    formContext.setValue("tag", "");
  };

  const removeTag = (tag: string) => {
    const newTags = tagsWatch.filter((t) => t !== tag);
    formContext.setValue("tags", newTags);
  };

  return (
    <div>
      <h6 className={styles.tag__tagTitle}>Tags</h6>
      <div className="flex ai-center gap-10">
        <Textfield
          label="Add tags"
          name="tag"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              addTag();
            }
          }}
        />
        <Button
          type="button"
          align="center"
          variant="contained"
          color="secondary"
          // width={42}
          // height={42}
          onClick={addTag}
          //   className={styles.suggestionInputContainer__submitBtn}
        >
          <Icon icon={faPlus} size={24} />
        </Button>
      </div>
      <div className={styles.tag__tagsContainer}>
        {tagsWatch?.map((tag, index) => (
          <Tag key={tag} tagName={tag} item={tag} onDelete={removeTag} />
        ))}
      </div>
    </div>
  );
};
