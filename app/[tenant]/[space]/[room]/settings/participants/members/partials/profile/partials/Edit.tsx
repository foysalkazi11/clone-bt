import { zodResolver } from "@hookform/resolvers/zod";
import { RoleType, UserFilterInput } from "@type/graphql";
import React, { useEffect } from "react";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import Button from "@atomic/ui/button/default/Button.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import { useMutation } from "@apollo/client";
import { UPDATE_USER } from "@graphql/user.graphql";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { useParams } from "next/navigation";
import { useRoom } from "context/Room.context";
import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";
import { SPACE_USER_TYPE, TENANT_USER_TYPE } from "data/users";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import notification from "library/notification";
import { FILTER_USER } from "@graphql/tenant.graphql";
import useUpdateUserProfile from "hooks/api/useUpdateUserProfile";
import useGetUserRole from "hooks/api/user/useGetUserRole";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";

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

type EditUserProps = { member: FilterUser; userFilterInput?: UserFilterInput };

const Edituser = ({ member, userFilterInput = {} }: EditUserProps) => {
  const params = useParams();
  const { tenant = "", spaceType = "", space = "" } = params;
  const { slug: roomId = "", isRoom } = useRoom();
  const methods = useForm({
    resolver: zodResolver(userSchema),
    defaultValues: userDefault,
  });

  // const [updateUser, updateState] = useMutation(UPDATE_USER);
  const { handleUpdateUserProfile, ...updateState } = useUpdateUserProfile();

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

  const onSubmit: SubmitHandler<TUser> = async (data) => {
    let inviteType = "TENANT";
    if (tenant && space && roomId) {
      inviteType = "ROOM";
    } else if (tenant && space) {
      if (space === "home") {
        inviteType = "TENANT";
      } else {
        inviteType = "SPACE";
      }
    } else {
      inviteType = "TENANT";
    }
    try {
      await handleUpdateUserProfile(
        {
          editId: member?._id,
          spaceId: space as string,
          //@ts-ignore
          editUserLevel: inviteType,
          editableObject: {
            firstName: data.firstName,
            lastName: data.lastName,
            displayName: data.displayName,
            roleData: data.role,
            phoneNumber: data.phoneNumber,
            location: data.location,
          },
        },

        (cache) => {
          const participantData = cache.readQuery({
            query: FILTER_USER,
            variables: { input: userFilterInput },
          });
          if (!participantData) return;
          cache.writeQuery({
            query: FILTER_USER,
            variables: { input: userFilterInput },
            data: {
              filterUser: {
                ...participantData.filterUser,
                users: participantData.filterUser.users.map((user) =>
                  user._id === member?._id ? { ...user, ...data } : user,
                ),
              },
            },
          });
        },
      );
      notification("success", "Profile updated successfully");
    } catch (error) {
      notification("error", "Error updating");
    }
  };

  let dropdownOptions: Option[] = TENANT_USER_TYPE;
  const { data: userRoleData } = useGetUserRole();
  const roles =
    userRoleData?.getRoleList
      ?.filter((role) => role !== RoleType.All)
      .map((role) => ({
        id:
          role === RoleType.GuestUser
            ? "Guest User"
            : capitalizeFirstLetter(role.toLowerCase()),
        value: role,
      })) || [];

  if (tenant && space && roomId) {
    dropdownOptions = roles;
  } else if (tenant && space) {
    if (space === "home") {
      dropdownOptions = roles;
    } else {
      dropdownOptions = roles;
    }
  } else {
    dropdownOptions = roles;
  }

  const isMd = useMediaQuery("md");
  return (
    <FormProvider {...methods}>
      <form
        style={{ minWidth: "280px" }}
        className="row"
        onSubmit={methods.handleSubmit(onSubmit)}
      >
        <fieldset className={isMd ? "col-12" : "col-6"}>
          <Dropdown options={dropdownOptions} name="role" label="Role" />
          {/* <Textfield name="role" label="Role" /> */}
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
          <Textfield name="email" label="Email Address" disabled />
        </fieldset>
        <fieldset className={isMd ? "col-12" : "col-6"}>
          <Textfield name="phoneNumber" label="Phone" disabled />
        </fieldset>
        <div
          className={isMd ? "col-12" : "col-6"}
          style={{ position: "relative" }}
        >
          <fieldset>
            <Textfield name="location" label="Country" disabled />
          </fieldset>
        </div>

        <fieldset className="col-12 flex justify-center">
          <Button
            type="submit"
            align="center"
            variant="contained"
            color="secondary"
            width={200}
          >
            {updateState.loading ? <Spinner /> : "Update Profile"}
          </Button>
        </fieldset>
      </form>
    </FormProvider>
  );
};

export default Edituser;
