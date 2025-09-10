"use client";
import { faPaperPlane, faPlus } from "@fortawesome/pro-regular-svg-icons";
import React, { useCallback, useEffect, useState } from "react";
import styles from "./InvitePanel.module.scss";
import Panel from "@atomic/molecules/Panel/Panel.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { TippyPopover } from "library/tippy";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import getUserName from "utils/string/userName";
import imagePaths from "configs/images";
import { useParams } from "next/navigation";
import { useLazyQuery, useMutation } from "@apollo/client";

import { INVITE_USER } from "@graphql/user.graphql";
import {
  GetAllGroupsForASpaceQuery,
  GetUsersForSpaceInviteListQuery,
  InviteType,
  RoleType,
  ViewItemsInAUserGroupQuery,
} from "@type/graphql";
import { UserType } from "data/users";
import generateTextMessage from "@atomic/molecules/Editor/Message/utils/generateTextMessage";
import {
  GET_ALL_GROUPS_FOR_A_SPACE,
  VIEW_ITEMS_IN_A_USER_GROUP,
} from "@graphql/collection.graphql";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { faTimes } from "@fortawesome/pro-light-svg-icons";
import notification from "library/notification";
import Button from "@atomic/ui/button/default/Button.component";
import useDebounce from "hooks/useDebounce";
import { extractContactInfo } from "utils/string/extractContactInfo";
import useInviteList from "hooks/interface/useInviteList";

interface InvitePanelProps {
  // Default panel open
  showState: [boolean, Dispatch<boolean>];
  // Users will not be searched
  emailOnly?: boolean;
  // Groups will be hidden
  usersOnly?: boolean;
  inviteType: InviteType;
  roles: UserType[];
  defaultSpace?: string;
  // In case of controlled invite component
  onSubmit?: (users: User[], message: string) => void;
}
const InvitePanel = (props: InvitePanelProps) => {
  const {
    showState,
    inviteType,
    roles,
    defaultSpace,
    emailOnly = false,
    usersOnly = false,
    onSubmit,
  } = props;
  const { tenant, space: spaceSlug, room } = useParams<Params>();

  const space = defaultSpace || spaceSlug;
  const [type, setType] = useState<"People" | "Groups">("People");
  const [show, setShow] = showState;
  const [showSuggestion, setShowSuggestion] = useState(false);
  const [message, setMessage] = useState("");

  const [selectedUsers, setSelectedUsers] = useState<User[]>([]);
  const [userForm, setUserForm] = useState<UserForm>({
    query: "",
    data: null,
    role: roles[0]?.value as RoleType,
  });
  useEffect(() => {
    setUserForm({
      query: "",
      data: null,
      role: roles[0]?.value as RoleType,
    });
  }, [roles]);
  const [selectedGroups, setSelectedGroups] = useState<Group[]>([]);
  const [groupForm, setGroupForm] = useState<GroupForm>({
    query: "",
    data: null,
    role: roles[0]?.value as RoleType,
  });
  const debouncedQuery = useDebounce(userForm.query, 300);

  const [getGroups, { data: groupList }] = useLazyQuery(
    GET_ALL_GROUPS_FOR_A_SPACE,
  );
  const [viewGroupMembers] = useLazyQuery(VIEW_ITEMS_IN_A_USER_GROUP);
  const [inviteUsers, { loading: inviteLoading }] = useMutation(INVITE_USER);

  // Use the hook with default options
  const {
    users: userlist,
    loading: userlistLoading,
    error,
    searchUsers,
    clearResults,
  } = useInviteList(debouncedQuery);

  const onSelectUser = (e: any) => {
    e.preventDefault();
    console.log({ onSelectUser: userForm });

    // If user name is empty
    if (userForm.query === "") return;
    const { firstName, lastName, email } = extractContactInfo(userForm.query);
    if (!email) return notification("error", "Enter valid email");
    const isUserExist = selectedUsers.find((user) => user.email === email);
    if (isUserExist) return notification("error", "Email already exists");

    let user: User;
    if (userForm.data === null) {
      user = {
        _id: "",
        displayName: `${firstName} ${lastName}`.trim()
          ? `${firstName} ${lastName}`
          : email,
        email: email,
        firstName: firstName,
        lastName: lastName,
        image: "",
        role: userForm.role,
      };
    } else {
      user = { ...userForm.data!, role: userForm.role };
    }
    setSelectedUsers((prev) => [...prev, user]);
    setUserForm({
      query: "",
      data: null,
      role: roles[0].value as RoleType,
    });
  };

  const onSelectGroup = async (e: any) => {
    e.preventDefault();
    if (groupForm.data === null && !groupForm.data) return;

    //Checking existing selected
    const isGroupExist = selectedGroups.find(
      (group) => group.slug === groupForm.data?.slug,
    );
    if (isGroupExist) return;

    setSelectedGroups((prev) => [
      ...prev,
      { ...groupForm.data!, role: groupForm.role },
    ]);

    //Adding member from the group to the userlist
    const response = await viewGroupMembers({
      variables: {
        input: {
          slug: groupForm.data?.slug,
          limit: 100,
          page: 1,
        },
      },
    });

    if (!response || !response.data || !response.data.viewItemsInAUserGroup)
      return;
    setSelectedUsers((prev) => [
      ...prev,
      ...response.data!.viewItemsInAUserGroup.users.map((data) => ({
        _id: data._id,
        displayName: data.displayName,
        email: data.email || "",
        firstName: data.firstName,
        lastName: data.lastName,
        image: data.image,
        role: groupForm.role,
      })),
    ]);
    setGroupForm({
      query: "",
      data: null,
      role: roles[0]?.value as RoleType,
    });
  };

  //remove from selected user
  const removeUser = (user: User) => {
    setSelectedUsers(selectedUsers.filter((u) => u._id !== user._id));
  };

  //remove from selected group
  const removeGroup = (group: Group) => {
    setSelectedGroups(selectedGroups.filter((g) => g.slug !== group.slug));
  };

  const onInviteSubmit = async () => {
    console.log({ onSubmit });

    if (onSubmit) return onSubmit(selectedUsers, message);

    try {
      const inviteUserPromises = selectedUsers.map((user) => {
        return inviteUsers({
          variables: {
            input: {
              inviteType,
              spaceId: space,
              tenantId: tenant,
              roomId: room === "room" ? "" : room,
              userId: user._id,
              email: user.email,
              message: message,
              role: user.role,
              firstName: user.firstName || "",
              lastName: user.lastName || "",
            },
          },
        });
      });
      await Promise.all(inviteUserPromises);
      setSelectedGroups([]);
      setSelectedUsers([]);
      setMessage("");
      notification("success", "Invitation sent");
    } catch (error) {
      notification("error", "Failed to invite users");
    }
  };

  return (
    <Panel
      float
      always={true}
      width="200px"
      className={styles.invite}
      icon={faPaperPlane}
      direction="right"
      open={show}
      onToggle={() => {
        setShow((prev) => !prev);
      }}
    >
      <section className={styles.invite__wrapper}>
        <h2 className={styles.invite__title}>
          <Icon icon={faPaperPlane} color="primary" className="mr-2" />
          Invite Participants
        </h2>
        {usersOnly ? null : (
          <RadioButton
            options={["People", "Groups"]}
            selected={type}
            onChange={(e) => setType(e.target.value as "People" | "Groups")}
            className={styles.invite__options}
          />
        )}
        {type === "People" && (
          <div className={styles.invite__form}>
            <form className={styles.form} onSubmit={onSelectUser}>
              <TippyPopover
                maxWidth={600}
                className={styles.suggestions}
                visible={
                  !emailOnly &&
                  showSuggestion &&
                  userlist &&
                  userlist?.length > 0
                }
                interactive
                placement="bottom-start"
                content={
                  <fieldset className={styles["user-list"]}>
                    {userForm.query !== "" &&
                    userlist &&
                    userlist?.length > 0 ? (
                      userlist.map((user, index) => (
                        <label
                          key={index}
                          htmlFor={user._id}
                          className={styles["user-item"]}
                        >
                          <Checkbox
                            id={user._id}
                            // checked={isUserExist(user)}
                            value={user?._id}
                            className={styles.checkbox}
                            onChange={(e) =>
                              setUserForm({
                                ...userForm,
                                query: user.email,
                                data: user,
                              })
                            }
                          />
                          <Avatar
                            size="1.5625rem"
                            src={imagePaths.profile(
                              tenant,
                              user?._id,
                              "avatar",
                              true,
                            )}
                          />
                          <span className={styles["user-list__displayName"]}>
                            {user.displayName}
                          </span>
                          <span>-</span>
                          <span>{getUserName(user)}</span>
                        </label>
                      ))
                    ) : (
                      <li className={styles["no-user"]}>No users found</li>
                    )}
                  </fieldset>
                }
              >
                <fieldset className={styles.form__input}>
                  <label htmlFor="search">Enter name or Email</label>
                  <input
                    id="search"
                    type="text"
                    autoComplete="off"
                    autoCorrect="off"
                    value={userForm.query}
                    onChange={(e) => {
                      const query = e.target.value;
                      setUserForm({ ...userForm, query });
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        onSelectUser(e);
                      }
                    }}
                    onFocus={() => setShowSuggestion(true)}
                    onBlur={() => setShowSuggestion(false)}
                  />
                </fieldset>
              </TippyPopover>
              <hr />
              <fieldset className={styles.form__select}>
                <label htmlFor="role">Role</label>
                <select
                  id="role"
                  value={userForm.role}
                  onChange={(e) => {
                    setUserForm({
                      ...userForm,
                      role: e.target.value as RoleType,
                    });
                  }}
                >
                  {roles.map((role) => (
                    <option key={role.id} value={role.value}>
                      {role.id}
                    </option>
                  ))}
                </select>
              </fieldset>
              <button type="submit">
                <Icon icon={faPlus} size={20} />
              </button>
            </form>
            <fieldset className={styles.invitees}>
              <legend>Invitees</legend>
              <ul>
                {selectedUsers.map((user) => (
                  <li key={user._id + user.email}>
                    <h6>
                      <Avatar size={25} src={""} className="mr-2" />
                      {getUserName(user)}
                    </h6>
                    <div className="flex items-center gap-2">
                      <span>{user.role?.toLowerCase()}</span>
                      <div className={styles.removeIcon}>
                        <IconButton
                          onClick={() => removeUser(user)}
                          icon={faTimes}
                          size={16}
                          variant="primary"
                          iconSize={12}
                          type="button"
                        />
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </fieldset>
          </div>
        )}
        {!usersOnly && type === "Groups" && (
          <div className={styles.invite__form}>
            <form className={styles.form} onSubmit={onSelectGroup}>
              <TippyPopover
                maxWidth={600}
                className={styles.suggestions}
                visible={
                  groupForm.query !== "" &&
                  showSuggestion &&
                  groupList &&
                  groupList?.getAllGroupsForASpace.length > 0
                }
                interactive
                placement="bottom-start"
                content={
                  <fieldset className={styles["user-list"]}>
                    {groupList &&
                    groupList?.getAllGroupsForASpace.length > 0 ? (
                      groupList.getAllGroupsForASpace.map((group, index) => (
                        <label
                          key={index}
                          htmlFor={group._id}
                          className={styles["user-item"]}
                        >
                          <Checkbox
                            id={group._id}
                            // checked={isUserExist(user)}
                            value={group?._id}
                            className={styles.checkbox}
                            onChange={(e) =>
                              setGroupForm({
                                ...groupForm,
                                query: group.groupName,
                                data: group,
                              })
                            }
                          />
                          <Avatar size="1.5625rem" src={""} />
                          <span className={styles["user-list__displayName"]}>
                            {group.groupName}
                          </span>
                        </label>
                      ))
                    ) : (
                      <li className={styles["no-user"]}>No group found</li>
                    )}
                  </fieldset>
                }
              >
                <fieldset className={styles.form__input}>
                  <label htmlFor="search">Group Name</label>
                  <input
                    id="search"
                    type="text"
                    autoComplete="off"
                    autoCorrect="off"
                    value={groupForm.query}
                    onChange={(e) => {
                      const query = e.target.value;
                      setGroupForm({ ...groupForm, query });

                      if (query === "") return;
                      getGroups({
                        variables: {
                          input: {
                            searchTerm: query,
                            spaceId: space,
                          },
                        },
                      });
                    }}
                    onFocus={() => setShowSuggestion(true)}
                    onBlur={() => setShowSuggestion(false)}
                  />
                </fieldset>
              </TippyPopover>
              <hr />
              <fieldset className={styles.form__select}>
                <label htmlFor="role">Role</label>
                <select
                  id="role"
                  value={groupForm.role}
                  onChange={(e) => {
                    console.log(e.target.value);
                    setGroupForm({
                      ...groupForm,
                      role: e.target.value as RoleType,
                    });
                  }}
                >
                  {roles.map((role) => (
                    <option key={role.id} value={role.value}>
                      {role.id}
                    </option>
                  ))}
                </select>
              </fieldset>
              <button type="submit">
                <Icon icon={faPlus} size={20} />
              </button>
            </form>
            <fieldset className={styles.invitees}>
              <legend>Invitees</legend>
              <ul>
                {selectedGroups.map((group) => (
                  <li key={group._id}>
                    <h6>
                      <Avatar size={25} src={""} className="mr-2" />{" "}
                      {group.groupName}
                    </h6>

                    <div className="flex items-center gap-2">
                      <span>{group.role?.toLowerCase()}</span>
                      <div className={styles.removeIcon}>
                        <IconButton
                          onClick={() => removeGroup(group)}
                          icon={faTimes}
                          size={16}
                          variant="primary"
                          iconSize={12}
                          type="button"
                        />
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </fieldset>
          </div>
        )}
        <Textarea
          label="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <Button
          // className={styles.invite__submit}
          onClick={onInviteSubmit}
          variant="contained"
          color="secondary"
          butSize="lg"
          disabled={selectedUsers.length === 0 || inviteLoading}
        >
          Send Invitation
        </Button>
      </section>
    </Panel>
  );
};

export type User =
  GetUsersForSpaceInviteListQuery["getUsersForSpaceInviteList"][number];

type Group = GetAllGroupsForASpaceQuery["getAllGroupsForASpace"][number] & {
  role?: RoleType;
};

type UserForm = {
  query: string;
  data: User | null;
  role: RoleType;
};

type GroupForm = {
  query: string;
  data: Group | null;
  role: RoleType;
};

export default InvitePanel;
