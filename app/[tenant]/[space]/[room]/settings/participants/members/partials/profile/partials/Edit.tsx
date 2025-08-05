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
  isSupervisor: z.boolean().optional().nullable(),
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
  isSupervisor: false,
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
      isSupervisor: member.isSupervisor,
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
          roomId: isRoom ? roomId : "",
          //@ts-ignore
          editUserLevel: inviteType,
          editableObject: {
            firstName: data.firstName,
            lastName: data.lastName,
            displayName: data.displayName,
            roleData: data.role,
            phoneNumber: data.phoneNumber,
            location: data.location,
            isSupervisor: data.isSupervisor,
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

  return (
    <div>
      <div className="bg-white rounded-lg w-full max-w-2xl max-h-[80vh] flex flex-col">
        <FormProvider {...methods}>
          <form
            className="flex-1 overflow-y-auto"
            onSubmit={methods.handleSubmit(onSubmit)}
          >
            <div className="">
              <div className="rounded-lg p-4">
                <h4 className="text-sm font-medium text-gray-900 mb-4">
                  Basic Information
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Dropdown
                      options={dropdownOptions}
                      name="role"
                      label="Role"
                    />
                  </div>
                  <div>
                    <Textfield name="displayName" label="Display Name" />
                  </div>
                  <div>
                    <Textfield name="firstName" label="First Name" />
                  </div>
                  <div>
                    <Textfield name="lastName" label="Last Name" />
                  </div>
                </div>
              </div>
              <div className="rounded-lg p-4">
                <h4 className="text-sm font-medium text-gray-900 mb-4">
                  Permissions
                </h4>
                <div className="flex items-center justify-between p-3 bg-white rounded border">
                  <div>
                    <label className="text-sm font-medium text-gray-900">
                      Supervisor Access
                    </label>
                    <p className="text-xs text-gray-500 mt-1">
                      Grant supervisor privileges
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      {...methods.register("isSupervisor")}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-light-3 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-dark-6"></div>
                  </label>
                </div>
              </div>

              <div className="rounded-lg p-4">
                <h4 className="text-sm font-medium text-gray-900 mb-4">
                  Contact Information
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <Textfield name="email" label="Email Address" disabled />
                  </div>
                  <div>
                    <Textfield
                      name="phoneNumber"
                      label="Phone Number"
                      disabled
                    />
                  </div>
                  <div>
                    <Textfield name="location" label="Country" disabled />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-shrink-0 p-6 border-t border-gray-200">
              <div className="flex justify-end gap-3">
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  className="px-6 py-2"
                  disabled={updateState.loading}
                >
                  {updateState.loading ? (
                    <div className="flex items-center gap-2">
                      <Spinner />
                      <span>Updating...</span>
                    </div>
                  ) : (
                    "Update Profile"
                  )}
                </Button>
              </div>
            </div>
          </form>
        </FormProvider>
      </div>
    </div>
  );
};

export default Edituser;
