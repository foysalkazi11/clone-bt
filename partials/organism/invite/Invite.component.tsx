import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import React, { ReactNode } from "react";
import styles from "./Invite.module.scss";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import useDebounce from "hooks/useDebounce";
import { useParams } from "next/navigation";
import { GET_USERS_FOR_SPACE_INVITE_LIST } from "@graphql/tenant.graphql";
import { useLazyQuery } from "@apollo/client";
import Suggestion from "../Suggestion/Suggestion.component";
import { UserProfileAndEmail } from "@type/graphql";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { faTimes } from "@fortawesome/pro-light-svg-icons";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import useHideOnClickOutside from "hooks/interface/useHideOnClickOutside";
import TippyTooltip from "library/tippy";
import Button from "@atomic/atoms/Button/Button.component";

const radioButtons = [
  { id: "invite", value: "invite" },
  { id: "Sent", value: "Sent" },
];

enum TenantRoleType {
  OWNER = "OWNER",
  ADMIN = "OWNER",
  ORGANIZER = "OWNER",
  USER = "OWNER",
  MEMBER = "OWNER",
}

type InviteProps = {
  onSubmit: (value: any) => void;
};

const Invite = ({ onSubmit }: InviteProps) => {
  const [radioOption, setRadioOption] =
    React.useState<(typeof radioButtons)[number]["id"]>("invite");
  const [searchTerm, setSearchTerm] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [showSuggestionBox, setShowSuggestionBox] = React.useState(false);
  const [selectedUser, setSelectedUser] = React.useState<UserProfileAndEmail[]>(
    [],
  );
  const hideOnClickOutsideRef = useHideOnClickOutside(() =>
    setShowSuggestionBox(false),
  );

  const debounceValue = useDebounce(searchTerm, 300);
  const params = useParams();
  const space = params?.space;
  const [getUsersList, { data }] = useLazyQuery(
    GET_USERS_FOR_SPACE_INVITE_LIST,
  );
  // console.log(selectedUser);

  const handleRemoveSelectUser = (value: UserProfileAndEmail) => {
    setSelectedUser((pre) => pre.filter((item) => item._id !== value._id));
  };
  // handle submit
  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    e.preventDefault();
    const data = {
      users: selectedUser,
      message,
    };
    onSubmit(data);
  };
  const isUserExist = (user: UserProfileAndEmail) =>
    selectedUser.find((item) => item?._id === user._id);
  const handleSuggestionClick = (item: UserProfileAndEmail) => {
    const isExist = isUserExist(item);
    if (!isExist) setSelectedUser((pre) => [...pre, item]);

    setShowSuggestionBox(false);
  };

  const handleInputFocus = (e: React.FocusEvent<HTMLInputElement, Element>) => {
    setShowSuggestionBox(true); // Set isInputFocused to true when input is focused
  };

  const handleInputBlur = (e: React.FocusEvent<HTMLInputElement, Element>) => {
    setShowSuggestionBox(false); // Set isInputFocused to false when input loses focus
  };

  // use list suggestion
  const suggestions =
    React.useMemo(
      () => data?.getUsersForSpaceInviteList,
      [data?.getUsersForSpaceInviteList],
    ) || [];

  // user list
  const list = React.useCallback((value: UserProfileAndEmail) => {
    const { email, displayName, firstName, lastName, image, role } = value;
    return (
      <div className={styles.userInfo}>
        <div className="flex ai-center">
          <Avatar src={image} className="mr-10" size={28} />
          <p className={styles.userInfo__name}>
            {displayName || `${firstName} ${lastName}` || email}
          </p>
        </div>
        {role && <p className={styles.userInfo__role}>{role}</p>}
      </div>
    );
  }, []);

  // get user list pai call
  React.useEffect(() => {
    if (space) {
      getUsersList({
        variables: {
          input: { spaceId: space as string, searchTerm: debounceValue },
        },
      });
    }
  }, [debounceValue, getUsersList, space]);

  return (
    <div>
      <div className={styles.radioButtonContainer}>
        <RadioButton
          value={radioOption}
          onChange={(e) => setRadioOption(e.target.value)}
          options={radioButtons}
          name="schedule"
        />
      </div>
      <div className={styles.inputContainer}>
        <Textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          label="Message"
        />
        <div style={{ position: "relative" }}>
          <Textfield
            onFocus={handleInputFocus}
            // onBlur={handleInputBlur}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            label="Enter Name or Email"
          />
          <div ref={hideOnClickOutsideRef}>
            {space && showSuggestionBox && (
              <Suggestion
                suggestions={suggestions}
                onSuggestionClick={handleSuggestionClick}
              >
                {/* @ts-ignore */}
                {(value) => list(value)}
              </Suggestion>
            )}
          </div>
        </div>
        {selectedUser?.length ? (
          <div className={styles.selectedUserContainer}>
            {selectedUser?.map((item, index) => (
              <TippyTooltip key={index} content={item?.role || ""}>
                <div
                  className={styles.selectedUserContainer__selectedUser}
                  key={index}
                >
                  <Avatar src={item.image} size={28} />
                  <p className={styles.selectedUserContainer__name}>
                    {item.displayName ||
                      `${item.firstName} ${item.lastName}` ||
                      item.email}
                  </p>
                  <div className={styles.selectedUserContainer__removeIcon}>
                    <IconButton
                      onClick={() => handleRemoveSelectUser(item)}
                      icon={faTimes}
                      size={18}
                      variant="outline"
                      iconSize={12}
                    />
                  </div>
                </div>
              </TippyTooltip>
            ))}
          </div>
        ) : null}

        <div className={styles.inputContainer__submitBtn}>
          <Button
            // type="submit"
            align="center"
            variant="contained"
            color="secondary"
            width={220}
            onClick={(e) => handleSubmit(e)}
          >
            Save Invitation
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Invite;
