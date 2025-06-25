import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";
import { RoleAccessEnum } from "@type/graphql";
import { useUserRoleAccess } from "context/UserRoleAccess.context";
import useGetUserRole from "hooks/api/user/useGetUserRole";
import React, { useState, useEffect } from "react";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";
import Icon from "partials/atoms/Icon/Icon.component";
import {
  faChevronDown,
  faChevronRight,
} from "@fortawesome/pro-solid-svg-icons";
import _cloneDeep from "lodash/cloneDeep"; // or use structuredClone if available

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

const RoleAccessSettings = () => {
  const { defaultRoleAccess } = useUserRoleAccess();
  const userRoles = useGetUserRole();
  const currentUserRoles = userRoles?.data?.getRoleList;
  const [libraryAccessState, setLibraryAccessState] = useState({});
  const [spaceAccessState, setSpaceAccessState] = useState({});
  const [settingsAccessState, setSettingsAccessState] = useState({});

  useEffect(() => {
    if (defaultRoleAccess?.defaultLibraryAccess) {
      setLibraryAccessState(_cloneDeep(defaultRoleAccess.defaultLibraryAccess));
    }
    if (defaultRoleAccess?.defaultSpaceAccess) {
      setSpaceAccessState(_cloneDeep(defaultRoleAccess.defaultSpaceAccess));
    }
    if (defaultRoleAccess?.defaultSettingAccess) {
      setSettingsAccessState(
        _cloneDeep(defaultRoleAccess.defaultSettingAccess),
      );
    }
  }, [
    defaultRoleAccess?.defaultLibraryAccess,
    defaultRoleAccess.defaultSpaceAccess,
    defaultRoleAccess.defaultSettingAccess,
  ]);

  console.log({
    defaultRoleAccess: defaultRoleAccess?.defaultLibraryAccess,
    libraryAccessState,
  });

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
      <div className="flex items-center justify-between max-w-sm mx-auto py-4">
        <label htmlFor="Role">Roles</label>
        <Dropdown
          options={
            currentUserRoles?.map((role: string) => ({
              id: capitalizeFirstLetter(role.toLowerCase()),
              value: role,
            })) || []
          }
          placeholder="Roles"
          //   showPlaceholderLabel={true}
          //   label="Roles"
        />
      </div>
      <div className="grid grid-cols-3 gap-4 flex-wrap">
        <div className="w-full mx-auto bg-white rounded-lg shadow-sm border p-6">
          <span className="text-gray-600 font-semibold">Library Access</span>
          <DynamicAccessControl
            data={libraryAccessState}
            onChange={updateLibraryAccess}
          />
        </div>
        <div className="w-full mx-auto bg-white rounded-lg shadow-sm border p-6">
          <span className="text-gray-600 font-semibold">
            Space and Room Access
          </span>
          <DynamicAccessControl
            data={spaceAccessState}
            onChange={updateSpaceAccess}
          />
        </div>
        <div className="w-full mx-auto bg-white rounded-lg shadow-sm border p-6">
          <span className="text-gray-600 font-semibold">Settings Access</span>
          <DynamicAccessControl
            data={settingsAccessState}
            onChange={updateSettingsAccess}
          />
        </div>
      </div>
    </div>
  );
};

export default RoleAccessSettings;
