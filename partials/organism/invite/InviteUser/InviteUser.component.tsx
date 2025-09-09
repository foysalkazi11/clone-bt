import React, { useState } from "react";
import styles from "./InviteUser.module.scss";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import useDebounce from "hooks/useDebounce";
import { useParams } from "next/navigation";
import { GET_USERS_FOR_SPACE_INVITE_LIST } from "@graphql/tenant.graphql";
import { useLazyQuery } from "@apollo/client";
import Suggestion from "../../Suggestion/Suggestion.component";
import { RoleType } from "@type/graphql";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { faTimes } from "@fortawesome/pro-light-svg-icons";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import useHideOnClickOutside from "hooks/interface/useHideOnClickOutside";
import TippyTooltip from "library/tippy";
import Button from "@atomic/ui/button/default/Button.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faPlus } from "@fortawesome/pro-solid-svg-icons";
import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";
import { z } from "zod";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { useRoom } from "context/Room.context";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";
import notification from "library/notification";
import getUserName from "utils/string/userName";
import SearchParticipantWithCheckbox from "@atomic/organism/Mention/SearchParticipantWithCheckbox.component";
import { extractContactInfo } from "utils/string/extractContactInfo";

const inviteSchema = z.object({
  email: z.string().email(),
  message: z.string(),
  role: z.nativeEnum(RoleType),
});
type TInvite = z.infer<typeof inviteSchema>;
const inviteDefault: TInvite = {
  email: "",
  message: "",
  role: RoleType.Participant,
};
export type UseData = {
  email: string;
  message: string;
  role: string;
  image: string;
  name: string;
  firstName?: string;
  lastName?: string;
  _id: string | null;
};
export type TInviteLabel = "tenant" | "space" | "room";
type InviteProps = {
  handleInviteSubmit?: (value: { users: UseData[] }) => void;
  role?: Option[];
  inviteSubmittedLoading?: boolean;
  inviteLabel: TInviteLabel;
  messageBoxPlacement?: "top" | "bottom";
  spaceId?: string;
  inviteFrom?: "Client" | "Admin";
};

const InviteUser = ({
  handleInviteSubmit = () => {},
  role = [],
  inviteSubmittedLoading = false,
  inviteLabel = "space",
  messageBoxPlacement = "top",
  spaceId = "",
  inviteFrom = "Admin",
}: InviteProps) => {
  const [selectedUser, setSelectedUser] = React.useState<UseData[]>([]);
  const handleRemoveSelectUser = (value: UseData) => {
    setSelectedUser((pre) => pre.filter((item) => item.email !== value.email));
  };
  const [inputValue, setInputValue] = useState<string>(""); // Input value
  const debounceValue = useDebounce(inputValue, 300);
  // const { data } = useToGetMentionList(debounceValue, true);

  const params = useParams();
  const { slug: roomId = "", isRoom } = useRoom();
  const meetupId = "";
  let space = spaceId || params?.space;
  const [getUsersList, { data, loading }] = useLazyQuery(
    GET_USERS_FOR_SPACE_INVITE_LIST,
  );
  const [message, setMessage] = useState("");

  // get user list pai call
  React.useEffect(() => {
    const { firstName, lastName, email } = extractContactInfo(debounceValue);
    if (space && inviteLabel !== "tenant") {
      getUsersList({
        variables: {
          input: {
            spaceId: space as string,
            searchTerm: debounceValue,
            roomId,
            meetupId,
            firstName,
            lastName,
            email,
          },
        },
      });
    }
  }, [debounceValue, getUsersList, inviteLabel, meetupId, roomId, space]);

  // handle invite
  const handleInvite = () => {
    // e.preventDefault();
    const data = {
      users: selectedUser.map((user) => ({ ...user, message })),
    };
    if (!selectedUser.length)
      return notification("warning", "No users selected");

    handleInviteSubmit(data);
    setSelectedUser([]);
    setInputValue("");
    setMessage("");
  };

  return (
    <>
      {inviteFrom === "Admin" && (
        <InviteForm
          handleInviteSubmit={handleInviteSubmit}
          role={role}
          inviteSubmittedLoading={inviteSubmittedLoading}
          inviteLabel={inviteLabel}
          messageBoxPlacement={messageBoxPlacement}
          spaceId={spaceId}
          selectedUser={selectedUser}
          setSelectedUser={setSelectedUser}
          handleRemoveSelectUser={handleRemoveSelectUser}
        />
      )}

      {inviteFrom === "Client" && (
        <div className="flex flex-col gap-5">
          <SearchParticipantWithCheckbox
            selectedUsers={selectedUser}
            setSelectedUsers={setSelectedUser}
            tagAndInputInSameRow
            users={data?.getUsersForSpaceInviteList}
            inputValue={inputValue}
            setInputValue={setInputValue}
            canEnterUserWithoutLists
          />
          <Textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            name="message"
            label="Message"
          />
        </div>
      )}

      <SentInviteBut
        handleInvite={handleInvite}
        inviteSubmittedLoading={inviteSubmittedLoading}
      />
    </>
  );
};

type InviteFromProps = InviteProps & {
  selectedUser: UseData[];
  setSelectedUser: React.Dispatch<React.SetStateAction<UseData[]>>;
  handleRemoveSelectUser?: (value: UseData) => void;
};
export const InviteForm = ({
  handleInviteSubmit = () => {},
  role = [],
  inviteSubmittedLoading = false,
  inviteLabel = "space",
  messageBoxPlacement = "top",
  spaceId = "",
  selectedUser = [],
  setSelectedUser = () => {},
  handleRemoveSelectUser = () => {},
}: InviteFromProps) => {
  const [showSuggestionBox, setShowSuggestionBox] = React.useState(false);
  // const [selectedUser, setSelectedUser] = React.useState<UseData[]>([]);
  const hideOnClickOutsideRef = useHideOnClickOutside(() =>
    setShowSuggestionBox(false),
  );
  const params = useParams();
  const { slug: roomId = "", isRoom } = useRoom();
  const meetupId = "";
  let space = spaceId || params?.space;

  const methods = useForm({
    defaultValues: inviteDefault,
    resolver: zodResolver(inviteSchema),
  });

  const searchTerm = methods.watch("email");

  const debounceValue = useDebounce(searchTerm, 300);
  const [getUsersList, { data, loading }] = useLazyQuery(
    GET_USERS_FOR_SPACE_INVITE_LIST,
  );

  // use list suggestion
  const suggestions = React.useMemo(
    () => data?.getUsersForSpaceInviteList || [],
    [data?.getUsersForSpaceInviteList],
  );

  const isUserExistWithinSuggestions = (email: string) => {
    return suggestions.find((item) => item?.email === email);
  };

  // console.log(selectedUser);
  const isUserExistWithinSelected = (email: string) => {
    return selectedUser.find((item) => item?.email === email);
  };

  const addUser = (value: UseData) => {
    setSelectedUser((pre) => [...pre, value]);
  };

  // handle submit
  const onSubmit: SubmitHandler<TInvite> = async (data) => {
    const findUser = isUserExistWithinSuggestions(data.email);
    const userExist = isUserExistWithinSelected(data.email);
    let newData: UseData = {
      email: data.email || "",
      message: data?.message || "",
      role: data?.role || "",
      name: "",
      image: "",
      _id: null,
      // firstName: data?.firstName || "",
      // lastName: data?.lastName || "",
    };

    if (role.length) {
      if (findUser) {
        if (!userExist) {
          newData = {
            ...newData,
            name: getUserName(findUser),
            image: findUser.image || "",
            _id: findUser?._id || null,
          };
          addUser(newData);
        }
      } else {
        if (!userExist) {
          addUser(newData);
        }
      }
    } else {
      if (findUser && !userExist) {
        newData = {
          ...newData,
          name: getUserName(findUser),
          // role: findUser.role || "",
          image: findUser.image || "",
          _id: findUser?._id || null,
        };
        addUser(newData);
      } else if (!userExist) {
        addUser(newData);
      }
    }
    methods.setValue("email", "");
    methods.setValue("message", "");
    methods.setValue("role", RoleType.Participant);
  };

  const handleSuggestionClick = (item: UserProfileAndEmail) => {
    methods.setValue("email", item?.email);

    setShowSuggestionBox(false);
  };

  const handleInputFocus = (e: React.FocusEvent<HTMLInputElement, Element>) => {
    setShowSuggestionBox(true); // Set isInputFocused to true when input is focused
  };

  const handleInputBlur = (e: React.FocusEvent<HTMLInputElement, Element>) => {
    setShowSuggestionBox(false); // Set isInputFocused to false when input loses focus
  };

  // user list
  const list = React.useCallback((value: UserProfileAndEmail) => {
    const { email, displayName, firstName, lastName, image, role } = value;
    return (
      <div className={styles.userInfo}>
        <div className="flex items-center">
          <Avatar src={image} className="mr-2" size={28} />
          <p className={styles.userInfo__name}>
            {displayName || `${firstName} ${lastName}` || email}
          </p>
        </div>
        {/* {role && <p className={styles.userInfo__role}>{role}</p>} */}
      </div>
    );
  }, []);

  // get user list pai call
  React.useEffect(() => {
    if (space && inviteLabel !== "tenant") {
      getUsersList({
        variables: {
          input: {
            spaceId: space as string,
            searchTerm: debounceValue,
            roomId,
            meetupId,
          },
        },
      });
    }
  }, [debounceValue, getUsersList, inviteLabel, meetupId, roomId, space]);

  return (
    <FormProvider {...methods}>
      <div
      // onSubmit={methods.handleSubmit(onSubmit)}
      >
        <div className={styles.inputContainer}>
          {/* {messageBoxPlacement === "top" &&( 
            <Textarea
              // value={message}
              // onChange={(e) => setMessage(e.target.value)}
              name="message"
              label="Message"
            />
          )} */}

          <div className={styles.suggestionInputContainer}>
            <div
              className={styles.suggestionInputContainer__userSearch}
              ref={hideOnClickOutsideRef}
            >
              <Textfield
                onFocus={handleInputFocus}
                // onBlur={handleInputBlur}
                // value={searchTerm}
                // onChange={(e) => setSearchTerm(e.target.value)}
                name="email"
                label="Enter Name or Email"
              />

              <Suggestion
                suggestions={suggestions}
                onSuggestionClick={handleSuggestionClick}
                loading={loading}
                isShowSuggestions={
                  showSuggestionBox && inviteLabel !== "tenant"
                }
              >
                {/*  @ts-ignore */}
                {(value) => list(value)}
              </Suggestion>
            </div>

            {role?.length ? (
              <div className={styles.suggestionInputContainer__userRole}>
                <Dropdown
                  name="role"
                  options={role}
                  label="Role"
                  showPlaceholderLabel={false}
                />
              </div>
            ) : null}
            <Button
              type="button"
              align="center"
              variant="contained"
              color="secondary"
              // width={42}
              // height={42}
              onClick={methods.handleSubmit(onSubmit)}
              className={styles.suggestionInputContainer__submitBtn}
            >
              <Icon icon={faPlus} size={24} />
            </Button>
          </div>
          <SelectedUserContainer
            selectedUser={selectedUser}
            handleRemoveSelectUser={handleRemoveSelectUser}
          />

          <Textarea
            // value={message}
            // onChange={(e) => setMessage(e.target.value)}
            name="message"
            label="Message"
          />
        </div>
      </div>
    </FormProvider>
  );
};

export const SentInviteBut = ({
  handleInvite = () => {},
  inviteSubmittedLoading = false,
}: {
  handleInvite?: () => void;
  inviteSubmittedLoading?: boolean;
}) => {
  return (
    <div className={styles.submitBtn}>
      <Button
        // type="submit"
        align="center"
        variant="contained"
        color="secondary"
        width={220}
        onClick={handleInvite}
        disabled={inviteSubmittedLoading}
      >
        {inviteSubmittedLoading ? <Spinner size={24} /> : "Send Invitation"}
      </Button>
    </div>
  );
};
export const SelectedUserContainer = ({
  selectedUser = [],
  handleRemoveSelectUser = () => {},
}: {
  selectedUser?: UseData[];
  handleRemoveSelectUser?: (value: UseData) => void;
}) => {
  return (
    <fieldset className={styles.selectedUserContainer}>
      <legend className={styles.selectedUserContainer__legend}>
        Selected Users/Emails
      </legend>
      {selectedUser?.map((item, index) => (
        <TippyTooltip
          key={index}
          content={capitalizeFirstLetter(item?.role?.toLowerCase()) || ""}
        >
          <div
            className={styles.selectedUserContainer__selectedUser}
            key={index}
          >
            <Avatar src={item.image} size={28} />
            <p className={styles.selectedUserContainer__name}>
              {item.name || item.email}
            </p>
            <div className={styles.selectedUserContainer__removeIcon}>
              <IconButton
                onClick={() => handleRemoveSelectUser(item)}
                icon={faTimes}
                size={18}
                variant="outline"
                iconSize={12}
                type="button"
              />
            </div>
          </div>
        </TippyTooltip>
      ))}
    </fieldset>
  );
};

export default InviteUser;
