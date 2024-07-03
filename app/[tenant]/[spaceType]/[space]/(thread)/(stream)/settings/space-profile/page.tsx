"use client";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import { faSave } from "@fortawesome/pro-regular-svg-icons";
import React, { useEffect, useState } from "react";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { useSpace } from "context/Space.context";

import styles from "./page.module.scss";
import getImage from "utils/image/getImage";
import { faTimes } from "@fortawesome/pro-light-svg-icons";
import { useMutation } from "@apollo/client";
import { EDIT_SPACE } from "@graphql/space.graphql";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { uploadImageByPath } from "utils/image/uploadImage";
import imagePaths from "configs/images";
import axios from "axios";
import { toast } from "react-toastify";
import Docviewer from "@atomic/molecules/Docviewer/Docviewer.component";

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
  const methods = useForm<TSpaceProfile>({
    resolver: zodResolver(spaceProfileSchema),
    defaultValues: spaceProfileDefault,
  });

  const [changeSettings] = useMutation(EDIT_SPACE);

  const [discoveryImg, setDiscoveryImg] = useState<File | string>("");
  const [banner, setBanner] = useState<File | string>("");

  useEffect(() => {
    methods.reset({
      name: space?.name || "",
      description: "",
    });
  }, [methods, space]);

  useEffect(() => {
    const discovery = imagePaths.spaces.discovery(
      params.tenant,
      params.space,
      true,
    );
    axios.get(discovery).then(() => setDiscoveryImg(discovery));

    const banner = imagePaths.spaces.banner(params.tenant, params.space, true);
    axios.get(banner).then(() => setBanner(banner));
  }, [params.space, params.tenant]);

  const onSpaceChange: SubmitHandler<TSpaceProfile> = async (data) => {
    const id = toast.loading("Loading");

    if (discoveryImg instanceof File) {
      await uploadImageByPath(
        discoveryImg as File,
        imagePaths.spaces.discovery(params.tenant, params.space),
        {
          maxWidthOrHeight: 200,
        },
      );
    }
    if (banner instanceof File) {
      await uploadImageByPath(
        banner,
        imagePaths.spaces.banner(params.tenant, params.space),
        {
          maxWidthOrHeight: 900,
        },
      );
    }

    await changeSettings({
      variables: {
        data: {
          editId: params.space,
          editableObject: {
            ...data,
          },
        },
      },
    });

    toast.update(id, {
      render: "Space is updated successfully",
      type: "success",
      isLoading: false,
    });
  };

  return (
    <SpaceWrapper>
      <FormProvider {...methods}>
        <Actionbar title="Space Profile">
          <IconButton
            icon={faSave}
            variant="outline"
            onClick={methods.handleSubmit(onSpaceChange)}
          />
        </Actionbar>
        <form className={styles.form}>
          <h3 className={styles.form__title}>About Space</h3>
          <Textfield name="name" label="Space Name" className="mt-40 mb-30" />
          <Textarea name="description" label="Description" className="mb-40" />
          <div className={styles.uploadFileContainer}>
            <div>
              <fieldset className={styles.upload}>
                <h3 className={styles.form__title}>Banner</h3>
                <p>
                  Recommended <strong>1200x360</strong>
                </p>
                <div className={styles.upload__banner}>
                  {banner ? (
                    <div className={styles.upload__preview}>
                      <IconButton
                        icon={faTimes}
                        variant="primary"
                        size={20}
                        iconSize={12}
                        onClick={() => setBanner("")}
                      />
                      <img src={getImage(banner)} alt="" />
                    </div>
                  ) : (
                    <label>
                      <p>
                        Drag and drop file here or <i>browse</i> to choose file
                      </p>
                      <input
                        type="file"
                        onChange={(e) => setBanner(e.target.files?.[0]!)}
                      />
                    </label>
                  )}
                </div>
              </fieldset>
            </div>
            <div>
              <fieldset className={styles.upload}>
                <h3 className={styles.form__title}>Discovery</h3>
                <p>
                  Recommended <strong>640x360</strong>
                </p>
                <div className={styles.upload__discovery}>
                  {discoveryImg ? (
                    <div className={styles.upload__preview}>
                      <IconButton
                        icon={faTimes}
                        variant="primary"
                        size={20}
                        iconSize={12}
                        onClick={() => setBanner("")}
                      />
                      <img src={getImage(discoveryImg)} alt="" />
                    </div>
                  ) : (
                    <label>
                      <p>
                        Drag and drop file here or <i>browse</i> to choose file
                      </p>
                      <input
                        type="file"
                        onChange={(e) => setDiscoveryImg(e.target.files?.[0]!)}
                      />
                    </label>
                  )}
                </div>
              </fieldset>
            </div>
          </div>
        </form>
      </FormProvider>
    </SpaceWrapper>
  );
};

export default SpaceProfile;
