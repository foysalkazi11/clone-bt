"use client";
import { TippyPopover } from "library/tippy";
import TippyTooltip from "library/tippy";
import React, { useState, useEffect, useRef } from "react";
import styles from "./SearchParticipantWithCheckbox.module.scss";

import getUserName from "utils/string/userName";
import notification from "library/notification";
import { useParams } from "next/navigation";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import imagePaths from "configs/images";
import Tag from "@atomic/atoms/Tag/Tag.component";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import { RoleType } from "@type/graphql";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { faCircleCheck, faPaperPlane } from "@fortawesome/pro-light-svg-icons";
import Status from "@atomic/atoms/Status/Status.component";
import useGetUserOnlineStatue from "hooks/api/user/useGetUserOnlineStatus";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { extractContactInfo } from "utils/string/extractContactInfo";

type TUser = {
  _id: string;
  displayName: string;
  firstName?: string | null;
  lastName?: string | null;
  email?: string | null;
  image?: string | null;
  role?: RoleType | null;
  isInMeet?: boolean | null;
  disabled?: boolean | null;
};

interface MentionInputProps {
  users?: TUser[];
  inputValue?: string;
  setInputValue?: React.Dispatch<React.SetStateAction<string>>;
  selectedUsers: UserProfile[];
  setSelectedUsers: React.Dispatch<React.SetStateAction<UserProfile[]>>;
  inputLabel?: string;
  tagAndInputInSameRow?: boolean;
  canEnterUserWithoutLists?: boolean;
}

const SearchParticipantWithCheckbox: React.FC<MentionInputProps> = ({
  selectedUsers,
  setSelectedUsers,
  inputLabel = "",
  tagAndInputInSameRow = false,
  canEnterUserWithoutLists = false,
  users = [],
  inputValue = "",
  setInputValue = () => {},
}) => {
  const [showUserList, setShowUserList] = useState<boolean>(false); // Show/Hide popover
  const { space, tenant } = useParams();
  const status = useGetUserOnlineStatue();
  const inputRef = useRef<HTMLInputElement>(null);

  // useEffect(() => {
  //   if (users.length) {
  //     setShowUserList(true);
  //   } else {
  //     setShowUserList(false);
  //   }
  // }, [users.length]);
  // Add handlers for input focus
  const handleInputFocus = () => {
    setShowUserList(true);
  };

  // const handleInputBlur = () => {
  //   // Small delay to allow checkbox clicks to register
  //   setTimeout(() => {
  //     setShowUserList(false);
  //   }, 200);
  // };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    user: UserProfile,
  ) => {
    e.stopPropagation();
    e?.target?.checked
      ? handleUserSelect(user)
      : handleRemoveSelectedUsers(user);
  };

  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const isUserExist = (user: TUser) => {
    return selectedUsers.some((u) => u._id === user._id);
  };

  // remove form selected user
  const handleRemoveSelectedUsers = (userInfo: UserProfile) => {
    const updatedUsers = selectedUsers.filter((user) =>
      user._id ? user._id !== userInfo?._id : user.email !== userInfo?.email,
    );
    setSelectedUsers(updatedUsers);
  };

  // Handle user selection from dropdown
  const handleUserSelect = (user: TUser) => {
    //console.log({ handleUserSelect: user });

    if (isUserExist(user) || user?.disabled) {
      notification("warning", "User already selected");
    } else {
      setSelectedUsers([...selectedUsers, user]); // Add selected user to the list
      setInputValue(""); // Clear input after selection
      //setShowUserList(false); // Hide popover after user selection
    }
  };

  // Add new handler for enter key press
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (!canEnterUserWithoutLists) return;
      const { firstName, lastName, email } = extractContactInfo(inputValue);
      console.log({ firstName, lastName, email });
      // const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email) return notification("error", "Enter valid email");
      const isEmailExist = selectedUsers.find((user) => user.email === email);
      if (isEmailExist) return notification("error", "Email already exists");

      setSelectedUsers([
        ...selectedUsers,
        {
          _id: "",
          displayName: `${firstName} ${lastName}`.trim()
            ? `${firstName} ${lastName}`
            : email,
          firstName: firstName,
          lastName: lastName,
          email: email,
          image: "",
        },
      ]);
      setInputValue(""); // Clear input after selection
      setShowUserList(false);
      inputRef.current?.blur(); // Remove focus from input
    }
  };

  if (tagAndInputInSameRow) {
    return (
      <div className={styles["mention-input"]}>
        {/* Display selected users */}
        {/* <div className={styles["selected-users"]}>
        {selectedUsers.map((user, index) => (
          <span key={index} className={styles["selected-user"]}>
            @{user.displayName}
          </span>
        ))}
      </div> */}

        {/* Tippy Popover with input field */}
        <TippyPopover
          maxWidth={"100%"}
          visible={showUserList && users.length > 0} // Show when user list is available
          interactive={true}
          placement="bottom-start"
          hideOnClick={false}
          content={
            <ul className={styles["user-list"]}>
              {users.length > 0 ? (
                users.map((user, index) => {
                  const isMeetInvited = user?.disabled;
                  return (
                    <li key={index} className={styles["user-item"]}>
                      <Checkbox
                        checked={isUserExist(user)}
                        value={user?._id}
                        className={styles.checkbox}
                        onChange={(e) => handleChange(e, user)}
                      />
                      <Avatar
                        size="1.5625rem"
                        src={imagePaths.profile(
                          tenant as string,
                          user?._id,
                          "avatar",
                          true,
                        )}
                      />
                      <span className={styles["user-list__displayName"]}>
                        {user.displayName}
                      </span>
                      {/* <span>-</span> */}
                      <Status
                        online={status[user?._id]?.isInMeet || false}
                        size="small"
                        className="ml-1 mr-1"
                      />
                      <span>{getUserName(user)}</span>{" "}
                      {isMeetInvited && (
                        <Icon
                          className="ml-2"
                          icon={faCircleCheck}
                          color="var(--color-accepted)"
                        />
                      )}
                    </li>
                  );
                })
              ) : (
                <li className={styles["no-user"]}>No users found</li>
              )}
            </ul>
          }
          onClickOutside={() => setShowUserList(false)} // Close popover on outside click
        >
          {/* Input field */}
          <fieldset className={styles.tagsAndInputContainer}>
            <legend>Add participants</legend>
            <div className={styles["tagsAndInputContainer__selected-users"]}>
              {selectedUsers.map((user, index) => (
                <TippyTooltip
                  key={user?._id || user?.displayName || user?.email}
                  content={
                    <div className="p-2">
                      <div className="font-semibold text-sm text-[var(--foreground-dark)]">
                        {user?.displayName ||
                          user?.firstName ||
                          user?.lastName ||
                          "Unknown User"}
                      </div>
                      {user?.email && (
                        <div className="text-xs mt-1 text-[var(--foreground)]">
                          {user.email}
                        </div>
                      )}
                      {user?.role && (
                        <div className="text-xs mt-1 text-[var(--foreground-light)]">
                          Role: {user.role}
                        </div>
                      )}
                    </div>
                  }
                  placement="top"
                  delay={300}
                >
                  <div>
                    <Tag
                      // style={{ padding: "1.0000rem .3.7500rem" }}
                      tagName={
                        <div className="flex items-center gap-1">
                          {user?.image ? (
                            <Avatar
                              size="1.5625rem"
                              src={imagePaths.profile(
                                tenant as string,
                                user?._id,
                                "avatar",
                                true,
                              )}
                            />
                          ) : (
                            <IconButton
                              size={25}
                              iconSize={14}
                              icon={faPaperPlane}
                              variant="secondaryLight"
                            />
                          )}

                          <span>{user?.displayName || user?.email}</span>
                        </div>
                      }
                      item={user}
                      onDelete={handleRemoveSelectedUsers}
                    />
                  </div>
                </TippyTooltip>
              ))}
              <Textfield
                type="text"
                ref={inputRef}
                onKeyDown={handleKeyPress}
                onFocus={handleInputFocus}
                value={inputValue}
                onChange={handleInputChange}
                placeholder="Enter name and email"
                className={styles["tagsAndInputContainer__inputField"]}
                style={{
                  width: "100%",
                  flexGrow: 1,
                  minWidth: "12rem",
                  border: "none",
                  padding: 0,
                  background: "transparent",
                }}
              />
            </div>
          </fieldset>
        </TippyPopover>
      </div>
    );
  }

  return (
    <div className={styles["mention-input"]}>
      {/* Display selected users */}
      {/* <div className={styles["selected-users"]}>
        {selectedUsers.map((user, index) => (
          <span key={index} className={styles["selected-user"]}>
            @{user.displayName}
          </span>
        ))}
      </div> */}
      <div className={styles["selected-users"]}>
        {selectedUsers.map((user, index) => (
          <Tag
            key={user?._id}
            style={{ padding: "1.0000rem .3.7500rem" }}
            tagName={
              <div className="flex items-center gap-2">
                <Avatar
                  size="1.5625rem"
                  src={imagePaths.profile(
                    tenant as string,
                    user?._id,
                    "avatar",
                    true,
                  )}
                />{" "}
                <span>{user?.displayName}</span>
              </div>
            }
            item={user}
            onDelete={handleRemoveSelectedUsers}
          />
        ))}
      </div>

      {/* Tippy Popover with input field */}
      <TippyPopover
        maxWidth={"100%"}
        visible={showUserList && users.length > 0} // Show when user list is available
        interactive={true}
        placement="bottom-start"
        content={
          <ul className={styles["user-list"]}>
            {users.length > 0 ? (
              users.map((user, index) => {
                const isMeetInvited = user?.disabled;
                return (
                  <li
                    key={index}
                    className={styles["user-item"]}
                    // onClick={() => handleUserSelect(user)}
                  >
                    <Checkbox
                      checked={isUserExist(user)}
                      value={user?._id}
                      onChange={(e) => handleChange(e, user)}
                    />
                    <Avatar
                      size="1.5625rem"
                      src={imagePaths.profile(
                        tenant as string,
                        user?._id,
                        "avatar",
                        true,
                      )}
                    />{" "}
                    <span className={styles["user-list__displayName"]}>
                      {user.displayName}
                    </span>
                    <span>-</span>
                    <span>{getUserName(user)}</span>
                    {isMeetInvited && (
                      <Icon
                        className="ml-2"
                        icon={faCircleCheck}
                        color="var(--color-accepted)"
                      />
                    )}
                  </li>
                );
              })
            ) : (
              <li className={styles["no-user"]}>No users found</li>
            )}
          </ul>
        }
        onClickOutside={() => setShowUserList(false)} // Close popover on outside click
      >
        {/* Input field */}
        <Textfield
          type="text"
          // ref={inputRef}
          // onKeyDown={handleKeyPress}
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Enter name and email"
          label={inputLabel || "Select User"}
          style={{ width: "100%" }}
        />
      </TippyPopover>
    </div>
  );
};

export default SearchParticipantWithCheckbox;
