"use client";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import React, { Fragment } from "react";
import styles from "./page.module.scss";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import routes from "routes";

interface SpaceAccessProps {
  params: {
    tenant: string;
    spaceType: string;
    space: string;
  };
}
const SpaceAccess = ({ params }: SpaceAccessProps) => {
  const { tenant, spaceType, space } = params;
  const SPACE_LINK = `${process.env.NEXT_PUBLIC_HOSTING_DOMAIN}/${tenant}/${spaceType}/${space}/${routes.library.meetups}`;
  const SPACE_EMBED = `<iframe src="${process.env.NEXT_PUBLIC_HOSTING_DOMAIN}/spaces/${space}" width="100%" height="100%" />`;

  return (
    <SpaceWrapper>
      <Fragment>
        <Actionbar title="Access"></Actionbar>
        <div className={styles.access}>
          <h3 className={styles.access__title}>Configure Space Access</h3>
          <fieldset className={styles.access__checkbox}>
            <Checkbox />
            Enable Join
          </fieldset>
          <fieldset className={styles.access__checkbox}>
            <Checkbox />
            Publish to Discovery
          </fieldset>
          <fieldset className={styles.visibility}>
            <legend>Access to</legend>
            <ul className={styles.visibility__options}>
              <li>All</li>
              <li>Members Only</li>
            </ul>
          </fieldset>
          <fieldset className={styles.field}>
            <label htmlFor="link">Link</label>
            <div className={styles.field__input}>
              <input id="link" type="text" value={SPACE_LINK} />
              <button onClick={() => navigator.clipboard.writeText(SPACE_LINK)}>Copy</button>
            </div>
          </fieldset>
          <fieldset className={styles.field}>
            <label htmlFor="link">Embed Code</label>
            <div className={styles.field__input}>
              <input id="link" type="text" value={SPACE_EMBED} />
              <button onClick={() => navigator.clipboard.writeText(SPACE_EMBED)}>Copy</button>
            </div>
          </fieldset>
        </div>
      </Fragment>
    </SpaceWrapper>
  );
};

export default SpaceAccess;
