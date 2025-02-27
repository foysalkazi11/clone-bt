import React, { useRef, useState } from "react";
import styles from "./AddMember.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import imagePaths from "configs/images";
import { TippyPopover } from "library/tippy";
import getUserName from "utils/string/userName";
import { useLazyQuery } from "@apollo/client";
import { GET_INVITE_SUGGESTIONS } from "@graphql/component/Invite.graphql";
import { GetUserAndGroupDataQuery } from "@type/graphql";
import { useTenant } from "context/Tenant.context";
import { useParams } from "next/navigation";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faTimes } from "@fortawesome/pro-regular-svg-icons";

export type AddUserSuggestion =
  GetUserAndGroupDataQuery["getUserAndGroupData"][number];

interface AddMemberProps {
  /** Optional label for the text field. */
  className?: string;
  usersState: [AddUserSuggestion[], Dispatch<AddUserSuggestion[]>];
}

const AddMember = (props: AddMemberProps) => {
  const { className, usersState } = props;

  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [users, setUsers] = usersState;
  const [showSuggestion, setShowSuggestion] = useState(false);

  const { tenant, space, room } = useParams<Params>();
  const [getSuggestion, { data }] = useLazyQuery(GET_INVITE_SUGGESTIONS);

  const userList =
    data && data?.getUserAndGroupData.length > 0
      ? data?.getUserAndGroupData
      : [];

  return (
    <TippyPopover
      maxWidth={600}
      className={styles.suggestions}
      visible={showSuggestion && userList.length > 0}
      interactive
      placement="bottom-start"
      content={
        <fieldset className={styles["user-list"]}>
          {query !== "" && userList.length > 0 ? (
            userList.map((user, index) => (
              <label
                key={index}
                htmlFor={user._id}
                className={styles["user-item"]}
                onClick={() => {
                  if (users.find((u) => u._id === user._id)) return;
                  setQuery("");
                  inputRef.current?.focus();
                  setUsers((prev) => [...prev, user]);
                }}
              >
                <Avatar
                  size="1.5625rem"
                  src={imagePaths.profile(tenant, user?._id, "avatar", true)}
                />
                <span className={styles["user-list__displayName"]}>
                  {user.name}
                </span>
                <span>-</span>
                <span>{user.isGroup ? "Group" : getUserName(user)}</span>
              </label>
            ))
          ) : (
            <li className={styles["no-user"]}>No users found</li>
          )}
        </fieldset>
      }
    >
      <fieldset className={`${styles.field} ${className}`}>
        {users.map((user) => (
          <button
            key={user._id}
            className={styles.field__user}
            onClick={() => {
              setUsers((prev) => prev.filter((u) => u._id !== user._id));
            }}
          >
            <Avatar src={""} size={30} />
            <h6>{user.name}</h6>
          </button>
        ))}
        <input
          ref={inputRef}
          autoFocus
          placeholder=""
          type="text"
          className={`${styles.field__input}`}
          value={query}
          onChange={(e) => {
            const query = e.target.value;
            setQuery(query);
            if (query === "") return;
            getSuggestion({
              variables: {
                input: {
                  includeMe: false,
                  searchTerm: query,
                  spaceId: space,
                  roomId: room !== "room" ? room : "",
                  limit: 100,
                },
              },
            });
          }}
          onFocus={() => setShowSuggestion(true)}
          onBlur={() => setShowSuggestion(false)}
        />
        <label>Enter name or email</label>
      </fieldset>
    </TippyPopover>
  );
};

export default AddMember;
