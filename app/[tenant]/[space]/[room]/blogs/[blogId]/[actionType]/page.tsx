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
import { EDIT_SPACE_BLOG, GET_BLOG_ACCESS_STATUS } from "@graphql/blog.graphql";
import { useParams } from "next/navigation";
import { faSave } from "@fortawesome/pro-regular-svg-icons";

const BlogPage = () => {
  const { blogId, space, room } = useParams<Params & { blogId: string }>();
  const [access, setAccess] = React.useState<SpaceAccessEnum>(
    SpaceAccessEnum.Public,
  );
  const [users, setUsers] = useState<AddUserSuggestion[]>([]);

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
      <div className={styles.settings}>
        <Tabs
          centered
          ariaLabel="Latest Data from Participants"
          tabs={[
            {
              label: "Metadata",
              content: <Fragment></Fragment>,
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
    </Fragment>
  );
};

export default BlogPage;
