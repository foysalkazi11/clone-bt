import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";
import { RoleAccessEnum, RoleType, UpdateRoleAccessInput } from "@type/graphql";
import { useUserRoleAccess } from "context/UserRoleAccess.context";
import useGetUserRole, {
  useToGetUserDefaultRole,
} from "hooks/api/user/useGetUserRole";
import React, { useState, useEffect } from "react";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";
import Icon from "partials/atoms/Icon/Icon.component";
import {
  faChevronDown,
  faChevronRight,
} from "@fortawesome/pro-solid-svg-icons";
import _cloneDeep from "lodash/cloneDeep"; // or use structuredClone if available
import Button from "@atomic/ui/button/default/Button.component";
import { useMutation } from "@apollo/client";
import { UPDATE_ROLE_ACCESS_INFO_GLOBAL } from "@graphql/user.graphql";
import { useSpace } from "context/Space.context";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import notification from "library/notification";

// Types for access control objects
interface AccessControlBase {
  __typename?: string;
  root?: RoleAccessEnum;
  [key: string]: any;
}

type AccessValue = RoleAccessEnum | AccessControlBase;

type AccessState = {
  [key: string]: AccessValue;
};

const accessOptions = [
  { id: "CREATE", value: RoleAccessEnum.Create },
  { id: "EDIT", value: RoleAccessEnum.Edit },
  { id: "READ", value: RoleAccessEnum.Read },
  { id: "NA", value: RoleAccessEnum.Na },
];

const isObject = (val: unknown): val is AccessControlBase =>
  typeof val === "object" &&
  val !== null &&
  !Array.isArray(val) &&
  Object.keys(val).some((k) => k !== "__typename");

interface DynamicAccessControlProps {
  data: AccessState;
  path?: (string | number)[];
  onChange: (path: (string | number)[], value: RoleAccessEnum) => void;
}

const DynamicAccessControl: React.FC<DynamicAccessControlProps> = ({
  data,
  path = [],
  onChange,
}) => {
  const [collapsed, setCollapsed] = React.useState<Record<string, boolean>>({});

  // Helper to handle Dropdown change, supporting both value and event
  const handleDropdownChange = (keyPath: (string | number)[], val: any) => {
    // If Dropdown passes event, extract value; otherwise, use directly
    const value = val && val.target ? val.target.value : val;
    onChange(keyPath, value as RoleAccessEnum);
  };

  return (
    <div>
      {Object.entries(data).map(([key, value]) => {
        if (key === "__typename") return null;
        if (key === "root") return null;
        if (isObject(value)) {
          const isOpen = collapsed[key] ?? false;
          return (
            <div key={key}>
              <div className="flex items-center justify-between w-full mx-auto py-2">
                <div className="flex items-center gap-2">
                  <span
                    className="cursor-pointer w-6 flex justify-center"
                    onClick={() =>
                      setCollapsed((prev) => ({ ...prev, [key]: !isOpen }))
                    }
                  >
                    <Icon
                      icon={isOpen ? faChevronDown : faChevronRight}
                      size={14}
                    />
                  </span>
                  <span className="min-w-[120px] font-bold">
                    {capitalizeFirstLetter(key)}
                  </span>
                </div>
                <Dropdown
                  options={accessOptions}
                  value={value.root as RoleAccessEnum}
                  onChange={(val: any) =>
                    handleDropdownChange([...path, key, "root"], val)
                  }
                />
              </div>
              {isOpen && (
                <div className="pl-4 ">
                  <DynamicAccessControl
                    data={value as AccessState}
                    path={[...path, key]}
                    onChange={onChange}
                  />
                </div>
              )}
            </div>
          );
        } else {
          return (
            <div
              key={key}
              className="flex items-center justify-between w-full mx-auto py-2"
            >
              <span className="w-[120px]">{capitalizeFirstLetter(key)}</span>
              <Dropdown
                options={accessOptions}
                value={value as RoleAccessEnum}
                onChange={(val: any) =>
                  handleDropdownChange([...path, key], val)
                }
              />
            </div>
          );
        }
      })}
    </div>
  );
};

// Utility to recursively remove __typename from an object
function stripTypename(obj: any): any {
  if (Array.isArray(obj)) {
    return obj.map(stripTypename);
  } else if (obj && typeof obj === "object") {
    const newObj: any = {};
    for (const key in obj) {
      if (
        key !== "__typename" &&
        Object.prototype.hasOwnProperty.call(obj, key)
      ) {
        newObj[key] = stripTypename(obj[key]);
      }
    }
    return newObj;
  }
  return obj;
}

const RoleAccessSettings = () => {
  const {
    userDefaultRoleAccess,
    defaultLibraryAccess,
    defaultSettingAccess,
    defaultSpaceAccess,
    selectedUserRole,
    setSelectedUserRole,
    input,
  } = useToGetUserDefaultRole();
  const userRoles = useGetUserRole();
  const currentUserRoles = userRoles?.data?.getRoleList;
  const [libraryAccessState, setLibraryAccessState] = useState<AccessState>({});
  const [spaceAccessState, setSpaceAccessState] = useState<AccessState>({});
  const [settingsAccessState, setSettingsAccessState] = useState<AccessState>(
    {},
  );

  const [updateRoleAccess, { loading }] = useMutation(
    UPDATE_ROLE_ACCESS_INFO_GLOBAL,
  );
  const { isHome } = useSpace();

  const handleUpdateRoleAccess = async () => {
    const roleAccessUpdateInput: UpdateRoleAccessInput = {
      roleInfo: input,
      accessControl: {
        entityAccess: {
          library: stripTypename(
            isHome ? defaultLibraryAccess : libraryAccessState,
          ),
          settings: stripTypename(
            isHome ? defaultSettingAccess : settingsAccessState,
          ),
          spaces: stripTypename(isHome ? defaultSpaceAccess : spaceAccessState),
        },
        tenantAccess: {
          hubAccess: {
            library: stripTypename(
              isHome ? libraryAccessState : defaultLibraryAccess,
            ),
            settings: stripTypename(
              isHome ? settingsAccessState : defaultSettingAccess,
            ),
            spaces: stripTypename(
              isHome ? spaceAccessState : defaultSpaceAccess,
            ),
          },
          tenantSites: stripTypename(
            userDefaultRoleAccess?.tenantAccess?.tenantSites,
          ),
        },
      },
    };
    try {
      await updateRoleAccess({ variables: { input: roleAccessUpdateInput } });
      notification("success", "Updated successfully");
    } catch (error) {
      // handle error
      notification("error", "Failed to Update");
    }
  };

  // useEffect(() => {
  //   console.log({ settingsAccessState, libraryAccessState, spaceAccessState });
  // }, [libraryAccessState, settingsAccessState, spaceAccessState]);

  React.useEffect(() => {
    if (currentUserRoles && currentUserRoles?.length) {
      setSelectedUserRole(currentUserRoles[currentUserRoles?.length - 1]);
    }
  }, [currentUserRoles, setSelectedUserRole]);

  useEffect(() => {
    if (defaultLibraryAccess) {
      setLibraryAccessState(
        _cloneDeep(defaultLibraryAccess) as unknown as AccessState,
      );
    }
    if (defaultSpaceAccess) {
      setSpaceAccessState(
        _cloneDeep(defaultSpaceAccess) as unknown as AccessState,
      );
    }
    if (defaultSettingAccess) {
      setSettingsAccessState(
        _cloneDeep(defaultSettingAccess) as unknown as AccessState,
      );
    }
  }, [defaultLibraryAccess, defaultSpaceAccess, defaultSettingAccess]);

  // Helper to update nested state
  const updateLibraryAccess = (
    path: (string | number)[],
    value: RoleAccessEnum,
  ) => {
    setLibraryAccessState((prev) => {
      const newState = { ...prev };
      let curr: any = newState;
      for (let i = 0; i < path.length - 1; i++) {
        curr = curr[path[i]];
      }
      curr[path[path.length - 1]] = value;
      return { ...newState };
    });
  };
  // Helper to update nested state
  const updateSpaceAccess = (
    path: (string | number)[],
    value: RoleAccessEnum,
  ) => {
    setSpaceAccessState((prev) => {
      const newState = { ...prev };
      let curr: any = newState;
      for (let i = 0; i < path.length - 1; i++) {
        curr = curr[path[i]];
      }
      curr[path[path.length - 1]] = value;
      return { ...newState };
    });
  };
  // Helper to update nested state
  const updateSettingsAccess = (
    path: (string | number)[],
    value: RoleAccessEnum,
  ) => {
    setSettingsAccessState((prev) => {
      const newState = { ...prev };
      let curr: any = newState;
      for (let i = 0; i < path.length - 1; i++) {
        curr = curr[path[i]];
      }
      curr[path[path.length - 1]] = value;
      return { ...newState };
    });
  };

  return (
    <div className="max-w-full mx-auto  space-y-6">
      <div className="flex items-center justify-center gap-6 max-w-md mx-auto flex-wrap">
        <div className="flex items-center justify-between flex-grow p-4 rounded-lg shadow-sm border ">
          <label htmlFor="Role">Roles</label>
          <Dropdown
            options={
              currentUserRoles?.map((role: string) => ({
                id: capitalizeFirstLetter(role.toLowerCase()),
                value: role,
              })) || []
            }
            placeholder="Roles"
            value={selectedUserRole}
            onChange={(e) => setSelectedUserRole(e?.target?.value as RoleType)}
            //   showPlaceholderLabel={true}
            //   label="Roles"
          />
        </div>

        <Button
          type="button"
          butSize="md"
          color="primary"
          onClick={handleUpdateRoleAccess}
          disabled={loading}
        >
          {loading ? <Spinner /> : "Update"}
        </Button>
      </div>

      <div className="w-full mx-auto bg-white rounded-lg shadow-sm border-b "></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-4 pt-4">
        <div className="w-full mx-auto bg-white rounded-lg shadow-sm border p-6">
          {Object.prototype.hasOwnProperty.call(settingsAccessState, "root") ? (
            <div className="flex items-center justify-between py-2">
              <span className="text-gray-600 font-semibold">
                Settings Access
              </span>
              <Dropdown
                options={accessOptions}
                value={settingsAccessState.root as RoleAccessEnum}
                onChange={(e) =>
                  updateSettingsAccess(
                    ["root"],
                    e.target.value as RoleAccessEnum,
                  )
                }
              />
            </div>
          ) : (
            <span className="text-gray-600 font-semibold">Settings Access</span>
          )}

          <DynamicAccessControl
            data={settingsAccessState}
            onChange={updateSettingsAccess}
          />
        </div>
        <div className="w-full mx-auto bg-white rounded-lg shadow-sm border p-6">
          {Object.prototype.hasOwnProperty.call(libraryAccessState, "root") ? (
            <div className="flex items-center justify-between py-2">
              <span className="text-gray-600 font-semibold">
                Library Access
              </span>
              <Dropdown
                options={accessOptions}
                value={libraryAccessState.root as RoleAccessEnum}
                onChange={(e) =>
                  updateLibraryAccess(
                    ["root"],
                    e.target.value as RoleAccessEnum,
                  )
                }
              />
            </div>
          ) : (
            <span className="text-gray-600 font-semibold">Library Access</span>
          )}

          <DynamicAccessControl
            data={libraryAccessState}
            onChange={updateLibraryAccess}
          />
        </div>
        <div className="w-full mx-auto bg-white rounded-lg shadow-sm border p-6">
          {Object.prototype.hasOwnProperty.call(spaceAccessState, "root") ? (
            <div className="flex items-center justify-between py-2">
              <span className="text-gray-600 font-semibold">
                Space and Room Access
              </span>
              <Dropdown
                options={accessOptions}
                value={spaceAccessState.root as RoleAccessEnum}
                onChange={(e) =>
                  updateSpaceAccess(["root"], e.target.value as RoleAccessEnum)
                }
              />
            </div>
          ) : (
            <span className="text-gray-600 font-semibold">
              Space and Room Access
            </span>
          )}

          <DynamicAccessControl
            data={spaceAccessState}
            onChange={updateSpaceAccess}
          />
        </div>
      </div>
    </div>
  );
};

export default RoleAccessSettings;
