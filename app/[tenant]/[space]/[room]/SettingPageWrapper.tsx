import AdminHeader, {
  AdminHeaderProps,
} from "@atomic/organism/Header/admin/AdminHeader.component";
import React, { Fragment } from "react";
import styles from "./layout.module.scss";

type SettingPageWrapperProps = {
  headerProps?: AdminHeaderProps;
  children: React.ReactNode;
};

const SettingPageWrapper = ({
  headerProps,
  children,
}: SettingPageWrapperProps) => {
  return (
    <Fragment>
      <AdminHeader
        {...headerProps}
        // onClose={() => router.push(participants)}
        // middleText="Profile Settings"
        // middleIcon={faBuilding}
      />
      <div className={styles.settingsPageWrapper}>{children}</div>
    </Fragment>
  );
};

export default SettingPageWrapper;
