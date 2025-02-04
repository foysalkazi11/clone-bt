"use client";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Tabs from "@atomic/atoms/Tabs/Tabs.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import AddMember, {
  AddUserSuggestion,
} from "@atomic/organism/AddMember/AddMember.organism";
import { SpaceAccessEnum } from "@type/graphql";
import { CONTENT_ACCESS } from "data/access";
import React, { Fragment, useState } from "react";

import styles from "./page.module.scss";
import StatusTracker from "./partials/StatusTracker";

const BlogPage = () => {
  const [shelfType, setShelfType] = React.useState<SpaceAccessEnum>(
    SpaceAccessEnum.Public,
  );
  const [users, setUsers] = useState<AddUserSuggestion[]>([]);

  return (
    <Fragment>
      <Actionbar title="Blog Settings">
        <IconButton />
      </Actionbar>
      <div className={styles.settings}>
        <Tabs
          centered
          ariaLabel="Latest Data from Participants"
          tabs={[
            {
              label: "Metadata",
              content: <Fragment></Fragment>,
            },
            {
              label: "Access",
              content: (
                <Fragment>
                  <fieldset className={styles.settings__access}>
                    <div className="flex ai-center jc-between">
                      <RadioButton
                        size={10}
                        options={CONTENT_ACCESS}
                        selected={shelfType}
                        onChange={(e) =>
                          setShelfType(e.target.value as SpaceAccessEnum)
                        }
                      />
                    </div>
                    <p className="mt-30 mb-10">Invite People and Groups</p>
                    <AddMember
                      className="mt-30"
                      usersState={[users, setUsers]}
                    />
                  </fieldset>
                  <fieldset className={styles.settings__publish}>
                    <label>Publish to Hub</label>
                    <div className={styles.settings__timeline}>
                      <StatusTracker />
                      <button>Status</button>
                    </div>
                  </fieldset>
                </Fragment>
              ),
            },
          ]}
        />
      </div>
    </Fragment>
  );
};

export default BlogPage;
