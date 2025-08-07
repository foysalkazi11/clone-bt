"use client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Upload from "@atomic/organism/Upload/Upload.component";
import { faCamera } from "@fortawesome/pro-light-svg-icons";
import { Fragment, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useParams } from "next/navigation";
import { useLazyQuery, useMutation, useQuery } from "@apollo/client";
import {
  GET_ADMIN_ROLE_SETTINGS,
  GET_SUPERVISOR_LIST,
  UPDATE_ADMIN_ROLE_SETTINGS,
} from "graphql/user.graphql";
import styles from "./Admin.module.scss";
import { uploadImage } from "utils/image/uploadImage";
import notification from "library/notification";
import InviteSupervisor from "./InviteSupervisor.component";
import imagePaths from "configs/images";
import SupervisorList from "./SupervisorList.compoent";
import { TabContent, TabMenu } from "@atomic/ui/menu/toggle/Tabmenu.component";

interface TAdmin {
  alias: string;
  profilePicture: File | string;
}

const Admin = () => {
  const { register, watch, setValue } = useForm<TAdmin>();
  const params = useParams();
  const [activeTab, setActiveTab] = useState<"Profile" | "Supervisors">(
    "Profile",
  );
  const isRoom = params.room !== "room";
  const { data: supervisorList, loading: supervisorListLoading } = useQuery(
    GET_SUPERVISOR_LIST,
    {
      variables: {
        input: {
          limit: 10,
          page: 1,
          spaceId: params.space as string,
          roomId: isRoom ? (params.room as string) : "",
        },
      },
    },
  );
  const { data: adminData } = useQuery(GET_ADMIN_ROLE_SETTINGS, {
    variables: {
      input: {
        spaceId: params.space as string,
        roomId: isRoom ? (params.room as string) : "",
      },
    },
  });
  const [updateAdminSettings] = useMutation(UPDATE_ADMIN_ROLE_SETTINGS);
  const [isLoading, setIsLoading] = useState(false);
  const [showInviteSupervisor, setShowInviteSupervisor] = useState(false);
  const profilePicture = watch("profilePicture");
  const alias = watch("alias");

  const image =
    profilePicture instanceof File
      ? URL.createObjectURL(profilePicture)
      : profilePicture
        ? profilePicture
        : adminData?.getAdminRoleSettings?.profilePicture ||
          "/assets/images/placeholder/default-user.jpg";

  useEffect(() => {
    if (adminData?.getAdminRoleSettings) {
      setValue("alias", adminData.getAdminRoleSettings.alias || "");
      setValue(
        "profilePicture",
        adminData.getAdminRoleSettings.profilePicture || "",
      );
    }
  }, [adminData, setValue]);

  const onImageUpload = (files: FileList) => {
    setValue("profilePicture", files[0]);
  };

  const handleSave = async () => {
    setIsLoading(true);
    let image = profilePicture;
    if (image instanceof File) {
      const response = await uploadImage({
        file: image,
        folderName: "admin",
        config: {
          maxWidthOrHeight: 150,
        },
      });
      image = response?.data?.data?.file_url;
      setValue("profilePicture", response?.data?.data?.file_url);
    }
    try {
      await updateAdminSettings({
        variables: {
          input: {
            filter: {
              spaceId: params.space as string,
              roomId: isRoom ? (params.room as string) : null,
            },
            updatedData: {
              alias: alias,
              profilePicture: image as string,
            },
          },
        },
      });
      notification("success", "Admin settings updated successfully");
    } catch (error) {
      notification("error", "Error updating admin settings");
      console.error("Error updating admin settings:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const tabs = [
    { menu: "Profile", disable: false },
    { menu: "Supervisors", disable: false },
  ];

  const AdminSettingsContent = () => (
    <div className={styles["admin-settings"]}>
      <div className={styles["admin-settings__header"]}>
        <h2>Admin Settings</h2>
        <div className="flex align-center gap-4">
          <button
            className={
              styles["admin-settings__save-btn"] +
              " " +
              styles["admin-settings__save-btn__outlined"]
            }
            onClick={() => setShowInviteSupervisor(true)}
          >
            Invite Supervisor
          </button>
          <button
            onClick={handleSave}
            disabled={isLoading}
            className={styles["admin-settings__save-btn"]}
          >
            {isLoading ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>

      <div className={styles["admin-settings__content"]}>
        <div className={styles["admin-settings__image-section"]}>
          <Upload
            className={styles["admin-settings__image"]}
            onUpload={onImageUpload}
          >
            {() => (
              <Fragment>
                <img src={image} alt="Admin Profile Image" />
                <span className={styles["admin-settings__upload"]}>
                  <Icon icon={faCamera} size={16} />
                </span>
              </Fragment>
            )}
          </Upload>
        </div>

        <div className={styles["admin-settings__form"]}>
          <div className={styles["admin-settings__field"]}>
            <label htmlFor="alias">Admin Name</label>
            <input
              id="alias"
              type="text"
              placeholder="Enter admin name"
              {...register("alias")}
            />
          </div>
        </div>
      </div>
    </div>
  );

  const SupervisorsContent = () => (
    <SupervisorList
      supervisorList={supervisorList?.getAllSupervisors?.users || []}
      total={supervisorList?.getAllSupervisors?.total || 0}
      supervisorListLoading={supervisorListLoading}
    />
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
        <TabMenu
          fluid
          className="mb-0"
          variant="contained"
          size="large"
          menus={tabs}
          value={activeTab}
          setTabValue={setActiveTab}
        >
          <TabContent id="Profile" value={activeTab}>
            <AdminSettingsContent />
          </TabContent>
          <TabContent id="Supervisors" value={activeTab}>
            <SupervisorsContent />
          </TabContent>
        </TabMenu>
      </div>

      <InviteSupervisor
        show={showInviteSupervisor}
        onClose={() => setShowInviteSupervisor(false)}
      />
    </div>
  );
};

export default Admin;
