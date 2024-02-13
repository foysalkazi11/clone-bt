"use client";

import Table from "@atomic/molecules/Table/Table.component";
import React, { useEffect, useState } from "react";
import { columns } from "./table/User.table";
import { AdminWrapper } from "@atomic/organism/Wrapper/Wrapper.component";
import { useMutation, useQuery } from "@apollo/client";
import { GET_SPACE_MEMBERS } from "@graphql/participant.graphql";
import Headline from "@atomic/molecules/Headline/Headline.component";
import { faTimes, faUserGear } from "@fortawesome/pro-light-svg-icons";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import styles from "./page.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faPlus } from "@fortawesome/pro-regular-svg-icons";
import Switchmenu from "@atomic/molecules/Switchmenu/Switchmenu.component";
import Modal from "@atomic/molecules/Modal/Modal.component";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import { USER_TYPE } from "data/users";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Button from "@atomic/atoms/Button/Button.component";
import { PaginationState } from "@tanstack/react-table";
import { z } from "zod";
import { InviteType, RoleType, SpaceType } from "@type/graphql";
import { zodResolver } from "@hookform/resolvers/zod";
import { INVITE_USER } from "@graphql/user.graphql";

const AdminParticipant = ({ params }: { params: { space: string } }) => {
  const [inviteModal, setInviteModal] = useState(false);
  const [{ pageIndex, pageSize }, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 2,
  });
  console.log({ pageIndex, pageSize });
  const { data, fetchMore } = useQuery(GET_SPACE_MEMBERS, {
    variables: {
      page: pageIndex + 1,
      spaceId: params.space,
    },
  });

  useEffect(() => {
    fetchMore({
      variables: {
        page: pageIndex + 1,
      },
    });
  }, [fetchMore, pageIndex]);

  return (
    <AdminWrapper padding="2rem 24rem 2rem 6rem">
      <InviteModal show={inviteModal} onHide={() => setInviteModal(false)} />
      <div className={styles.close}>
        <IconButton icon={faTimes} size={30} iconSize={20} variant="secondary" />
      </div>
      <div className={styles.settings}>
        <div className={styles.settings__header}>
          <Headline title="Users" icon={faUserGear} />
          <button className={styles.settings__button} onClick={() => setInviteModal(true)}>
            <Icon icon={faPlus} className="mr-10" />
            Add Member
          </button>
        </div>
        <div className="flex jc-center mb-30">
          <Switchmenu />
        </div>
        <Table
          data={data?.getAllMembersOfASpace.users ?? []}
          columns={columns}
          pageIndex={pageIndex}
          pageSize={pageSize}
          setPagination={setPagination}
        />
      </div>
    </AdminWrapper>
  );
};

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
const InviteModal = ({ show, onHide }: { show: boolean; onHide: () => void }) => {
  const methods = useForm({
    defaultValues: inviteDefault,
    resolver: zodResolver(inviteSchema),
  });

  const [inviteUser] = useMutation(INVITE_USER);

  console.log(methods.formState.errors);
  const onSubmit: SubmitHandler<TInvite> = (data) => {
    console.log(data);
    inviteUser({
      variables: {
        input: [{ ...data, inviteType: InviteType.Tenant }],
      },
    });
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
              <RadioButton options={USER_TYPE} name="role" />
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
                Send Invitation
              </Button>
            </fieldset>
          </form>
        </FormProvider>
      </div>
    </Modal>
  );
};

export default AdminParticipant;
