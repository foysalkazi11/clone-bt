"use client";
import React, { Fragment, use, useRef, useState } from "react";
import { EMPTY_PARAMS_PROMISE } from "utils/emptyParamsPromise";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { TabMenu } from "@atomic/ui/menu/toggle/Tabmenu.component";
import { useQuery } from "@apollo/client";
import { GET_USER } from "@graphql/user.graphql";
import { CreateEditUser } from "@type/graphql";
import styles from "./page.module.scss";
import { uploadImageByPath } from "utils/image/uploadImage";
import { getAvatarPath } from "configs/images";
import { toastSuccess } from "library/toast";
import admin1 from "../../../../node_modules/cities.json/admin1.json";
import Hero from "@atomic/organism/Hero/Hero.component";
import { useRouter } from "next/navigation";
import { faUserGear } from "@fortawesome/pro-light-svg-icons";
import AdminHeader from "@atomic/organism/Header/admin/AdminHeader.component";
import "intl-tel-input/styles";
import { IntlTelInputRef, intlTelInput } from "intl-tel-input/react";
import notification from "library/notification";
import NotificationTab from "./partials/Notification";
import useUpdateUserProfile from "hooks/api/useUpdateUserProfile";
import Summary from "./partials/Summary";
import AboutTab from "./partials/About";
import useGetUserInfo from "hooks/api/user/useGetUserInfo";

type CityInfoType = {
  name: string;
  lat: string;
  lng: string;
  country: string;
  admin1: string;
  admin2: string;
};

const adminOneObj: any = {};
admin1.forEach((code) => {
  adminOneObj[code.code] = code.name;
});

const userSchema = z.object({
  displayName: z.string().nullable(),
  firstName: z.string().nullable(),
  lastName: z.string().nullable(),
  image: z.any(),
  role: z.string().nullable(),
  email: z.string().email(),
  location: z.string().nullable(),
  description: z.string().nullable(),
  timeZone: z.string().nullable(),
  title: z.string().nullable(),
});
export type TUser = z.infer<typeof userSchema>;
const userDefault: TUser = {
  displayName: "",
  firstName: "",
  lastName: "",
  image: "",
  role: "",
  email: "",
  location: "",
  description: "",
  timeZone: "",
  title: "",
};

const UserProfile = (props: { params: Promise<{ tenant: string }> }) => {
  const params = use(props.params ?? EMPTY_PARAMS_PROMISE);
  const phoneNumberRef = useRef<IntlTelInputRef>(null);
  const [loading, setLoading] = React.useState(false);
  const methods = useForm({
    defaultValues: userDefault,
    resolver: zodResolver(userSchema),
  });
  const router = useRouter();
  const { data: user } = useGetUserInfo({
    onCompleted(data) {
      if (!data?.getUserInfo) return;
      const user = data?.getUserInfo;
      const userPhoneNumber = user?.phoneNumber?.split(" ");
      // Separate the country code and phone number
      phoneNumberRef.current?.getInstance()?.setNumber(user?.phoneNumber || "");

      const countryCode = userPhoneNumber?.[0] || "";
      const phoneNumber = userPhoneNumber?.[1] || "";

      methods.reset({
        displayName: user?.displayName,
        firstName: user?.firstName,
        lastName: user?.lastName,
        image: user?.image,
        role: user?.role!,
        email: user?.email,
        location: user?.location,
        description: user?.description,
        timeZone: user?.timeZone,
        // phoneNumber: phoneNumber,
        // countryCode: countryCode,
        title: user?.title,
      });
    },
  });
  // const [updateUser] = useMutation(UPDATE_USER);
  const { handleUpdateUserProfile } = useUpdateUserProfile();

  const onChangeSettings = async (value: Partial<CreateEditUser>) => {
    await handleUpdateUserProfile({
      editableObject: value,
    });
  };

  const onUserUpdate: SubmitHandler<TUser> = async (data) => {
    setLoading(true);
    try {
      let image = data.image;
      if (image instanceof File) {
        const path = getAvatarPath(params.tenant, user?.getUserInfo?._id!, {
          version: false,
        });
        //Storing small version
        // await uploadImageByPath(image, path, {
        //   maxWidthOrHeight: 50,
        // });
        const response = await uploadImageByPath(image, path, {
          maxWidthOrHeight: 200,
        });
        image = response?.data?.data?.image;
        methods.setValue("image", response?.data?.data?.image);
      }

      const phoneNumberInstanceMethods = phoneNumberRef.current?.getInstance();

      const isValidPhoneNumber = phoneNumberInstanceMethods?.isValidNumber();
      if (!isValidPhoneNumber) {
        setLoading(false);
        return notification("warning", "Invalid phone number");
      }

      // const phoneNumber = `${data.countryCode} ${data.phoneNumber}`;
      const phoneNumber = phoneNumberInstanceMethods?.getNumber();

      await handleUpdateUserProfile({
        editableObject: {
          displayName: data.displayName,
          firstName: data.firstName,
          image,
          lastName: data.lastName,
          location: data.location,
          description: data.description,
          timeZone: data.timeZone,
          phoneNumber,
          title: data.title,
        },
      });
      setLoading(false);
      toastSuccess("Profile updated successfully");
    } catch (error) {
      setLoading(false);
    }
  };

  return (
    <Fragment>
      <AdminHeader
        onClose={() => router.back()}
        middleIcon={faUserGear}
        middleText="Profile"
      />
      <Hero />
      <div className="container-settings">
        <FormProvider {...methods}>
          <form
            className={styles.userContentContainer}
            onSubmit={methods.handleSubmit(onUserUpdate)}
          >
            <div className={styles.userContentContainer__left}>
              <Summary {...user?.getUserInfo!} />
            </div>
            <div className={styles.userContentContainer__right}>
              <Profile
                loading={loading}
                onSubmit={onUserUpdate}
                ref={phoneNumberRef}
              />
            </div>
          </form>
        </FormProvider>
      </div>
    </Fragment>
  );
};

const Menu = ["About", "Membership", "Notification"] as const;
type TProfile = {
  loading: boolean;
  onSubmit?: SubmitHandler<TUser>;
};
const Profile = React.forwardRef(
  ({ loading, onSubmit }: TProfile, ref: any) => {
    const [tabValue, setTabValue] = useState<(typeof Menu)[number]>("About");

    return (
      <div className={styles.profile}>
        <TabMenu
          fluid
          className="mt-5 ml-5 mr-5"
          variant="outlined"
          size="large"
          menus={Menu}
          value={tabValue}
          setTabValue={setTabValue}
        >
          <AboutTab tabValue={tabValue} loading={loading} aboutRef={ref} />
          <NotificationTab tabValue={tabValue} />
        </TabMenu>
      </div>
    );
  },
);

Profile.displayName = "ProfileInputs";

export default UserProfile;
