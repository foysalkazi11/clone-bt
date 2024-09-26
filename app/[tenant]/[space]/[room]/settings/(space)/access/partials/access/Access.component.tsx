"use client";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import React, { Fragment } from "react";
import styles from "./Access.module.scss";
import { useSpace, useSpaceDispatch } from "context/Space.context";
import { CreateEditSpace } from "@type/graphql";
import { useParams } from "next/navigation";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import { SPACE_ACCESS } from "data/spaces";
import useEditSpace from "hooks/api/useEditSpace";
import { useFormContext } from "react-hook-form";
import Togglebutton from "@atomic/atoms/Forms/togglebutton/Toggle.component";
import useAccessLink from "hooks/interface/useAccessLink";

interface SpaceAccessProps {
  params: Params;
}
const Access = () => {
  const params: Params = useParams();
  const { space } = useSpace();
  const dispatch = useSpaceDispatch();
  const methods = useFormContext();

  const { shareLink, embedLink } = useAccessLink(params);

  const { handleEditSpace } = useEditSpace();

  const onAccessChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
    key: keyof CreateEditSpace,
  ) => {
    const value = e.target.value;
    dispatch({
      type: "SET_SPACE",
      payload: {
        ...space,
        [key]: value,
      },
    });
    await handleEditSpace({
      editId: params.space,
      editableObject: {
        [key]: value,
      },
    });
  };

  return (
    <SpaceWrapper>
      <Fragment>
        <div className={styles.access}>
          <h3 className={styles.access__title}>Space Access</h3>
          <fieldset className={styles.access__checkbox}>
            <RadioButton
              options={SPACE_ACCESS}
              name="spaceAccess"
              selected={methods.watch("spaceAccess")}
              // onChange={(e) => onAccessChange(e, "spaceAccess")}
            />
          </fieldset>

          <fieldset className={styles.access__toggle}>
            <label>Enable adding Members from space</label>
            <Togglebutton
              // checked={settings.profileView}
              // onChange={(e) => onSettingChange(e, "profileView")}
              name="enablingAddingMembers"
            />
          </fieldset>

          {/* <fieldset className={styles.access__checkbox}>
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
          </fieldset> */}
          {/* <fieldset className={styles.visibility}>
            <legend>Access to</legend>
            <ul className={styles.visibility__options}>
              <li>All</li>
              <li>Members Only</li>
            </ul>
          </fieldset> */}
          <fieldset className={styles.field}>
            <label htmlFor="link">Link</label>
            <div className={styles.field__input}>
              <input
                id="link"
                type="text"
                // value={shareLink}
                {...methods.register("link")}
              />
              <button onClick={() => navigator.clipboard.writeText(shareLink)}>
                Copy
              </button>
            </div>
          </fieldset>
          <fieldset className={styles.field}>
            <label htmlFor="link">Embed Code</label>
            <div className={styles.field__input}>
              <input
                id="link"
                type="text"
                // value={embedLink}
                {...methods.register("embeddedCode")}
                // Uncomment when form is implemented
              />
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

export default Access;
