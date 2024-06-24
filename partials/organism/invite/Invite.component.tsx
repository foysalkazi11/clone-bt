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
import { RoleType, UserProfileAndEmail } from "@type/graphql";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { faTimes } from "@fortawesome/pro-light-svg-icons";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import useHideOnClickOutside from "hooks/interface/useHideOnClickOutside";
import TippyTooltip from "library/tippy";
import Button from "@atomic/atoms/Button/Button.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faPlus } from "@fortawesome/pro-solid-svg-icons";
import Combobox from "@atomic/atoms/Forms/combobox/Combobox.component";
import { SPACE_USER_TYPE } from "data/users";
import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";
import { z } from "zod";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import notification from "@atomic/atoms/Notification.component";
import SentInvite from "./partials/sentInvite/SentInvite.component";
import { useRoom } from "context/Room.context";
import ToggleCard from "@atomic/atoms/ToggleCard/toggleCard.component";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";

const radioButtons = [
  { id: "Invite", value: "Invite" },
  { id: "Sent", value: "Sent" },
];

const inviteSchema = z.object({
  email: z.string().email(),
  message: z.string(),
  role: z.string().trim().min(1, { message: "Required" }),
});
type TInvite = z.infer<typeof inviteSchema>;
const inviteDefault: TInvite = {
  email: "",
  message: "",
  role: "",
};
export type UseData = {
  email: string;
  message: string;
  role: string;
  image: string;
  name: string;
  _id: string;
};

type InviteProps = {
  handleInviteSubmit: (value: any) => void;
  role?: Option[];
  inviteSubmittedLoading?: boolean;
};

const Invite = ({
  handleInviteSubmit = () => {},
  role = [],
  inviteSubmittedLoading = false,
}: InviteProps) => {
  const [toggler, setToggler] = React.useState(true);
  // const [radioOption, setRadioOption] = React.useState("Invite");
  const [showSuggestionBox, setShowSuggestionBox] = React.useState(false);
  const [selectedUser, setSelectedUser] = React.useState<UseData[]>([]);
  const hideOnClickOutsideRef = useHideOnClickOutside(() =>
    setShowSuggestionBox(false),
  );
  const params = useParams();
  const { tenant = "", spaceType = "", space = "" } = params;
  const { slug: roomId = "", isRoom } = useRoom();
  const meetupId = "";

  const methods = useForm({
    defaultValues: roomId
      ? { ...inviteDefault, role: "PARTICIPANT" }
      : inviteDefault,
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

  const handleRemoveSelectUser = (value: UseData) => {
    setSelectedUser((pre) => pre.filter((item) => item.email !== value.email));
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
      _id: "",
    };

    if (role.length) {
      if (findUser) {
        if (!userExist) {
          newData = {
            ...newData,
            name:
              findUser.displayName ||
              `${findUser.firstName} ${findUser.lastName}` ||
              findUser.email,
            image: findUser.image || "",
            _id: findUser?._id || "",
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
          name:
            findUser.displayName ||
            `${findUser.firstName} ${findUser.lastName}` ||
            findUser.email,
          // role: findUser.role || "",
          image: findUser.image || "",
          _id: findUser?._id || "",
        };
        addUser(newData);
      }
    }

    methods.reset();
  };

  // handle invite
  const handleInvite = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    e.preventDefault();
    const data = {
      users: selectedUser,
    };

    handleInviteSubmit(data);
    setSelectedUser([]);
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
          input: {
            spaceId: space as string,
            searchTerm: debounceValue,
            roomId,
            meetupId,
          },
        },
      });
    }
  }, [debounceValue, getUsersList, meetupId, roomId, space]);

  return (
    <div>
      <div className={styles.radioButtonContainer}>
        <ToggleCard
          noRoute
          toggler={toggler}
          setTogglerFunc={setToggler}
          leftToggleHeading="Invite"
          rightToggleHeading="Sent"
          headingStyle={{
            padding: "15px 5px",
          }}
        />

        {/* <RadioButton
          onChange={(e) => setRadioOption(e.target.value)}
          selected={radioOption}
          options={radioButtons}
          name="invite"
        /> */}
      </div>

      {toggler ? (
        <>
          <FormProvider {...methods}>
            <form onSubmit={methods.handleSubmit(onSubmit)}>
              <div className={styles.inputContainer}>
                <Textarea
                  // value={message}
                  // onChange={(e) => setMessage(e.target.value)}
                  name="message"
                  label="Message"
                />

                <div className={styles.suggestionInputContainer}>
                  <div className={styles.suggestionInputContainer__userSearch}>
                    <Textfield
                      onFocus={handleInputFocus}
                      // onBlur={handleInputBlur}
                      // value={searchTerm}
                      // onChange={(e) => setSearchTerm(e.target.value)}
                      name="email"
                      label="Enter Name or Email"
                    />
                    <div ref={hideOnClickOutsideRef}>
                      {space && showSuggestionBox && (
                        <Suggestion
                          suggestions={suggestions}
                          onSuggestionClick={handleSuggestionClick}
                          loading={loading}
                        >
                          {/*  @ts-ignore */}
                          {(value) => list(value)}
                        </Suggestion>
                      )}
                    </div>
                  </div>
                  {role?.length ? (
                    <div className={styles.suggestionInputContainer__userRole}>
                      <Dropdown name="role" options={role} label="Role" />
                    </div>
                  ) : null}
                  <Button
                    type="submit"
                    align="center"
                    variant="contained"
                    color="secondary"
                    width={40}
                    height={42}
                    // onClick={(e) => handleSubmit(e)}
                  >
                    <Icon icon={faPlus} size={24} />
                  </Button>
                </div>
              </div>
            </form>
          </FormProvider>

          {selectedUser?.length ? (
            <div className={styles.selectedUserContainer}>
              {selectedUser?.map((item, index) => (
                <TippyTooltip
                  key={index}
                  content={
                    capitalizeFirstLetter(item?.role?.toLowerCase()) || ""
                  }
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
                      />
                    </div>
                  </div>
                </TippyTooltip>
              ))}
            </div>
          ) : null}

          <div className={styles.submitBtn}>
            <Button
              // type="submit"
              align="center"
              variant="contained"
              color="secondary"
              width={220}
              onClick={(e) => handleInvite(e)}
            >
              {inviteSubmittedLoading ? (
                <Spinner size={24} />
              ) : (
                "Send Invitation"
              )}
            </Button>
          </div>
        </>
      ) : (
        <SentInvite />
      )}
      {/* {radioOption === "Sent" && <SentInvite />} */}
    </div>
  );
};

export default Invite;
