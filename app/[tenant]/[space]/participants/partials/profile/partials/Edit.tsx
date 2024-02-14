import { zodResolver } from "@hookform/resolvers/zod";
import { RoleType } from "@type/graphql";
import React, { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { User } from "../../table/User.table";
import Button from "@atomic/atoms/Button/Button.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";

const userSchema = z.object({
  firstName: z.string().optional().nullable(),
  lastName: z.string().optional().nullable(),
  displayName: z.string().optional(),
  email: z.string().email(),
  role: z.nativeEnum(RoleType),
  phone: z.string().optional(),
  country: z.string().optional(),
});
type TUser = z.infer<typeof userSchema>;
const userDefault: TUser = {
  firstName: "",
  lastName: "",
  email: "",
  role: RoleType.User,
  displayName: "",
  phone: "",
};

const Edituser = (member: User["member"]) => {
  const methods = useForm({
    resolver: zodResolver(userSchema),
    defaultValues: userDefault,
  });

  useEffect(() => {
    if (!member) return;
    methods.reset({
      firstName: member.firstName,
      lastName: member.lastName,
      email: member.email,
    });
  }, [member, methods]);

  const onHide = () => {};
  const onSubmit = () => {};

  return (
    <FormProvider {...methods}>
      <form className="row" onSubmit={methods.handleSubmit(onSubmit)}>
        <fieldset className="col-6">
          <Textfield name="role" label="Role" />
        </fieldset>
        <fieldset className="col-6">
          <Textfield name="displayName" label="Display Name" />
        </fieldset>
        <fieldset className="col-6">
          <Textfield name="firstName" label="First Name" />
        </fieldset>
        <fieldset className="col-6">
          <Textfield name="lastName" label="Last Name" />
        </fieldset>
        <fieldset className="col-12">
          <Textfield name="email" label="Email Address" />
        </fieldset>
        <fieldset className="col-6">
          <Textfield name="phone" label="Phone" />
        </fieldset>
        <fieldset className="col-6">
          <Textfield name="country" label="Country" />
        </fieldset>
        <fieldset className="col-12 flex jc-center">
          <Button type="submit" align="center" variant="contained" color="secondary" width={200}>
            Update Profile
          </Button>
        </fieldset>
      </form>
    </FormProvider>
  );
};

export default Edituser;
