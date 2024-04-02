import { useMutation } from "@apollo/client";
import Button from "@atomic/atoms/Button/Button.component";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Headline from "@atomic/molecules/Headline/Headline.component";
import Modal from "@atomic/molecules/Modal/Modal.component";
import { faTimes, faUserGear } from "@fortawesome/pro-light-svg-icons";
import { INVITE_USER } from "@graphql/user.graphql";
import { zodResolver } from "@hookform/resolvers/zod";
import { RoleType, InviteType, InviteInput } from "@type/graphql";
import { TENANT_USER_TYPE, SPACE_USER_TYPE } from "data/users";
import { useForm, SubmitHandler, FormProvider } from "react-hook-form";
import { z } from "zod";

import styles from "./Invite.module.scss";
import notification from "@atomic/atoms/Notification.component";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { useUser } from "context/Auth.context";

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
  role: RoleType.User,
};

const InviteModal = ({ show, onHide, spaceSlug = "" }: { show: boolean; onHide: () => void; spaceSlug?: string }) => {
  const methods = useForm({
    defaultValues: inviteDefault,
    resolver: zodResolver(inviteSchema),
  });

  const [inviteUser, { loading }] = useMutation(INVITE_USER);
  const user = useUser();
  const onSubmit: SubmitHandler<TInvite> = async (data) => {
    let input: InviteInput = {} as InviteInput;
    if (spaceSlug) {
      input = {
        ...data,
        spaceId: spaceSlug,
        inviteType: InviteType.Space,
        userId: user.id,
      };
    } else {
      input = {
        ...data,
        inviteType: InviteType.Tenant,
      };
    }
    try {
      await inviteUser({
        variables: {
          input,
        },
      });
      notification("success", "Invite successfully to " + data?.email);
      onHide();
    } catch (error: any) {
      notification("error", error?.message || "Failed to invite");
      onHide();
    }
  };
  return (
    <Modal show={show} width="60rem" hideModal={onHide}>
      <div className={styles.modal}>
        <IconButton icon={faTimes} size={24} iconSize={18} className={styles.modal__close} onClick={onHide} />
        <Headline title="Invite User" icon={faUserGear} className="mb-30" />
        <FormProvider {...methods}>
          <form className="row" onSubmit={methods.handleSubmit(onSubmit)}>
            <fieldset className="col-12 flex ai-center mb-20">
              <label className="mr-20">Role: </label>
              <RadioButton options={spaceSlug ? SPACE_USER_TYPE : TENANT_USER_TYPE} name="role" />
            </fieldset>
            {/* <fieldset className="col-6">
              <Textfield name="firstName" label="First Name" />
            </fieldset>
            <fieldset className="col-6">
              <Textfield name="lastName" label="Last Name" />
            </fieldset> */}
            <fieldset className="col-12">
              <Textfield name="email" label="Email Address" />
            </fieldset>
            <fieldset className="col-12">
              <Textarea name="message" label="Message" />
            </fieldset>
            <fieldset className="col-12 mt-20 flex jc-center">
              <Button type="submit" align="center" variant="contained" color="secondary" width={200}>
                {loading ? <Spinner /> : "Send Invitation"}
              </Button>
            </fieldset>
          </form>
        </FormProvider>
      </div>
    </Modal>
  );
};

export default InviteModal;
