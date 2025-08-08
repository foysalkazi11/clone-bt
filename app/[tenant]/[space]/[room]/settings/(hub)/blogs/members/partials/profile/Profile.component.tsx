import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Modal from "@atomic/molecules/Modal/Modal.component";
import { faPen, faTimes, faUser } from "@fortawesome/pro-light-svg-icons";
import React, { useState } from "react";
import styles from "./Profile.module.scss";
import Summary from "./partials/Summary";
import EditUser from "./partials/Edit";
import Headline from "@atomic/molecules/Headline/Headline.component";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { UserFilterInput } from "@type/graphql";

interface UserProfileProps {
  show: boolean;
  member: FilterUser;
  onHide: () => void;
  userFilterInput?: UserFilterInput;
}

const UserProfile = (props: UserProfileProps) => {
  const { show, member, onHide, userFilterInput = {} } = props;
  const [showEdit, setShowEdit] = useState(false);

  const hideHandler = () => {
    setShowEdit(false);
    onHide();
  };

  const isMd = useMediaQuery("md");
  return (
    <Modal show={show} hideModal={hideHandler}>
      <div className={styles.modal}>
        {/* <IconButton
          icon={faTimes}
          size={24}
          iconSize={18}
          className={styles.modal__close}
          onClick={onHide}
        /> */}
        <div className={styles.modal__header}>
          <Headline
            title={showEdit ? "Edit User" : "Member Profile"}
            icon={faUser}
          />
          <div className="flex items-center gap-2">
            {showEdit ? null : (
              <IconButton
                icon={faPen}
                variant="outline"
                size={isMd ? 30 : 36}
                iconSize={isMd ? 18 : 20}
                onClick={() => setShowEdit(true)}
              />
            )}
            <IconButton
              icon={faTimes}
              variant="outline"
              size={isMd ? 30 : 36}
              iconSize={isMd ? 18 : 20}
              onClick={onHide}
            />
          </div>
        </div>
        {member && showEdit ? (
          <EditUser member={member} userFilterInput={userFilterInput} />
        ) : (
          <Summary {...member!} />
        )}
      </div>
    </Modal>
  );
};

export default UserProfile;
