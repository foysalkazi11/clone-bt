"use client";
import React, { Fragment, use, useState } from "react";
import { EMPTY_PARAMS_PROMISE } from "utils/emptyParamsPromise";
import styles from "./page.module.scss";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import ColorPicker from "@atomic/atoms/Forms/colorpicker/ColorPicker.component";
import getImage from "utils/image/getImage";
import { useMutation, useQuery } from "@apollo/client";
import { EDIT_TENANT, GET_TENANT } from "@graphql/tenant.graphql";
import { uploadImageByPath } from "utils/image/uploadImage";
import imagePaths, { getTenantImage } from "configs/images";
import { toastSuccess } from "library/toast";
import SaveButton from "@atomic/ui/button/default/Save.component";
import { HideOnMobile } from "@atomic/atoms/Responsive/Responsive.component";
import routes from "routes";
import { useRouter } from "next/navigation";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faCloudArrowUp, faUpload } from "@fortawesome/pro-regular-svg-icons";
import Upload from "@atomic/organism/Upload/Upload.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { faTimes } from "@fortawesome/pro-light-svg-icons";
import SettingPageWrapper from "@atomic/organism/Wrapper/SettingPageWrapper.component";
import useNavigation from "hooks/useNavigation";
import { useTenant } from "context/Tenant.context";
import notification from "library/notification";

const tenantSchema = z.object({
  tenantName: z.string(),
  description: z.string(),
  replyToEmail: z.string().email(),
  primaryColor: z.string(),
  secondaryColor: z.string(),
});
type TTenant = z.infer<typeof tenantSchema>;
const tenantDefault: TTenant = {
  tenantName: "",
  description: "",
  replyToEmail: "",
  primaryColor: "",
  secondaryColor: "",
};

const TenantProfilePage = (props: AppPageProps) => {
  const params = use(props.params ?? EMPTY_PARAMS_PROMISE);
  const { tenant } = params;
  const router = useRouter();
  const methods = useForm<TTenant>({
    resolver: zodResolver(tenantSchema),
    defaultValues: tenantDefault,
  });

  useQuery(GET_TENANT, {
    variables: { tenantId: params.tenant },
    fetchPolicy: "network-only",
    onCompleted: (data) => {
      const tenant = data.getATenantByTenantId;
      if (!tenant) return;
      methods.reset({
        tenantName: tenant?.tenantName!,
        description: tenant?.description!,
        replyToEmail: tenant?.replyToEmail!,
        primaryColor: tenant?.primaryColor!,
        secondaryColor: tenant?.secondaryColor!,
      });
      setLogo(tenant?.logo!);
      setBanner(tenant?.banner!);
      setHubCover(tenant?.hubCover!);
    },
  });

  const [editTenant, { loading }] = useMutation(EDIT_TENANT, {
    onCompleted: () => {
      window.location.reload();
      toastSuccess("Successfully updated the tenant");
    },
  });

  const [logo, setLogo] = useState<File | string>("");
  const [banner, setBanner] = useState<File | string>("");
  const [hubCover, setHubCover] = useState<File | string>("");

  const onEditTenant: SubmitHandler<TTenant> = async (data) => {
    let logoUrl, bannerUrl, hubCoverUrl;
    if (logo instanceof File) {
      const { data } = await uploadImageByPath(
        logo,
        getTenantImage("logo", tenant, { version: false }),
        { maxWidthOrHeight: 200 },
        true,
      );
      logoUrl = data?.data?.image;
    } else logoUrl = logo;

    if (banner instanceof File) {
      const { data } = await uploadImageByPath(
        banner,
        getTenantImage("banner", tenant, { version: false }),
        { maxSizeMB: 1 },
      );
      bannerUrl = data?.data?.image;
    } else bannerUrl = banner;

    if (hubCover instanceof File) {
      const { data } = await uploadImageByPath(
        hubCover,
        getTenantImage("hub", tenant, { version: false }),
        { maxSizeMB: 1 },
      );
      hubCoverUrl = data?.data?.image;
    } else hubCoverUrl = hubCover;

    // console.log({ logoUrl, bannerUrl, hubCoverUrl });
    try {
      await editTenant({
        variables: {
          input: {
            editId: params.tenant,
            editableObject: {
              ...data,
              logo: logoUrl,
              banner: bannerUrl,
              hubCover: hubCoverUrl,
            },
          },
        },
      });
      // notification("success", "Successfully updated the tenant");
      router.push(participants);
    } catch (error) {
      console.log({ error });
      notification("error", "Error updating tenant");
    }

    // document.documentElement.style.setProperty('--primary-color', data.primaryColor);
    // document.documentElement.style.setProperty('--secondary-color', data.secondaryColor);
  };

  const { toSpace } = useNavigation();
  const participants = toSpace({
    spaceType: params?.spaceType,
    space: params?.space,
    page: routes.library.participants,
  });

  return (
    <SettingPageWrapper
      headerProps={{ onClose: () => router.push(participants) }}
    >
      {/* <AdminHeader
        onClose={() => router.push(participants)}
        middleText="Profile Settings"
        middleIcon={faBuilding}
      /> */}
      <div className={styles.profileContainer}>
        {/* <Headline title="Profile Settings" icon={faBuilding} /> */}
        <FormProvider {...methods}>
          <form
            className={styles.spaceform}
            onSubmit={methods.handleSubmit(onEditTenant)}
          >
            {/* <HideOnMobile>
              <header className="flex items-center justify-between mb-7">
                <h1 className={styles.spaceform__heading}>Profile Settings</h1>
                <SaveButton loading={loading} />
              </header>
            </HideOnMobile> */}
            <div
              className={`${styles.gridLayout} ${styles.gridLayout__responsiveMd}`}
            >
              <div>
                <h2 className={styles.spaceform__title}>Details</h2>
                <Textfield
                  name="tenantName"
                  label="Community Name"
                  className="mb-7"
                />
                <Textarea
                  name="description"
                  label="Description"
                  className="mb-7"
                  style={{ width: "100%" }}
                />
                <Textfield
                  name="replyToEmail"
                  label="Reply to Email"
                  className="mb-7"
                />
              </div>
              <div>
                <h2 className={styles.spaceform__title}>Branding</h2>
                <div
                  className={`${styles.gridLayout} ${styles.gridLayout__responsiveSm}`}
                >
                  <div>
                    <ColorPicker name="primaryColor" label="Primary Color" />
                  </div>
                  <div>
                    <ColorPicker
                      name="secondaryColor"
                      label="Secondary Color"
                    />
                  </div>
                </div>
                <div
                  className={`${styles.gridLayout} ${styles.gridLayout__responsiveMd}`}
                >
                  <TenantImage
                    title="Logo"
                    recommended="48x48"
                    state={logo}
                    setState={setLogo}
                  />
                  <TenantImage
                    title="Banner"
                    recommended="1920x280"
                    state={banner}
                    setState={setBanner}
                  />
                </div>
                <div
                  className={`${styles.gridLayout} ${styles.gridLayout__responsiveMd}`}
                >
                  <div>&nbsp;</div>
                  <TenantImage
                    title="Space Hub Banner"
                    recommended="1200x280"
                    state={hubCover}
                    setState={setHubCover}
                  />
                </div>
              </div>
            </div>
            <div className={styles.bottomSaveBtn}>
              <SaveButton style={{ width: "13.7500rem" }} loading={loading} />
            </div>
          </form>
        </FormProvider>
      </div>
    </SettingPageWrapper>
  );
};

export default TenantProfilePage;

const TenantImage = ({ title, recommended, state, setState }: any) => {
  const onUpload = (files: FileList) => {
    setState(files[0]);
  };

  return (
    <fieldset className={styles.upload}>
      <h5>{title}</h5>
      <p>Recommended {recommended}</p>

      {state ? (
        <div className={styles.upload__preview}>
          <IconButton
            icon={faTimes}
            variant="primary"
            size={20}
            iconSize={12}
            onClick={() => setState("")}
          />
          <img src={getImage(state)} alt="" />
        </div>
      ) : (
        <Upload dragClass={styles.upload_dragging} onUpload={onUpload}>
          {(isDragging) =>
            isDragging ? (
              <Icon icon={faCloudArrowUp} size={50} />
            ) : (
              <p>
                Drag and drop file here or <i>browse</i> to choose file
              </p>
            )
          }
        </Upload>
      )}
    </fieldset>
  );
};
