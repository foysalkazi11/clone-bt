"use client";
import { TippyPopover } from "library/tippy";
import React, { useState, useEffect } from "react";
import styles from "./Mention.module.scss";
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
import { GET_ALL_GROUPS_FOR_A_SPACE } from "@graphql/collection.graphql";
import {
  GetAllGroupsForASpaceQuery,
  GetUserAndGroupDataQuery,
} from "@type/graphql";
import { GET_INVITE_SUGGESTIONS } from "@graphql/component/Invite.graphql";

type TGroup = GetUserAndGroupDataQuery["getUserAndGroupData"][number];
interface GroupInputProps {
  groups: TGroup[];
  setGroups: React.Dispatch<React.SetStateAction<UserProfile[]>>;
}

const GroupInput: React.FC<GroupInputProps> = ({ groups, setGroups }) => {
  const [inputValue, setInputValue] = useState<string>("");
  const [showUserList, setShowUserList] = useState<boolean>(false);
  const { space, tenant } = useParams();
  // const debounceValue = useDebounce(inputValue, 300);
  const [getSuggestion, { data }] = useLazyQuery(GET_INVITE_SUGGESTIONS);
  const allUsers = data?.getUserAndGroupData || [];

  const handleGetUserSuggestions = async (query: string) => {
    try {
      await getSuggestion({
        variables: {
          input: {
            includeMe: false,
            searchTerm: query,
            spaceId: space as string,
          },
        },
      });
    } catch (error) {}
  };

  // Detect "@" and trigger GraphQL query to get user suggestions
  // useEffect(() => {
  //   const atIndex = debounceValue.lastIndexOf("@");

  //   // If "@" is typed and there's something after it
  //   if (atIndex !== -1 && debounceValue.length > atIndex + 1) {
  //     const query = debounceValue.slice(atIndex + 1).toLowerCase();

  //     // Call the getSuggestion function, passing the query string after "@"
  //     handleGetUserSuggestions(query);

  //     // Show the popover list
  //     setShowUserList(true);
  //   } else {
  //     setShowUserList(false); // Hide the list if "@" is not present or not followed by a string
  //   }
  // }, [debounceValue, getSuggestion]);

  // Handle input changes
  const handleInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setInputValue(e.target.value);
    if (query) {
      await getSuggestion({
        variables: {
          input: {
            includeMe: false,
            searchTerm: query,
            spaceId: space as string,
          },
        },
      });
      setShowUserList(true);
    } else {
      setShowUserList(false);
    }
  };

  const isUserExist = (user: TGroup) => {
    return groups.some((u) => u._id === user._id);
  };

  return (
    <div className={`mt-20 ${styles["mention-input"]}`}>
      <div className={styles["selected-users"]}>
        {/* {groups?.map((user, index) => (
          <Tag
            key={user._id}
            tagName={`@${user?.name}`}
            item={user}
            onDelete={handleRemoveSelectedUsers}
          />
        ))} */}
      </div>
      <TippyPopover
        maxWidth={"100%"}
        visible
        // visible={showUserList && allUsers.length > 0} // Show when user list is available
        interactive={true}
        placement="bottom-start"
        content={<div>HEllo</div>}
        // onClickOutside={() => setShowUserList(false)} //
        // content={
        //   <ul className={styles["user-list"]}>
        //     {allUsers && allUsers?.length > 0 ? (
        //       allUsers?.map((user, index) => (
        //         <li
        //           key={index}
        //           className={styles["user-item"]}
        //           // onClick={() => handleUserSelect(user)}
        //         >
        //           <span className={styles["user-list__displayName"]}>
        //             {user.name}
        //           </span>
        //         </li>
        //       ))
        //     ) : (
        //       <li className={styles["no-user"]}>No users found</li>
        //     )}
        //   </ul>
        // }
      >
        <Textfield
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Type @ to Select a group"
          label="Select Group"
        />
      </TippyPopover>
    </div>
  );
};

export default GroupInput;
