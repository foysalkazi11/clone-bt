"use client";
import React, { Fragment, useState } from "react";
import styles from "./page.module.scss";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { faBuilding } from "@fortawesome/pro-solid-svg-icons";
import ColorPicker from "@atomic/atoms/Forms/colorpicker/ColorPicker.component";
import getImage from "utils/image/getImage";
import { useMutation, useQuery } from "@apollo/client";
import { EDIT_TENANT, GET_TENANT } from "@graphql/tenant.graphql";
import { uploadImageByPath } from "utils/image/uploadImage";
import imagePaths from "configs/images";
import { toastSuccess } from "library/toast";
import SaveButton from "@atomic/atoms/Button/Save.component";
import { HideOnMobile } from "@atomic/atoms/Responsive/Responsive.component";
import AdminHeader from "@atomic/organism/Header/admin/AdminHeader.component";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { useRouter } from "next/navigation";

const tenantSchema = z.object({
  tenantName: z.string(),
  description: z.string(),
  logo: z.string().optional(),
  banner: z.string().optional(),
  replyToEmail: z.string().email(),
  primaryColor: z.string(),
  secondaryColor: z.string(),
});
type TTenant = z.infer<typeof tenantSchema>;
const tenantDefault: TTenant = {
  tenantName: "",
  description: "",
  logo: "",
  banner: "",
  replyToEmail: "",
  primaryColor: "#fe5d1f",
  secondaryColor: "#28c397",
};

const TenantProfile = ({ params }: PageProps) => {
  const router = useRouter();
  const methods = useForm<TTenant>({
    resolver: zodResolver(tenantSchema),
    defaultValues: tenantDefault,
  });

  useQuery(GET_TENANT, {
    variables: { tenantId: params.tenant },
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
    },
  });
  const [editTenant, { loading }] = useMutation(EDIT_TENANT, {
    onCompleted: () => {
      router.refresh();
    },
  });

  const [logo, setLogo] = useState<File | string>("");
  const [banner, setBanner] = useState<File | string>("");

  const onEditTenant: SubmitHandler<TTenant> = async (data) => {
    let logoUrl, bannerUrl;
    if (logo instanceof File) {
      const { data } = await uploadImageByPath(
        logo,
        imagePaths.tenant.logo(params.tenant),
        { maxWidthOrHeight: 200 },
      );
      logoUrl = data?.data?.image;
    }
    if (banner instanceof File) {
      const { data } = await uploadImageByPath(
        banner,
        imagePaths.tenant.banner(params.tenant),
        { maxSizeMB: 1 },
      );
      bannerUrl = data?.data?.image;
    }
    await editTenant({
      variables: {
        input: {
          editId: params.tenant,
          editableObject: {
            ...data,
            logo: logoUrl,
            banner: bannerUrl,
          },
        },
      },
    });
    toastSuccess("Successfully updated the tenant");
  };

  const { toSpace } = useNavigation();
  const participants = toSpace({
    spaceType: params?.spaceType,
    space: params?.space,
    page: routes.library.participants,
  });

  return (
    <Fragment>
      <AdminHeader
        onClose={() => router.push(participants)}
        middleText="Profile Settings"
        middleIcon={faBuilding}
      />
      <div className={styles.profileContainer}>
        {/* <Headline title="Profile Settings" icon={faBuilding} /> */}
        <FormProvider {...methods}>
          <form
            className={styles.spaceform}
            onSubmit={methods.handleSubmit(onEditTenant)}
          >
            <HideOnMobile>
              <header className="flex ai-center jc-between mb-30">
                <h1 className={styles.spaceform__heading}>Profile Settings</h1>
                <SaveButton loading={loading} />
              </header>
            </HideOnMobile>
            <div
              className={`${styles.gridLayout} ${styles.gridLayout__responsiveMd}`}
            >
              <div>
                <h2 className={styles.spaceform__title}>Details</h2>
                <Textfield
                  name="tenantName"
                  label="Community Name"
                  className="mb-30"
                />
                <Textarea
                  name="description"
                  label="Description"
                  className="mb-30"
                  style={{ width: "100%" }}
                />
                <Textfield
                  name="replyToEmail"
                  label="Reply to Email"
                  className="mb-30"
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
                  <div>
                    <fieldset className={styles.upload}>
                      <h5>Logo</h5>
                      <p>Recommended 48x48</p>
                      <label>
                        <p>
                          Drag and drop file here or <i>browse</i> to choose
                          file
                        </p>
                        <input
                          type="file"
                          onChange={(e) => setLogo(e.target.files?.[0]!)}
                        />
                      </label>
                      {logo && (
                        <img
                          className={styles.upload__preview}
                          src={getImage(logo)}
                          alt=""
                        />
                      )}
                    </fieldset>
                  </div>
                  <div>
                    <fieldset className={styles.upload}>
                      <h5>Banner</h5>
                      <p>Recommended 1200x360</p>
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
                      {banner && (
                        <img
                          className={styles.upload__preview}
                          src={getImage(banner)}
                          alt=""
                        />
                      )}
                    </fieldset>
                  </div>
                </div>
              </div>
            </div>
            <div className={styles.bottomSaveBtn}>
              <SaveButton loading={loading} />
            </div>
          </form>
        </FormProvider>
      </div>
    </Fragment>
  );
};

export default TenantProfile;
