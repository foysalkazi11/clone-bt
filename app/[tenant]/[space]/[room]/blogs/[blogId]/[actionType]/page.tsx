"use client";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Tabs from "@atomic/atoms/Tabs/Tabs.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import AddMember, {
  AddUserSuggestion,
} from "@atomic/organism/AddMember/AddMember.organism";
import { CreateEditSpaceBlog, SpaceAccessEnum } from "@type/graphql";
import { CONTENT_ACCESS } from "data/access";
import React, {
  Fragment,
  useEffect,
  useReducer,
  useRef,
  useState,
} from "react";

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
  faTimes,
} from "@fortawesome/pro-regular-svg-icons";
import { AuthorSelector } from "@atomic/molecules/AuthorSelector/UserSelect.component";
import { useUser } from "context/Auth.context";
import getUserName from "utils/string/userName";
import { GET_USER_LIST } from "@graphql/user.graphql";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import getImage from "utils/image/getImage";
import Upload from "@atomic/organism/Upload/Upload.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Button from "@atomic/atoms/Button/Button.component";
import Tag from "@atomic/atoms/Tag/Tag.component";
import reducer, { State, Action, ActionKind, DEFAULT_STATE } from "./reducer";
import { DatePickerField } from "@atomic/atoms/Forms/datepicker/Datepicker.component";
import { isFuture, parseISO } from "date-fns";
import { uploadImage } from "utils/image/uploadImage";

const BlogPage = () => {
  const { blogId, space, room, actionType } = useParams<
    Params & { blogId: string; actionType: "edit" | "create" }
  >();

  const { id, name } = useUser();
  const [state, dispatch] = useReducer(reducer, {
    ...DEFAULT_STATE,
    author: { id, name },
  });

  const ref = useRef(false);
  const [users, setUsers] = useState<AddUserSuggestion[]>([]);
  const { data: blogData } = useQuery(GET_BLOG, {
    variables: {
      input: {
        spaceId: space,
        spaceBlogId: blogId,
      },
    },
    onCompleted(data) {
      if (!data) return;
      dispatch({
        type: ActionKind.HYDRATE_BLOG,
        payload: data,
      });
      ref.current = true;
    },
  });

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
  const [editBlog] = useMutation(EDIT_SPACE_BLOG);
  // const onEditBlog = (key: keyof CreateEditSpaceBlog, value: any) => {
  //   editBlog({
  //     variables: {
  //       input: {
  //         spaceId: space,
  //         editId: blogId,
  //         editableObject: {
  //           [key]: value,
  //         },
  //       },
  //     },
  //   });
  // };

  useEffect(() => {
    if (!ref.current) return;
    editBlog({
      variables: {
        input: {
          editId: blogId,
          spaceId: space,
          editableObject: {
            description: state.description,
            author: state.author.id,
            publishDate: state.date,
            blogAccess: state.access,
            keywords: state.tags,
          },
        },
      },
    });
  }, [blogId, editBlog, space, state]);

  const blog = blogData?.getASpaceBlogById ?? null;
  function onInvite() {}
  function onPublish() {}
  return (
    <Fragment>
      <Actionbar title="Settings"></Actionbar>
      <div className="px-12 py-8">
        <Tabs
          centered
          ariaLabel="Latest Data from Participants"
          tabs={[
            {
              label: "Details",
              content: (
                <div>
                  <fieldset className="flex gap-3">
                    <div className="w-1/2">
                      <AuthorSelector
                        authors={authors?.getAllMembersOfASpace.users! || []}
                        selectedAuthor={state.author}
                        onAuthorSelect={(author) => {
                          dispatch({
                            type: ActionKind.UPDATE_BLOG,
                            payload: {
                              key: "author",
                              value: author,
                            },
                          });
                        }}
                      />
                    </div>
                    <div className="translate-y-2">
                      <DatePickerField
                        value={state.date}
                        active={
                          blog?.publishDate
                            ? isFuture(parseISO(blog.publishDate))
                            : false
                        }
                        onChange={(date) => {
                          dispatch({
                            type: ActionKind.UPDATE_BLOG,
                            payload: {
                              key: "date",
                              value: date,
                            },
                          });
                        }}
                      />
                    </div>
                  </fieldset>
                  <fieldset className="mt-3">
                    <Textarea
                      label="Description"
                      style={{ minHeight: 120, zIndex: -1 }}
                      value={state.description}
                      onChange={(e) => {
                        dispatch({
                          type: ActionKind.UPDATE_BLOG,
                          payload: {
                            key: "description",
                            value: e.target.value,
                          },
                        });
                      }}
                    />
                  </fieldset>
                  <fieldset>
                    <TenantImage
                      title="File Thumbnail"
                      recommended="480*360"
                      state={state}
                      dispatch={dispatch}
                    />
                  </fieldset>
                  <fieldset className="mt-5">
                    <Tags state={state} dispatch={dispatch} />
                  </fieldset>
                </div>
              ),
            },
            {
              label: "Access",
              content: (
                <Fragment>
                  <div className="flex items-center justify-between">
                    <RadioButton
                      size={10}
                      options={CONTENT_ACCESS}
                      selected={state.access}
                      onChange={(e) =>
                        dispatch({
                          type: ActionKind.UPDATE_BLOG,
                          payload: {
                            key: "access",
                            value: e.target.value,
                          },
                        })
                      }
                    />
                  </div>
                  {state.access !== SpaceAccessEnum.Public && (
                    <fieldset className={styles.settings__access}>
                      <p>Invite People and Groups</p>
                      <AddMember
                        className="mt-7"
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
    </Fragment>
  );
};

export default BlogPage;

interface TenantImageProps {
  title: string;
  state: State;
  dispatch: React.Dispatch<Action>;
  recommended: string;
}
const TenantImage = (props: TenantImageProps) => {
  const { title, recommended, state, dispatch } = props;
  const onUpload = async (files: FileList) => {
    dispatch({
      type: ActionKind.UPDATE_BLOG,
      payload: {
        key: "thumbnail",
        value: URL.createObjectURL(files[0]),
      },
    });

    const response = await uploadImage({
      file: files[0],
      folderName: "blogs",
    });
    dispatch({
      type: ActionKind.UPDATE_BLOG,
      payload: {
        key: "thumbnail",
        value: response.data.data.file_url,
      },
    });
  };

  return (
    <fieldset className={styles.upload}>
      <h5>{title}</h5>
      <p>Recommended {recommended}</p>

      {state.thumbnail ? (
        <div className={styles.upload__preview}>
          <IconButton
            icon={faTimes}
            variant="primary"
            size={20}
            iconSize={12}
            onClick={() => {
              dispatch({
                type: ActionKind.UPDATE_BLOG,
                payload: {
                  key: "thumbnail",
                  value: "",
                },
              });
            }}
          />
          <img src={state.thumbnail} alt="" />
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

const Tags = ({
  state,
  dispatch,
}: {
  state: State;
  dispatch: React.Dispatch<Action>;
}) => {
  const [tag, setTag] = useState("");
  function addTag() {
    if (tag.trim() === "") return;
    if (state.tags.includes(tag)) return;
    dispatch({
      type: ActionKind.UPDATE_BLOG,
      payload: {
        key: "tags",
        value: [...state.tags, tag],
      },
    });
    setTag("");
  }
  function removeTag(tag: string) {
    if (tag.trim() === "") return;
    if (!state.tags.includes(tag)) return;
    dispatch({
      type: ActionKind.UPDATE_BLOG,
      payload: {
        key: "tags",
        value: state.tags.filter((t) => t !== tag),
      },
    });
    setTag("");
  }
  return (
    <div>
      <h6 className={styles.tag__tagTitle}>Tags</h6>
      <div className="flex items-center gap-2">
        <Textfield
          value={tag}
          onChange={(e) => setTag(e.target.value)}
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
          onClick={addTag}
        >
          <Icon icon={faPlus} size={24} />
        </Button>
      </div>
      <div className={styles.tag__tagsContainer}>
        {state.tags?.map((tag) => (
          <Tag key={tag} tagName={tag} item={tag} onDelete={removeTag} />
        ))}
      </div>
    </div>
  );
};
