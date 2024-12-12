import React, { useEffect, useRef } from "react";
import styles from "./Invite.module.scss";
import SentInvite from "./sentInvite/SentInvite.component";
import ToggleCard from "@atomic/atoms/ToggleCard/toggleCard.component";
import InviteUser from "./InviteUser/InviteUser.component";
import { EditorRef } from "@atomic/molecules/Editor/Message/hooks/useEditor";
import { TabMenu } from "@atomic/molecules/Tab/Tabmenu.component";
import { TabContent } from "@atomic/molecules/Tab/Tabmenu.component";

type InviteProps = {
  handleInviteSubmit: (value: any) => void;
  role?: Option[];
  inviteSubmittedLoading?: boolean;
};

const menu = ["Invite", "Sent"] as const;

const Invite = ({
  handleInviteSubmit = () => {},
  role = [],
  inviteSubmittedLoading = false,
}: InviteProps) => {
  const [tabValue, setTabValue] =
    React.useState<(typeof menu)[number]>("Invite");
  const editorRef = useRef<EditorRef>(null);

  useEffect(() => {
    if (editorRef.current) {
      editorRef.current?.setPlaceholder("Optional message");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editorRef.current]);

  return (
    <div className={styles.inviteTabContainer}>
      <TabMenu
        menus={menu}
        value={tabValue}
        setTabValue={setTabValue}
        variant="outlined"
        size="large"
        fluid={true}
      >
        <TabContent id="Invite" value={tabValue}>
          <InviteUser
            handleInviteSubmit={handleInviteSubmit}
            role={role}
            inviteLabel="space"
            inviteSubmittedLoading={inviteSubmittedLoading}
          />
        </TabContent>
        <TabContent id="Sent" value={tabValue}>
          <SentInvite />
        </TabContent>
      </TabMenu>

      {/* <ToggleCard
        noRoute
        toggler={toggler}
        setTogglerFunc={setToggler}
        leftToggleHeading="Invite"
        rightToggleHeading="Sent"
        headingStyle={{
          padding: "15px 5px",
        }}
      />
      {toggler ? (
        <InviteUser
          handleInviteSubmit={handleInviteSubmit}
          role={role}
          inviteLabel="space"
          inviteSubmittedLoading={inviteSubmittedLoading}
        />
      ) : (
        <SentInvite />
      )} */}
    </div>
  );
};

export default Invite;
