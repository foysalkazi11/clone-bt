"use client";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import { faSave } from "@fortawesome/pro-regular-svg-icons";
import React, { Fragment, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";

import styles from "./page.module.scss";
import getImage from "utils/image/getImage";
import { faTimes } from "@fortawesome/pro-light-svg-icons";

const SpaceProfile = () => {
  const methods = useForm();
  const [banner, setBanner] = useState<File | string>("");

  return (
    <SpaceWrapper>
      <FormProvider {...methods}>
        <Actionbar title="Space Profile">
          <IconButton icon={faSave} variant="secondary" />
        </Actionbar>
        <form className={styles.form}>
          <h3 className={styles.form__title}>About Space</h3>
          <Textfield name="name" label="Space Name" className="mt-40 mb-30" />
          <Textarea name="description" label="Description" className="mb-40" />
          <fieldset className={styles.upload}>
            <h3 className={styles.form__title}>Banner</h3>
            <p>Recommended 1200x280</p>
            {banner ? (
              <div className={styles.upload__preview}>
                <IconButton icon={faTimes} variant="primary" size={20} iconSize={12} onClick={() => setBanner("")} />
                <img src={getImage(banner)} alt="" />
              </div>
            ) : (
              <label>
                <p>
                  Drag and drop file here or <i>browse</i> to choose file
                </p>
                <input type="file" onChange={(e) => setBanner(e.target.files?.[0]!)} />
              </label>
            )}
          </fieldset>
        </form>
      </FormProvider>
    </SpaceWrapper>
  );
};

export default SpaceProfile;
