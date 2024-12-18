"use client";
import { TippyPopover } from "library/tippy";
import React, { useState, useEffect } from "react";
import styles from "./SearchParticipantWithCheckbox.module.scss";
import { useLazyQuery } from "@apollo/client";
import { GET_MENTION_SUGGESTION } from "@graphql/mentions.graphql";
// import { UserProfile } from "@type/graphql";
import getUserName from "utils/string/userName";
import notification from "@atomic/atoms/Notification.component";
import { useParams } from "next/navigation";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import imagePaths from "configs/images";
import Tag from "@atomic/atoms/Tag/Tag.component";
import useDebounce from "hooks/useDebounce";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
// import Tippy from "@tippyjs/react";
// import "tippy.js/dist/tippy.css"; // Import Tippy.js default styles
// import "./MentionInput.scss";
type TUser = UserProfile;

interface MentionInputProps {
  //   allUsers: TUser[];
  selectedUsers: UserProfile[];
  setSelectedUsers: React.Dispatch<React.SetStateAction<UserProfile[]>>;
  showIncludeMe?: boolean;
  spaceId?: string;
  inputLabel?: string;
  tagAndInputInSameRow?: boolean;
}

const SearchParticipantWithCheckbox: React.FC<MentionInputProps> = ({
  selectedUsers,
  setSelectedUsers,
  showIncludeMe = false,
  spaceId = "",
  inputLabel = "",
  tagAndInputInSameRow = false,
}) => {
  const [inputValue, setInputValue] = useState<string>(""); // Input value
  //const [selectedUsers, setSelectedUsers] = useState<TUser[]>([]); // Selected users
  //const [filteredUsers, setFilteredUsers] = useState<TUser[]>([]); // Filtered user list
  const [showUserList, setShowUserList] = useState<boolean>(false); // Show/Hide popover
  const { space, tenant } = useParams();
  const debounceValue = useDebounce(inputValue, 300);
  const [getSuggestion, { data }] = useLazyQuery(GET_MENTION_SUGGESTION, {});
  const allUsers = data?.getUserMentionList || [];

  const handleGetUserSuggestions = React.useCallback(
    async (query: string) => {
      try {
        await getSuggestion({
          variables: {
            input: {
              searchTerm: query,
              spaceId: spaceId || (space as string),
              includeMe: showIncludeMe,
            },
          },
          // pollInterval: 5000,
        });
      } catch (error) {}
    },
    [getSuggestion, showIncludeMe, spaceId, space],
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    user: UserProfile,
  ) => {
    e.stopPropagation();
    e?.target?.checked
      ? handleUserSelect(user)
      : handleRemoveSelectedUsers(user);
  };

  // Detect "@" and trigger GraphQL query to get user suggestions
  useEffect(() => {
    // If "@" is typed and there's something after it
    if (debounceValue) {
      // Call the getSuggestion function, passing the query string after "@"
      handleGetUserSuggestions(debounceValue);

      // Show the popover list
      setShowUserList(true);
    } else {
      setShowUserList(false); // Hide the list if "@" is not present or not followed by a string
    }
  }, [debounceValue, getSuggestion, handleGetUserSuggestions]);

  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const isUserExist = (user: TUser) => {
    return selectedUsers.some((u) => u._id === user._id);
  };

  // remove form selected user
  const handleRemoveSelectedUsers = (userInfo: UserProfile) => {
    const updatedUsers = selectedUsers.filter(
      (user) => user._id !== userInfo?._id,
    );
    setSelectedUsers(updatedUsers);
  };

  // Handle user selection from dropdown
  const handleUserSelect = (user: TUser) => {
    //console.log({ handleUserSelect: user });

    if (isUserExist(user)) {
      notification("info", "User already selected");
    } else {
      setSelectedUsers([...selectedUsers, user]); // Add selected user to the list
      setInputValue(""); // Clear input after selection
      setShowUserList(false); // Hide popover after user selection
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
          visible={showUserList && allUsers.length > 0} // Show when user list is available
          interactive={true}
          placement="bottom-start"
          content={
            <ul className={styles["user-list"]}>
              {allUsers.length > 0 ? (
                allUsers.map((user, index) => (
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
                      size="2.5rem"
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
                  </li>
                ))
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
                <Tag
                  key={user?._id}
                  style={{ padding: "1.6rem .6rem" }}
                  tagName={
                    <div className="d-flex ai-center gap-10">
                      <Avatar
                        size="2.5rem"
                        src={imagePaths.profile(
                          tenant as string,
                          user?._id,
                          "avatar",
                          true,
                        )}
                      />{" "}
                      <span>{user?.displayName || user?.email}</span>
                    </div>
                  }
                  item={user}
                  onDelete={handleRemoveSelectedUsers}
                />
              ))}
              <Textfield
                type="text"
                //   className={styles["input-field"]}
                value={inputValue}
                onChange={handleInputChange}
                placeholder="Enter name and email"
                // label={inputLabel || "Select User"}
                className={styles["tagsAndInputContainer__inputField"]}
                style={{ width: "20rem", border: "none", padding: 0 }}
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
            style={{ padding: "1.6rem .6rem" }}
            tagName={
              <div className="d-flex ai-center gap-10">
                <Avatar
                  size="2.5rem"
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
        visible={showUserList && allUsers.length > 0} // Show when user list is available
        interactive={true}
        placement="bottom-start"
        content={
          <ul className={styles["user-list"]}>
            {allUsers.length > 0 ? (
              allUsers.map((user, index) => (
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
                    size="2.5rem"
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
                </li>
              ))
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
          //   className={styles["input-field"]}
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
