import { useLazyQuery } from "@apollo/client";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Chips from "@atomic/molecules/Chips/Chips.component";
import Modal from "@atomic/molecules/Modal/Modal.component";
import { faPlus, faUser } from "@fortawesome/pro-light-svg-icons";
import { GET_MENTION_SUGGESTION } from "@graphql/mentions.graphql";
import React, { useState } from "react";

import styles from "./FaciliatorForm.module.scss";
import Button from "@atomic/atoms/Button/Button.component";
import { FormProvider, useForm } from "react-hook-form";

type IMember = { id: string; email: string };

const FaciliatorForm = ({ open, setOpen, onFaciliatorAdd }) => {
  const methods = useForm({});

  const [participants, setParticipants] = useState("");
  const [users, setUsers] = useState<any[]>([]);
  const [members, setMembers] = useState<IMember[]>([]);
  const [message, setMessage] = useState("");

  const [getUsers, { data }] = useLazyQuery(GET_MENTION_SUGGESTION, {
    variables: {
      input: {
        limit: 5,
        roomId: "",
        spaceId: "",
      },
    },
  });

  const onSearchUser = (e) => {
    const query = e.target.value;
    setParticipants(query);

    if (query.trim() === "") return;
    getUsers({
      variables: {
        input: {
          searchTerm: participants,
        },
      },
    }).then((res) => {
      setUsers(res.data?.getUserMentionList);
    });
  };

  const onUserSelect = (user) => {
    const index = members.findIndex((faciliator) => faciliator.email === user.email);
    setUsers([]);
    setParticipants("");

    if (index !== -1) return;
    else setMembers((prev) => [...prev, { id: user?._id, email: user?.email }]);
  };

  const onSubmit = () => {
    setOpen(false);
    onFaciliatorAdd(members, message);
  };

  return (
    <Modal
      height="50rem"
      width="65rem"
      show={open}
      title="Faciliators"
      hideModal={() => {
        setOpen(false);
      }}
    >
      <FormProvider {...methods}>
        <div className={styles.modal}>
          <div className={styles.users}>
            <div className={styles.users__field}>
              <Textfield label="Participants" placeholder="Enter name or email" name="participants" />
              <button>
                <Icon icon={faPlus} />
              </button>
            </div>
            {users?.length > 0 && (
              <ul className={styles.users__suggestions}>
                {users.slice(0, 3).map((user) => (
                  <li key={user?._id} onClick={() => onUserSelect(user)}>
                    <Icon icon={faUser} />
                    <div>
                      <h6>{user?.displayName || "Unknown"}</h6>
                      <span>{user?.email}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className={styles.wrapper}>
            <label>Users</label>
            <div className={styles.organizers}>
              <Chips chips={members.map((user) => user?.email)} />
            </div>
          </div>
          <Textarea label="Message" placeholder="Write your invitation message here" name="message" />
          <div className="center mt-10">
            <Button color="tertiary" onClick={onSubmit}>
              Send Invitation
            </Button>
          </div>
        </div>
      </FormProvider>
    </Modal>
  );
};

export default FaciliatorForm;
