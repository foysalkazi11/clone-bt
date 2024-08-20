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
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faCloudArrowUp, faUpload } from "@fortawesome/pro-regular-svg-icons";
import Upload from "@atomic/organism/Upload/Upload.component";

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
    primaryColor: "#fe5d1f",
    secondaryColor: "#28c397",
    // primaryColor: "255, 99, 71",
    // secondaryColor: "0, 128, 0",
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
    const [hubCover, setHubCover] = useState<File | string>("");

    const converttoRGB = (hex: string) => {
        if (hex.startsWith('#')) {
            hex = hex.slice(1);
        }
        // Ensure the hex string is exactly 6 characters long
        if (hex.length !== 6) {
            throw new Error("Invalid hex color format");
        }
        const r = parseInt(hex.substring(0, 2), 16);
        const g = parseInt(hex.substring(2, 4), 16);
        const b = parseInt(hex.substring(4, 6), 16);
        return `${r}, ${g}, ${b}`;
    }


    const onEditTenant: SubmitHandler<TTenant> = async (data) => {
        let logoUrl, bannerUrl, hubCoverUrl;
        if (logo instanceof File) {
            const { data } = await uploadImageByPath(
                logo,
                imagePaths.tenant.logo(params.tenant),
                { maxWidthOrHeight: 200 },
            );
            logoUrl = data?.data?.image;
        } else logoUrl = logo;

        if (banner instanceof File) {
            const { data } = await uploadImageByPath(
                banner,
                imagePaths.tenant.banner(params.tenant),
                { maxSizeMB: 1 },
            );
            bannerUrl = data?.data?.image;
        } else bannerUrl = banner;

        if (hubCover instanceof File) {
            const { data } = await uploadImageByPath(
                hubCover,
                imagePaths.tenant.hubCover(params.tenant),
                { maxSizeMB: 1 },
            );
            hubCoverUrl = data?.data?.image;
        } else hubCoverUrl = hubCover;

        // console.log({ logoUrl, bannerUrl, hubCoverUrl });
        const primaryColorSend = await converttoRGB(data.primaryColor);
        console.log(primaryColorSend);
        
        const secondaryColorSend = await converttoRGB(data.secondaryColor);
        await editTenant({
            variables: {
                input: {
                    editId: params.tenant,
                    editableObject: {
                        ...data,
                        logo: logoUrl,
                        banner: bannerUrl,
                        hubCover: hubCoverUrl,
                        primaryColor: primaryColorSend,
                        secondaryColor: secondaryColorSend,
                    },
                },
            },
        });
        toastSuccess("Successfully updated the tenant");
        // document.documentElement.style.setProperty('--primary-color', data.primaryColor);
        // document.documentElement.style.setProperty('--secondary-color', data.secondaryColor);
        document.documentElement.style.setProperty('--primary-color', primaryColorSend);
        document.documentElement.style.setProperty('--secondary-color', secondaryColorSend);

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
                            <SaveButton loading={loading} />
                        </div>
                    </form>
                </FormProvider>
            </div>
        </Fragment>
    );
};

export default TenantProfile;

const TenantImage = ({ title, recommended, state, setState }: any) => {
    const onUpload = (files: FileList) => {
        setState(files[0]);
    };

    return (
        <fieldset className={styles.upload}>
            <h5>{title}</h5>
            <p>Recommended {recommended}</p>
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
            {state && (
                <img className={styles.upload__preview} src={getImage(state)} alt="" />
            )}
        </fieldset>
    );
};
