import { useLazyQuery, useMutation } from "@apollo/client";
import Button from "@atomic/atoms/Button/Button.component";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Headline from "@atomic/molecules/Headline/Headline.component";
import Modal from "@atomic/molecules/Modal/Modal.component";
import { faTimes, faUserGear } from "@fortawesome/pro-light-svg-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  RoleType,
  InviteType,
  InviteInput,
  UserProfileAndEmail,
} from "@type/graphql";
import { TENANT_USER_TYPE, SPACE_USER_TYPE } from "data/users";
import { useForm, SubmitHandler, FormProvider } from "react-hook-form";
import { z } from "zod";

import styles from "./Invite.module.scss";
import notification from "@atomic/atoms/Notification.component";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { useUser } from "context/Auth.context";
import useDebounce from "hooks/useDebounce";
import { useEffect, useMemo, useState } from "react";
import { GET_USERS_FOR_SPACE_INVITE_LIST } from "@graphql/tenant.graphql";
import useHideOnClickOutside from "hooks/interface/useHideOnClickOutside";
import useInviteUser from "hooks/api/useInviteUser";
import InviteUser, {
  UseData,
} from "@atomic/organism/invite/InviteUser/InviteUser.component";
import { useParams } from "next/navigation";
import { useSpace } from "context/Space.context";
import { useRoom } from "context/Room.context";

const inviteSchema = z.object({
  // firstName: z.string(),
  // lastName: z.string(),
  email: z.string().email(),
  message: z.string(),
  role: z.nativeEnum(RoleType),
});
type TInvite = z.infer<typeof inviteSchema>;
const inviteDefault: TInvite = {
  // firstName: "",
  // lastName: "",
  email: "",
  message: "",
  role: RoleType.Admin,
};

const InviteModal = ({
  show,
  onHide,
  spaceSlug = "",
}: {
  show: boolean;
  onHide: () => void;
  spaceSlug?: string;
}) => {
  const params = useParams();
  const { tenant } = params;
  const { id, isHome } = useSpace();
  const space = id && !isHome ? id : null;
  const { slug: room } = useRoom();
  const [selectedSuggestion, setSelectedSuggestion] = useState<TItem>(
    {} as TItem,
  );
  const [showSuggestionBox, setShowSuggestionBox] = useState(false);
  const methods = useForm({
    defaultValues: inviteDefault,
    resolver: zodResolver(inviteSchema),
  });
  const userRole = methods.watch("role");
  const { handleInviteUser, loading } = useInviteUser();
  const [getUsersForSpaceInviteList, { data }] = useLazyQuery(
    GET_USERS_FOR_SPACE_INVITE_LIST,
  );
  const user = useUser();
  const emailWatch = methods.watch("email");
  const emailDebounceValue = useDebounce(emailWatch, 300);
  const hideOnClickOutsideRef = useHideOnClickOutside(() =>
    setShowSuggestionBox(false),
  );

  // const onSubmit: SubmitHandler<TInvite> = async (data) => {
  const onSubmit = async ({ users }: { users: UseData[] }) => {
    let inviteType: InviteType = {} as InviteType;
    if (tenant && space && room) {
      inviteType = InviteType.Room;
    } else if (tenant && space) {
      inviteType = InviteType.Space;
    } else {
      inviteType = InviteType.Tenant;
    }
    let input: InviteInput[] = [];
    users.forEach((user) => {
      input.push({
        email: user.email || "",
        message: user.message || "",
        role: user.role as RoleType,
        inviteType,
        userId: user._id,
        tenantId: (tenant as string) || "",
        spaceId: (space as string) || "",
        roomId: (room as string) || "",
      });
    });

    // if (spaceSlug) {
    //   if (!selectedSuggestion._id || selectedSuggestion.email !== data.email)
    //     return notification(
    //       "error",
    //       "You must have to select email from the suggestion list",
    //     );
    //   input = {
    //     ...data,
    //     spaceId: spaceSlug,
    //     inviteType: InviteType.Space,
    //     userId: selectedSuggestion._id,
    //   };
    // } else {
    //   input = {
    //     ...data,
    //     inviteType: InviteType.Tenant,
    //   };
    // }
    try {
      await handleInviteUser({ invites: input, notRegisteredEmails: [] });
      notification("success", "Invite successfully");
      onHide();
    } catch (error: any) {
      notification("error", error?.message || "Failed to invite");
      onHide();
    }
  };

  const suggestions =
    useMemo(
      () => data?.getUsersForSpaceInviteList,
      [data?.getUsersForSpaceInviteList],
    ) || [];

  const handleSuggestionClick = (item: TItem) => {
    methods.setValue("email", item.email);
    setSelectedSuggestion(item);
    setShowSuggestionBox(false);
  };

  const handleInputFocus = (e: React.FocusEvent<HTMLInputElement, Element>) => {
    setShowSuggestionBox(true); // Set isInputFocused to true when input is focused
  };

  const handleInputBlur = (e: React.FocusEvent<HTMLInputElement, Element>) => {
    setShowSuggestionBox(false); // Set isInputFocused to false when input loses focus
  };

  useEffect(() => {
    if (spaceSlug) {
      getUsersForSpaceInviteList({
        variables: {
          input: { spaceId: spaceSlug, searchTerm: emailDebounceValue },
        },
      });
    }
  }, [emailDebounceValue, getUsersForSpaceInviteList, spaceSlug]);
  return (
    <Modal show={show} hideModal={onHide}>
      <div className={styles.modal}>
        <IconButton
          icon={faTimes}
          size={24}
          iconSize={18}
          className={styles.modal__close}
          onClick={onHide}
        />
        <Headline title="Invite User" icon={faUserGear} className="mb-30" />
        <InviteUser
          handleInviteSubmit={onSubmit}
          role={spaceSlug ? SPACE_USER_TYPE : TENANT_USER_TYPE}
          inviteLabel={spaceSlug ? "space" : "tenant"}
          inviteSubmittedLoading={loading}
        />

        {/* 
        <FormProvider {...methods}>
          <form className="row" onSubmit={methods.handleSubmit(onSubmit)}>
            <fieldset className={styles.radioButtonContainer}>
              <label>Role: </label>
              <RadioButton
                options={spaceSlug ? SPACE_USER_TYPE : TENANT_USER_TYPE}
                name="role"
                selected={userRole}
              />
            </fieldset>
            
            <div style={{ position: "relative" }}>
              <fieldset className="col-12">
                <Textfield
                  onFocus={handleInputFocus}
                  onBlur={handleInputBlur}
                  name="email"
                  label="Email Address"
                  placeholder={
                    spaceSlug ? "Search by email and select" : "Enter email"
                  }
                />
              </fieldset>
              <div ref={hideOnClickOutsideRef}>
                {spaceSlug && showSuggestionBox && (
                  <Suggestion
                    suggestions={suggestions}
                    onSuggestionClick={handleSuggestionClick}
                  />
                )}
              </div>
            </div>

            <fieldset className="col-12">
              <Textarea name="message" label="Message" />
            </fieldset>
            <fieldset className="col-12 mt-20 flex jc-center">
              <Button
                type="submit"
                align="center"
                variant="contained"
                color="secondary"
                width={200}
              >
                {loading ? <Spinner /> : "Send Invitation"}
              </Button>
            </fieldset>
          </form>
        </FormProvider> */}
      </div>
    </Modal>
  );
};

type TItem = {
  _id: string;
  email: string;
};
type SuggestionProps = {
  suggestions?: TItem[];
  onSuggestionClick?: (item: TItem) => void;
};

const Suggestion = ({
  suggestions = [],
  onSuggestionClick = () => {},
}: SuggestionProps) => {
  if (!suggestions.length) return null;
  return (
    <div className={styles.dropdownContainer}>
      {suggestions.map((suggestion) => (
        <span
          className={styles.dropdownContainer__item}
          key={suggestion._id}
          onClick={() => onSuggestionClick(suggestion)} // Call onSuggestionClick with clicked suggestion email
        >
          {suggestion.email}
        </span>
      ))}
    </div>
  );
};

export default InviteModal;
