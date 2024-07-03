"use client";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import React, { Fragment } from "react";
import styles from "./Access.module.scss";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import routes from "routes";
import { EDIT_SPACE, GET_SPACE_BY_ID } from "@graphql/space.graphql";
import { useApolloClient, useMutation } from "@apollo/client";
import { useSpace, useSpaceDispatch } from "context/Space.context";
import { CreateEditSpace } from "@type/graphql";
import { useParams } from "next/navigation";

interface SpaceAccessProps {
  params: Params;
}
const Access = () => {
  const params: Params = useParams();
  const { space } = useSpace();
  const dispatch = useSpaceDispatch();

  const { shareLink, embedLink } = getAccess(params);

  const [changeSettings] = useMutation(EDIT_SPACE);

  const onAccessChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
    key: keyof CreateEditSpace,
  ) => {
    // dispatch({
    //   type: "SET_SPACE",
    //   payload: {
    //     ...space,
    //     [key]: e.target.checked,
    //   },
    // });
    // await changeSettings({
    //   variables: {
    //     data: {
    //       editId: params.space,
    //       editableObject: {
    //         [key]: e.target.checked,
    //       },
    //     },
    //   },
    // });
  };

  return (
    <SpaceWrapper>
      <Fragment>
        <div className={styles.access}>
          <h3 className={styles.access__title}>Configure Space Access</h3>
          <fieldset className={styles.access__checkbox}>
            <Checkbox
              checked={space?.isEnabledJoin!}
              onChange={(e) => onAccessChange(e, "isPrivate")}
            />
            Private
          </fieldset>
          <fieldset className={styles.access__checkbox}>
            <Checkbox
              checked={space?.isEnabledJoin!}
              onChange={(e) => onAccessChange(e, "requestAccess")}
            />
            Request Access
          </fieldset>
          <fieldset className={styles.access__checkbox}>
            <Checkbox
              checked={space?.isPublishedToDiscovery!}
              onChange={(e) => onAccessChange(e, "isPublishedToDiscovery")}
            />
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
              <input id="link" type="text" value={shareLink} />
              <button onClick={() => navigator.clipboard.writeText(shareLink)}>
                Copy
              </button>
            </div>
          </fieldset>
          <fieldset className={styles.field}>
            <label htmlFor="link">Embed Code</label>
            <div className={styles.field__input}>
              <input id="link" type="text" value={embedLink} />
              <button onClick={() => navigator.clipboard.writeText(embedLink)}>
                Copy
              </button>
            </div>
          </fieldset>
        </div>
      </Fragment>
    </SpaceWrapper>
  );
};

const getAccess = (params: Params) => {
  const { tenant, spaceType, space } = params;
  const SPACE_LINK = `${process.env.NEXT_PUBLIC_HOSTING_DOMAIN}/${tenant}/${spaceType}/${space}/${routes.library.meetups}`;
  const SPACE_EMBED = `<iframe src="${process.env.NEXT_PUBLIC_HOSTING_DOMAIN}/spaces/${space}" width="100%" height="100%" />`;
  return { shareLink: SPACE_LINK, embedLink: SPACE_EMBED };
};

export default Access;
