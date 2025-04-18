import Button from "@atomic/ui/button/default/Button.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import { faTimes } from "@fortawesome/pro-light-svg-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useForm, SubmitHandler, FormProvider } from "react-hook-form";
import { toast } from "react-toastify";
import { uploadImage, uploadImageByPath } from "utils/image/uploadImage";
import { z } from "zod";
import styles from "./ProfileSettings.module.scss";
import getImage from "utils/image/getImage";
const spaceProfileSchema = z.object({
  name: z.string(),
  description: z.string(),
});
type TSpaceProfile = z.infer<typeof spaceProfileSchema>;
const spaceProfileDefault: TSpaceProfile = {
  name: "",
  description: "",
};

type TEditableObject = {
  image: Image;
  discoveryImage: string;
  name: string;
  description: string;
};

export type ProfileSettingsProps = {
  name: string;
  description: string;
  image: {
    hash: string;
    url: string;
  };
  discoveryImage: string;
  updateProfile: (value: TEditableObject) => Promise<void>;
  profileUpdateLoading: boolean;
  headerTitle: string;
  contentTitle: string;
};

const ProfileSettings = (props: ProfileSettingsProps) => {
  const params = useParams();
  const { space, room, tenant } = params;
  const methods = useForm<TSpaceProfile>({
    resolver: zodResolver(spaceProfileSchema),
    defaultValues: spaceProfileDefault,
  });

  const [banner, setBanner] = useState<File | string>("");
  const [image, setImage] = useState<File | Image | null>(null);

  useEffect(() => {
    methods.reset({
      name: props?.name || "",
      description: props?.description || "",
    });
    setBanner(props.discoveryImage || "");
    if (props.image?.url) {
      setImage({
        hash: props.image?.hash || "",
        url: props.image?.url || "",
      });
    }
  }, [methods, props]);

  const onSpaceChange: SubmitHandler<TSpaceProfile> = async (data) => {
    const id = toast.loading("Loading");

    try {
      let spaceImage: Image;
      const folder = `${tenant}/${space}${room !== "room" ? `/${room}` : ""}`;
      if (image instanceof File) {
        const result = await uploadImage({
          file: image,
          folderName: params.tenant as string,
        });
        spaceImage = {
          hash: result.data.data.blurhash_code,
          url: result.data.data.file_url,
        };
      } else {
        spaceImage = (image as Image) || { hash: "", url: "" };
      }

      let discoveryImage: string;
      if (banner instanceof File) {
        const result = await uploadImage({
          file: banner,
          folderName: params.tenant as string,
        });
        discoveryImage = result.data.data.file_url;
      } else {
        discoveryImage = banner;
      }
      await props.updateProfile({
        ...data,
        image: spaceImage,
        discoveryImage,
      });

      toast.update(id, {
        render: "Space is updated successfully",
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });
    } catch (error: any) {
      console.log({ error });

      toast.update(id, {
        render: error.message || "Space  updated failed",
        type: "error",
        isLoading: false,
        autoClose: 3000,
      });
    }
  };

  return (
    <SpaceWrapper>
      <FormProvider {...methods}>
        {/* <Actionbar title={props?.headerTitle}>
           <IconButton
            icon={faSave}
            variant="outline"
            onClick={methods.handleSubmit(onSpaceChange)}
          /> 
        </Actionbar> */}
        <form
          className={styles.form}
          onSubmit={methods.handleSubmit(onSpaceChange)}
        >
          <div className={styles.form__contentContainer}>
            <div>
              <h3 className={styles.form__title}> {props?.contentTitle}</h3>
              <Textfield
                name="name"
                label="Space Name"
                className="mt-10 mb-7"
              />
              <Textarea
                name="description"
                label="Description"
                className="mb-10"
              />
            </div>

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
                          Drag and drop file here or <i>browse</i> to choose
                          file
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
                  <h3 className={styles.form__title}>Thumbnail</h3>
                  <p>
                    Recommended <strong>640x360</strong>
                  </p>
                  <div className={styles.upload__discovery}>
                    {image ? (
                      <div className={styles.upload__preview}>
                        <IconButton
                          type="button"
                          icon={faTimes}
                          variant="primary"
                          size={20}
                          iconSize={12}
                          onClick={() => setImage(null)}
                        />
                        <img src={getImage(image)} alt="" />
                      </div>
                    ) : (
                      <label>
                        <p>
                          Drag and drop file here or <i>browse</i> to choose
                          file
                        </p>
                        <input
                          type="file"
                          onChange={(e) => setImage(e.target.files?.[0]!)}
                        />
                      </label>
                    )}
                  </div>
                </fieldset>
              </div>
            </div>
          </div>

          <div className={styles.submitBtn}>
            <Button
              type="submit"
              align="center"
              variant="contained"
              color="secondary"
              width={220}
              // onClick={handleInvite}
              disabled={props.profileUpdateLoading}
            >
              {props.profileUpdateLoading ? (
                <Spinner size={24} />
              ) : (
                "Save Profile"
              )}
            </Button>
          </div>
        </form>
      </FormProvider>
    </SpaceWrapper>
  );
};

export default React.memo(ProfileSettings);
