import { faPaperPlane, faPlus } from "@fortawesome/pro-regular-svg-icons";
import React, { useState } from "react";
import styles from "./InvitePanel.module.scss";
import Panel from "@atomic/molecules/Panel/Panel.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import SearchParticipantWithCheckbox from "@atomic/organism/Mention/SearchParticipantWithCheckbox.component";
import { TippyPopover } from "library/tippy";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import getUserName from "utils/string/userName";
import imagePaths from "configs/images";
import { useParams } from "next/navigation";
import { useLazyQuery, useMutation } from "@apollo/client";
import { GET_USERS_FOR_SPACE_INVITE_LIST } from "@graphql/tenant.graphql";
import { INVITE_USER } from "@graphql/user.graphql";
import {
  GetUsersForSpaceInviteListQuery,
  InviteType,
  RoleType,
  SpaceRoleType,
  SpaceRoomRoleType,
  TenantRoleType,
} from "@type/graphql";
import { UserType } from "data/users";

interface InvitePanelProps {
  users: any[];
  inviteType: InviteType;
  roles: UserType[];
}
const InvitePanel = (props: InvitePanelProps) => {
  const { users = [], inviteType, roles } = props;
  const { tenant, space } = useParams<Params>();

  const [type, setType] = useState<"People" | "Groups">("People");
  const [show, setShow] = useState(false);
  const [showSuggestion, setShowSuggestion] = useState(false);
  const [selected, setSelected] = useState<User[]>([]);
  const [form, setForm] = useState<{
    query: string;
    user: User | null;
    role: RoleType;
  }>({
    query: "",
    user: null,
    role: roles[0].value as RoleType,
  });

  const [getUsers, { data: userlist }] = useLazyQuery(
    GET_USERS_FOR_SPACE_INVITE_LIST,
  );
  const [inviteUsers] = useMutation(INVITE_USER);

  const onSelectUser = (e: any) => {
    e.preventDefault();
    if (form.user === null && !form.user) return;
    setSelected((prev) => [...prev, { ...form.user!, role: form.role }]);
  };

  const onInviteSubmit = () => {
    for (let i = 0; i < selected.length; i++) {
      const user = selected[i];
      inviteUsers({
        variables: {
          input: {
            inviteType,
            spaceId: space,
            tenantId: tenant,
            email: user.email,
            message: "Hello",
          },
        },
      });
    }
  };

  return (
    <Panel
      float
      always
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
        <h2 className={styles.invite__title}>Invite Participants</h2>
        <RadioButton
          options={["People", "Groups"]}
          selected={type}
          onChange={(e) => setType(e.target.value as "People" | "Groups")}
          className={styles.invite__options}
        />
        <div className={styles.invite__form}>
          <form className={styles.form} onSubmit={onSelectUser}>
            <TippyPopover
              maxWidth={600}
              className={styles.suggestions}
              visible={
                showSuggestion &&
                userlist &&
                userlist?.getUsersForSpaceInviteList.length > 0
              }
              interactive
              placement="bottom-start"
              content={
                <fieldset className={styles["user-list"]}>
                  {userlist &&
                  userlist?.getUsersForSpaceInviteList.length > 0 ? (
                    userlist.getUsersForSpaceInviteList.map((user, index) => (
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
                            setForm({
                              ...form,
                              query: user.email,
                              user,
                            })
                          }
                        />
                        <Avatar
                          size="2.5rem"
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

              // onClickOutside={() => setShowUserList(false)} // Close popover on outside click
            >
              <fieldset className={styles.form__input}>
                <label htmlFor="search">Enter name or Email</label>
                <input
                  id="search"
                  type="text"
                  autoComplete="off"
                  autoCorrect="off"
                  value={form.query}
                  onChange={(e) => {
                    const query = e.target.value;
                    setForm({ ...form, query });
                    if (query === "") return;
                    getUsers({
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
                value={form.role}
                onChange={(e) => {
                  console.log(e.target.value);
                  setForm({ ...form, role: e.target.value as RoleType });
                }}
              >
                {roles.map((role) => (
                  <option key={role.id} value={role.value}>
                    {role.id}
                  </option>
                ))}
                {/* <option value="" selected>
                User
              </option> */}
              </select>
            </fieldset>
            <button type="submit">
              <Icon icon={faPlus} size={20} />
            </button>
          </form>
          <fieldset className={styles.invitees}>
            <legend>Invitees</legend>
            <ul>
              {selected.map((user) => (
                <li key={user._id}>
                  <h6>
                    <Avatar size={25} src={""} className="mr-10" />{" "}
                    {getUserName(user)}
                  </h6>
                  <span>{user.role?.toLowerCase()}</span>
                </li>
              ))}
              {/* <li>
              <h6>
                <Avatar size={30} src={""} className="mr-10" /> Dee Sims
              </h6>
              <span>Faciliator</span>
            </li>
            <li>
              <h6>
                <Avatar size={30} src={""} className="mr-10" /> Dee Sims
              </h6>
              <span>Faciliator</span>
            </li> */}
            </ul>
          </fieldset>
          <Textarea label="Message" />
          <button className={styles.invite__submit} onClick={onInviteSubmit}>
            Send Invitation
          </button>
        </div>
      </section>
    </Panel>
  );
};

type User =
  GetUsersForSpaceInviteListQuery["getUsersForSpaceInviteList"][number];

export default InvitePanel;
