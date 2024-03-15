"use client";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import { faSave } from "@fortawesome/pro-regular-svg-icons";
import React, { Fragment, useEffect, useState } from "react";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { useSpace, useSpaceDispatch } from "hooks/useSpace";

import styles from "./page.module.scss";
import getImage from "utils/image/getImage";
import { faTimes } from "@fortawesome/pro-light-svg-icons";
import { useMutation } from "@apollo/client";
import { EDIT_SPACE } from "@graphql/space.graphql";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import uploadImage from "utils/image/uploadImage";

const spaceProfileSchema = z.object({
  name: z.string(),
  description: z.string(),
});
type TSpaceProfile = z.infer<typeof spaceProfileSchema>;
const spaceProfileDefault: TSpaceProfile = {
  name: "",
  description: "",
};

interface SpaceProfileProps {
  params: Params;
}
const SpaceProfile = ({ params }: SpaceProfileProps) => {
  const { space } = useSpace();
  const dispatch = useSpaceDispatch();
  const methods = useForm<TSpaceProfile>({
    resolver: zodResolver(spaceProfileSchema),
    defaultValues: spaceProfileDefault,
  });

  const [changeSettings] = useMutation(EDIT_SPACE);

  const [banner, setBanner] = useState<File | string>("");
  useEffect(() => {
    methods.reset({
      name: space?.name || "",
      description: "",
    });
    setBanner(space?.spaceImage?.url || "");
  }, [methods, space]);

  const onSpaceChange: SubmitHandler<TSpaceProfile> = async (data) => {
    let image: Image;
    if (banner instanceof File) {
      const response = await uploadImage(banner, params.tenant);
      image = { url: response?.data?.data?.file_url, hash: response?.data?.data?.blurhash_code };
    } else {
      image = {
        url: banner,
        hash: "",
      };
    }

    changeSettings({
      variables: {
        data: {
          editId: params.space,
          editableObject: {
            ...data,
            spaceImage: image,
          },
        },
      },
    });
  };

  return (
    <SpaceWrapper>
      <FormProvider {...methods}>
        <Actionbar title="Space Profile">
          <IconButton icon={faSave} variant="secondary" onClick={methods.handleSubmit(onSpaceChange)} />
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
