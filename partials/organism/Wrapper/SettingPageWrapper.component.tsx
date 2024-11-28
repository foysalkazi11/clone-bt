import { Fragment } from "react";
import AdminHeader, {
  AdminHeaderProps,
} from "../Header/admin/AdminHeader.component";
import styles from "./Wrapper.module.scss";
import useGetMenuInfo from "hooks/interface/useGetMenuInfo";

type SettingPageWrapperProps = {
  headerProps?: AdminHeaderProps;
  children: React.ReactNode;
};

export const SettingPageWrapper = ({
  headerProps,
  children,
}: SettingPageWrapperProps) => {
  const menu = useGetMenuInfo();
  return (
    <Fragment>
      <AdminHeader
        middleIcon={menu?.icon}
        middleText={menu?.title}
        {...headerProps}
      />
      <div className={styles.settingsPageWrapper}>{children}</div>
    </Fragment>
  );
};

export default SettingPageWrapper;
