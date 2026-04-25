import Button from "@atomic/ui/button/default/Button.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import { faTimes, faTrash, faTrashCan, faSliders } from "@fortawesome/pro-light-svg-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useForm, SubmitHandler, FormProvider } from "react-hook-form";
import { toast } from "react-toastify";
import { uploadImage, uploadImageByPath } from "utils/image/uploadImage";
import { z } from "zod";
import styles from "./ProfileSettings.module.scss";
import getImage from "utils/image/getImage";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Togglebutton from "@atomic/atoms/Forms/togglebutton/Toggle.component";

const spaceProfileSchema = z.object({
  name: z.string(),
  description: z.string(),
});
type TSpaceProfile = z.infer<typeof spaceProfileSchema>;
const spaceProfileDefault: TSpaceProfile = {
  name: "",
  description: "",
};

export type TEditableObject = {
  image: Image;
  discoveryImage: string;
  name: string;
  description: string;
  bannerOverlayEnabled?: boolean;
  bannerOverlayOpacity?: number;
  bannerOverlayDirection?: string;
  bannerTitleVisible?: boolean;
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
  onDelete?: () => void;
  onDeleteLoading?: boolean;
  bannerOverlayEnabled?: boolean;
  bannerOverlayOpacity?: number;
  bannerOverlayDirection?: string;
  bannerTitleVisible?: boolean;
};

const ProfileSettings = (props: ProfileSettingsProps) => {
  const params = useParams();
  const { space, room, tenant } = params;
  const router = useRouter();
  const methods = useForm<TSpaceProfile>({
    resolver: zodResolver(spaceProfileSchema),
    defaultValues: spaceProfileDefault,
  });

  const [banner, setBanner] = useState<File | string>("");
  const [image, setImage] = useState<File | Image | null>(null);
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [overlayEnabled, setOverlayEnabled] = useState(props.bannerOverlayEnabled ?? true);
  const [overlayOpacity, setOverlayOpacity] = useState(props.bannerOverlayOpacity ?? 40);
  const [overlayDirection, setOverlayDirection] = useState(props.bannerOverlayDirection ?? "bottom");
  const [titleVisible, setTitleVisible] = useState(props.bannerTitleVisible ?? true);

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
        discoveryImage = result.data.data.file_url ?? "";
      } else {
        discoveryImage = banner;
      }
      await props.updateProfile({
        ...data,
        image: spaceImage,
        discoveryImage,
        bannerOverlayEnabled: overlayEnabled,
        bannerOverlayOpacity: overlayOpacity,
        bannerOverlayDirection: overlayDirection,
        bannerTitleVisible: titleVisible,
      });

      // Update local state to saved URLs so preview reflects confirmed save
      setBanner(discoveryImage);
      setImage(spaceImage);

      toast.update(id, {
        render: "Space is updated successfully",
        type: "success",
        isLoading: false,
        autoClose: 5000,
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
        <div
          className={styles.form}
          // onSubmit={methods.handleSubmit(onSpaceChange)}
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
            <div>
              <div className={styles.uploadFileContainer}>
                <div>
                  <fieldset className={styles.upload}>
                    <div className={styles.bannerHeader}>
                      <h3 className={styles.form__title}>Banner</h3>
                      <button
                        type="button"
                        className={styles.overlayToggleBtn}
                        onClick={() => setOverlayOpen((o) => !o)}
                        title="Overlay settings"
                      >
                        <Icon icon={faSliders} />
                      </button>
                    </div>
                    <p>
                      Recommended <strong>4:1</strong> — e.g. 1200×300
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
                  {overlayOpen && (
                    <div className={styles.overlayControls}>
                      <div className={styles.overlayRow}>
                        <span>Overlay</span>
                        <Togglebutton
                          checked={overlayEnabled}
                          onChange={(e) =>
                            setOverlayEnabled(
                              (e.target as HTMLInputElement).checked,
                            )
                          }
                          size={36}
                        />
                      </div>
                      <div className={styles.overlayRow}>
                        <span>Opacity</span>
                        <input
                          type="range"
                          min={10}
                          max={80}
                          value={overlayOpacity}
                          className={styles.overlaySlider}
                          onChange={(e) =>
                            setOverlayOpacity(Number(e.target.value))
                          }
                          disabled={!overlayEnabled}
                        />
                        <span>{overlayOpacity}%</span>
                      </div>
                      <div className={styles.overlayRow}>
                        <span>Direction</span>
                        <div className={styles.overlayDirGroup}>
                          {(["top", "bottom"] as const).map((dir) => (
                            <button
                              key={dir}
                              type="button"
                              disabled={!overlayEnabled}
                              onClick={() => setOverlayDirection(dir)}
                              className={[
                                styles.overlayDirBtn,
                                overlayDirection === dir
                                  ? styles["overlayDirBtn--active"]
                                  : "",
                              ]
                                .filter(Boolean)
                                .join(" ")}
                            >
                              {dir}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                  <div className={styles.titleCheckbox}>
                    <input
                      type="checkbox"
                      id="bannerTitleVisible"
                      checked={titleVisible}
                      onChange={(e) => setTitleVisible(e.target.checked)}
                    />
                    <label htmlFor="bannerTitleVisible">
                      Show space name on banner
                    </label>
                  </div>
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
          </div>

          <div className={styles.submitBtn}>
            <Button
              type="button"
              align="center"
              variant="contained"
              color="secondary"
              width={220}
              onClick={methods.handleSubmit(onSpaceChange)}
              disabled={props.profileUpdateLoading}
            >
              {props.profileUpdateLoading ? (
                <span>
                  <Spinner size={24} />
                </span>
              ) : (
                "Save Profile"
              )}
            </Button>
            {props.onDelete && (
              <button
                type="button"
                className={styles.deleteLink}
                onClick={(e) => {
                  e.stopPropagation();
                  props.onDelete?.();
                }}
                disabled={props.onDeleteLoading}
              >
                {props.onDeleteLoading ? "Deleting…" : "Delete space"}
              </button>
            )}
          </div>
        </div>
      </FormProvider>
    </SpaceWrapper>
  );
};

export default React.memo(ProfileSettings);
