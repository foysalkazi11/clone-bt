import { zodResolver } from "@hookform/resolvers/zod";
import { RoleType } from "@type/graphql";
import React, { useEffect, useRef, useState } from "react";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import Button from "@atomic/atoms/Button/Button.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import { useMutation } from "@apollo/client";
import { UPDATE_USER } from "@graphql/user.graphql";
import { useMediaQuery } from "hooks/interface/useMediaQuery";

const userSchema = z.object({
  firstName: z.string().optional().nullable(),
  lastName: z.string().optional().nullable(),
  displayName: z.string().optional(),
  email: z.string().email(),
  role: z.nativeEnum(RoleType),
  phoneNumber: z.string().optional().nullable(),
  location: z.string().optional().nullable(),
});
type TUser = z.infer<typeof userSchema>;
const userDefault: TUser = {
  firstName: "",
  lastName: "",
  email: "",
  role: RoleType.User,
  displayName: "",
  phoneNumber: "",
  location: "",
};

const Edituser = (member: FilterUser) => {
  const methods = useForm({
    resolver: zodResolver(userSchema),
    defaultValues: userDefault,
  });

  const [updateUser] = useMutation(UPDATE_USER);

  useEffect(() => {
    if (!member) return;
    methods.reset({
      firstName: member.firstName,
      lastName: member.lastName,
      displayName: member.displayName!,
      role: member.role!,
      phoneNumber: member.phoneNumber,
      location: member.location,
      email: member.email as string,
    });
  }, [member, methods]);

  const onSubmit: SubmitHandler<TUser> = (data) => {
    updateUser({
      variables: {
        input: {
          editId: member?._id,
          editableObject: {
            firstName: data.firstName,
            lastName: data.lastName,
            displayName: data.displayName,
            //@ts-ignore
            role: data.role,
            phoneNumber: data.phoneNumber,
            location: data.location,
          },
        },
      },
    });
  };

  const isMd = useMediaQuery("md");
  return (
    <FormProvider {...methods}>
      <form
        style={{ minWidth: "280px" }}
        className="row"
        onSubmit={methods.handleSubmit(onSubmit)}
      >
        <fieldset className={isMd ? "col-12" : "col-6"}>
          <Textfield name="role" label="Role" />
        </fieldset>
        <fieldset className={isMd ? "col-12" : "col-6"}>
          <Textfield name="displayName" label="Display Name" />
        </fieldset>
        <fieldset className={isMd ? "col-12" : "col-6"}>
          <Textfield name="firstName" label="First Name" />
        </fieldset>
        <fieldset className={isMd ? "col-12" : "col-6"}>
          <Textfield name="lastName" label="Last Name" />
        </fieldset>
        <fieldset className="col-12">
          <Textfield name="email" label="Email Address" />
        </fieldset>
        <fieldset className={isMd ? "col-12" : "col-6"}>
          <Textfield name="phoneNumber" label="Phone" />
        </fieldset>
        <div
          className={isMd ? "col-12" : "col-6"}
          style={{ position: "relative" }}
        >
          <fieldset>
            <Textfield name="location" label="Country" />
          </fieldset>
        </div>

        <fieldset className="col-12 flex jc-center">
          <Button
            type="submit"
            align="center"
            variant="contained"
            color="secondary"
            width={200}
          >
            Update Profile
          </Button>
        </fieldset>
      </form>
    </FormProvider>
  );
};

export default Edituser;
