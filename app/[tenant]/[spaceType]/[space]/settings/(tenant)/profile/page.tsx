"use client";
import React, { useState } from "react";
import styles from "./page.module.scss";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faBuilding, faSave } from "@fortawesome/pro-regular-svg-icons";
import { AdminWrapper } from "@atomic/organism/Wrapper/Wrapper.component";
import Headline from "@atomic/molecules/Headline/Headline.component";
import ColorPicker from "@atomic/atoms/Forms/colorpicker/ColorPicker.component";
import getImage from "utils/image/getImage";
import { useMutation, useQuery } from "@apollo/client";
import { EDIT_TENANT, GET_TENANT } from "@graphql/tenant.graphql";
import uploadImage from "utils/image/uploadImage";
import imagePaths from "configs/images";
import { toastSuccess } from "utils/toast";
import Button from "@atomic/atoms/Button/Button.component";
import SaveButton from "@atomic/atoms/Button/Save.component";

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

const TenantProfile = ({ params }: { params: { tenant: string } }) => {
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
  const [editTenant, { loading }] = useMutation(EDIT_TENANT);

  const [logo, setLogo] = useState<File | string>("");
  const [banner, setBanner] = useState<File | string>("");

  const onEditTenant: SubmitHandler<TTenant> = async (data) => {
    let logoUrl, bannerUrl;
    if (logo instanceof File) {
      const { data } = await uploadImage(logo, imagePaths.tenant.logo(params.tenant), { maxWidthOrHeight: 200 });
      logoUrl = data?.data?.image;
    }
    if (banner instanceof File) {
      const { data } = await uploadImage(banner, imagePaths.tenant.banner(params.tenant), { maxSizeMB: 1 });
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

  return (
    <AdminWrapper padding="2rem 40rem 2rem 6rem">
      <Headline title="Profile Settings" icon={faBuilding} />
      <FormProvider {...methods}>
        <form className={styles.spaceform} onSubmit={methods.handleSubmit(onEditTenant)}>
          <header className="flex ai-center jc-between">
            <h1 className={styles.spaceform__heading}>Profile Settings</h1>
            <SaveButton loading={loading} />
          </header>
          <div className="row">
            <div className="col-6">
              <h2 className={styles.spaceform__title}>Details</h2>
              <Textfield name="tenantName" label="Community Name" className="mb-30" />
              <Textarea name="description" label="Description" className="mb-30" />
              <Textfield name="replyToEmail" label="Reply to Email" className="mb-30" />
            </div>
            <div className="col-6">
              <h2 className={styles.spaceform__title}>Branding</h2>
              <div className="row">
                <div className="col-6">
                  <ColorPicker name="primaryColor" label="Primary Color" />
                </div>
                <div className="col-6">
                  <ColorPicker name="secondaryColor" label="Secondary Color" />
                </div>
              </div>
              <div className="row">
                <div className="col-6">
                  <fieldset className={styles.upload}>
                    <h5>Logo</h5>
                    <p>Recommended 48x48</p>
                    <label>
                      <p>
                        Drag and drop file here or <i>browse</i> to choose file
                      </p>
                      <input type="file" onChange={(e) => setLogo(e.target.files?.[0]!)} />
                    </label>
                    {logo && <img className={styles.upload__preview} src={getImage(logo)} alt="" />}
                  </fieldset>
                </div>
                <div className="col-6">
                  <fieldset className={styles.upload}>
                    <h5>Banner</h5>
                    <p>Recommended 1200x280</p>
                    <label>
                      <p>
                        Drag and drop file here or <i>browse</i> to choose file
                      </p>
                      <input type="file" onChange={(e) => setBanner(e.target.files?.[0]!)} />
                    </label>
                    {banner && <img className={styles.upload__preview} src={getImage(banner)} alt="" />}
                  </fieldset>
                </div>
              </div>
            </div>
          </div>
        </form>
      </FormProvider>
    </AdminWrapper>
  );
};

export default TenantProfile;
