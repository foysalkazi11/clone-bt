import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Modal from "@atomic/molecules/Modal/Modal.component";
import { faPen, faTimes, faUser } from "@fortawesome/pro-light-svg-icons";
import React, { useState } from "react";

import styles from "./Profile.module.scss";
import { User } from "../table/User.table";
import Summary from "./partials/Summary";
import EditUser from "./partials/Edit";
import Headline from "@atomic/molecules/Headline/Headline.component";

interface UserProfileProps {
  show: boolean;
  member: User["member"];
  onHide: () => void;
}

const UserProfile = (props: UserProfileProps) => {
  const { show, member, onHide } = props;
  const [showEdit, setShowEdit] = useState(false);

  const hideHandler = () => {
    setShowEdit(false);
    onHide();
  };

  return (
    <Modal show={show} width="70rem" hideModal={hideHandler}>
      <div className={styles.modal}>
        <IconButton icon={faTimes} size={24} iconSize={18} className={styles.modal__close} onClick={onHide} />
        <div className={styles.modal__header}>
          <Headline title={showEdit ? "Edit User" : "Member Profile"} icon={faUser} />
          {showEdit ? null : (
            <IconButton icon={faPen} variant="outline" size={36} iconSize={20} onClick={() => setShowEdit(true)} />
          )}
        </div>
        {showEdit ? <EditUser {...member!} /> : <Summary />}
      </div>
    </Modal>
  );
};

export default UserProfile;
