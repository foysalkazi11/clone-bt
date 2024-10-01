"use client";

import React, { Fragment, Validator, useRef, useState } from "react";
import {
  FormProvider,
  SubmitHandler,
  useForm,
  useFormContext,
} from "react-hook-form";
import { input, z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { faAngleDown, faCamera } from "@fortawesome/pro-regular-svg-icons";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { TabContent, TabMenu } from "@atomic/molecules/Tab/Tabmenu.component";
import { useMutation, useQuery } from "@apollo/client";
import { GET_USER, UPDATE_USER } from "@graphql/user.graphql";
import { UserQuery } from "@type/graphql";
import styles from "./page.module.scss";
import { uploadImageByPath } from "utils/image/uploadImage";
import imagePaths from "configs/images";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { toastSuccess } from "library/toast";
import timeZones from "../../../../data/time-zones-names.json";
import ShowSuggestion from "@atomic/molecules/SuggestionWithInput/ShowSuggestionWithInput.component";
import GeneralTextFieldComponent from "@atomic/atoms/Forms/textfield/generalTextfield/GeneralTextField.component";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import getGeoTimeZone, { getLocalTime } from "utils/date/geotimezone";
import admin1 from "../../../../node_modules/cities.json/admin1.json";
import { useTenant } from "context/Tenant.context";
import Hero from "@atomic/organism/Hero/Hero.component";
import { useRouter } from "next/navigation";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import BottomDrawer from "@atomic/molecules/BottomDrawer/BottomDrawer.component";
import Upload from "@atomic/organism/Upload/Upload.component";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faClose, faUserGear } from "@fortawesome/pro-light-svg-icons";
import Button from "@atomic/atoms/Button/Button.component";
import AdminHeader from "@atomic/organism/Header/admin/AdminHeader.component";
import PhoneNumberWithCountryCodeTextfield from "@atomic/atoms/Forms/textfield/phoneNumber/PhoneNumberWithCountryCodeTextfield.component";
import IntlTelInputField from "@atomic/atoms/Forms/textfield/phoneNumber/IntlTelInputField.component";
import { IntlTelInputRef, intlTelInput } from "intl-tel-input/react";
import notification from "@atomic/atoms/Notification.component";

const cities: CityInfoType[] = require("cities.json");

type TDropdownListObj = {
  label: string;
  value: string;
  [key: string]: string;
};

type CityInfoType = {
  name: string;
  lat: string;
  lng: string;
  country: string;
  admin1: string;
  admin2: string;
};

type TCountryCode = {
  name: string;
  phone: string;
  emoji: string;
};

const adminOneObj: any = {};
admin1.forEach((code) => {
  adminOneObj[code.code] = code.name;
});
type TimeZoneInfo = {
  abbreviation: string;
  alternativeName: string;
  continentCode: string;
  continentName: string;
  countryCode: string;
  countryName: string;
  group: string[];
  mainCities: string[];
  name: string;
  rawFormat: string;
  rawOffsetInMinutes: number;
};

const optionsListForCities = cities.map((city) => {
  const label = `${city.name}, ${adminOneObj[`${city.country}.${city.admin1}`] || ""} ${city.country}`;
  return {
    label,
    value: JSON.stringify(city),
  };
});
// const optionsListForTimeZone = listForTimeZone.map(([index, timezone]) => {
//   let name = timezone?.name;
//   let countryName = timezone?.continentName;
//   const GMT = `(GMT ${timezone?.rawFormat?.slice(0, 5)})`;
//   let label = `${name}, ${countryName} ${GMT}`;
//   return {
//     label,
//     value: label?.toLowerCase(),
//   };
// });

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
  // phoneNumber: z
  //   .string()
  //   .regex(/^[0-9]{10}$/)
  //   .or(z.literal("")),
  // countryCode: z
  //   .string()
  //   .regex(/^\+\d+$/)
  //   .or(z.literal("")),
});
// .refine(
//   (data) => {
//     // Both fields can be empty, but if one is filled, the other must be filled as well
//     const { countryCode, phoneNumber } = data;
//     return (!countryCode && !phoneNumber) || (countryCode && phoneNumber);
//   },
//   {
//     message: "Both country code and phone number must be filled",
//     path: ["countryCode", "phoneNumber"],
//   },
// );
type TUser = z.infer<typeof userSchema>;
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
  // phoneNumber: "",
  // countryCode: "",
};

const UserProfile = ({ params }: { params: { tenant: string } }) => {
  // const { name } = useTenant();
  const phoneNumberRef = useRef<IntlTelInputRef>(null);

  const methods = useForm({
    defaultValues: userDefault,
    resolver: zodResolver(userSchema),
  });
  const router = useRouter();
  const { data: user } = useQuery(GET_USER, {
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
  const [updateUser, { loading }] = useMutation(UPDATE_USER);

  const onUserUpdate: SubmitHandler<TUser> = async (data) => {
    let image = data.image;
    if (image instanceof File) {
      await uploadImageByPath(
        image,
        imagePaths.profile(params.tenant, user?.getUserInfo?._id!, "avatar"),
        {
          maxWidthOrHeight: 50,
        },
      );
      const response = await uploadImageByPath(
        image,
        imagePaths.profile(params.tenant, user?.getUserInfo?._id!),
        {
          maxWidthOrHeight: 600,
        },
      );
      image = response?.data?.data?.image;
    }

    const phoneNumberInstanceMethods = phoneNumberRef.current?.getInstance();

    const isValidPhoneNumber = phoneNumberInstanceMethods?.isValidNumber();
    if (!isValidPhoneNumber)
      return notification("warning", "Invalid phone number");

    // const phoneNumber = `${data.countryCode} ${data.phoneNumber}`;
    const phoneNumber = phoneNumberInstanceMethods?.getNumber();

    await updateUser({
      variables: {
        input: {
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
        },
      },
    });
    toastSuccess("Profile updated successfully");
  };

  return (
    <div className={styles.useProfileContainer}>
      <AdminHeader
        onClose={() => router.back()}
        middleIcon={faUserGear}
        middleText="Pofile"
      />
      <Hero />
      <div className="container">
        <FormProvider {...methods}>
          <form
            className={styles.userContentContainer}
            onSubmit={methods.handleSubmit(onUserUpdate)}
          >
            <div className={styles.userContentContainer__left}>
              <Summary {...user?.getUserInfo!} />
            </div>
            <div className={styles.userContentContainer__right}>
              {/* <IconButton
                icon={faClose}
                variant="outline"
                className={styles.userContentContainer__right__closeBtn}
              /> */}

              <Profile
                loading={loading}
                onSubmit={onUserUpdate}
                ref={phoneNumberRef}
              />
            </div>
          </form>
        </FormProvider>
      </div>
    </div>
  );
};

const Summary = (props: UserQuery["getUserInfo"]) => {
  const { register, watch, setValue } = useFormContext<TUser>();
  const picture = watch("image");
  const image =
    picture instanceof File
      ? URL.createObjectURL(picture)
      : props?.image || "/default-user.jpg";

  const onImageUpload = (files: FileList) => {
    setValue("image", files[0]);
  };

  return (
    <div className={styles.summary}>
      <Upload className={styles.summary__image} onUpload={onImageUpload}>
        {() => (
          <Fragment>
            <img src={image} alt="Profile Image" />
            <span className={styles.summary__upload}>
              <Icon icon={faCamera} size={16} />
            </span>
          </Fragment>
        )}
      </Upload>
      <div className={styles.summary__info}>
        <h2>{props?.displayName}</h2>
        <p>{capitalizeFirstLetter(props?.role?.toLowerCase() || "")}</p>
        <p>{props?.email}</p>
      </div>
      <div className={styles.summary__about}>
        <h3>About Me</h3>
        <textarea {...register("description")} />
      </div>
    </div>
  );
};

const Menu = ["About", "Membership", "Notification"] as const;
const Profile = React.forwardRef(
  (
    {
      loading,
      onSubmit,
    }: {
      loading: boolean;
      onSubmit?: SubmitHandler<TUser>;
    },
    ref,
  ) => {
    const [tabValue, setTabValue] = useState<(typeof Menu)[number]>("About");
    const [showLocationSuggestionsBox, setShowLocationSuggestionsBox] =
      useState(false);
    const { handleSubmit, setValue } = useFormContext<TUser>();
    const isMd = useMediaQuery("md");
    const [isValidPhoneNumber, setIsValidPhoneNumber] = useState<
      null | boolean
    >(null);
    const [phoneNumber, setPhoneNumber] = useState<string | null>(null);

    // const phoneNumberRef = useRef<IntlTelInputRef>(null);
    // select country code
    // const handleSelectCounterCode = async (value: {
    //   label: string;
    //   value: string;
    // }) => {
    //   setValue("countryCode", value.value);
    // };

    // select location
    const handleLocationSelect = async (value: TDropdownListObj) => {
      setValue("location", value.label);
      setShowLocationSuggestionsBox(false);

      const city: CityInfoType = JSON.parse(value.value);
      const longitude = parseFloat(city.lng);
      const latitude = parseFloat(city.lat);
      const timeZoneData = await getGeoTimeZone(longitude, latitude);
      setValue("timeZone", JSON.stringify(timeZoneData));
    };

    return (
      <div className={styles.profile}>
        <TabMenu
          fluid
          className="mt-20 ml-20 mr-20"
          variant="outlined"
          size="large"
          menus={Menu}
          value={tabValue}
          setTabValue={setTabValue}
        >
          <TabContent id="About" value={tabValue} className="mt-50">
            <div
              className={styles.userAboutContainer}
              // onSubmit={handleSubmit(onSubmit)}
            >
              <div className="">
                <Textfield label="First Name" name="firstName" />
              </div>
              <div className="">
                <Textfield label="Last Name" name="lastName" />
              </div>
              <div className="">
                <Textfield label="Display Name" name="displayName" />
              </div>
              <div className="">
                {/* <PhoneNumberWithCountryCodeTextfield
                variant="primary"
                label="Phone Number"
                handleSuggestionClick={handleSelectCounterCode}
                phoneNumberInputName="phoneNumber"
                countryCodeInputName="countryCode"
                isMobile={isMd}
              /> */}
                <IntlTelInputField
                  // setNumber={setPhoneNumber}
                  // setIsValid={setIsValidPhoneNumber}
                  ref={ref}
                />
                {/* <Textfield label="Phone Number" name="phoneNumber" /> */}
              </div>
              <div className="">
                <Textfield label="Email" name="email" type="email" readOnly />
              </div>
              <div className="" style={{ position: "relative" }}>
                <GeneralTextFieldComponent
                  onClick={() => setShowLocationSuggestionsBox((pre) => !pre)}
                  type="text"
                  name="location"
                  readOnly
                  icon={<FontAwesomeIcon icon={faAngleDown} size="sm" />}
                  placeholder="Select location"
                  // label="Location"
                />

                <LocationSearch
                  setShowLocationSuggestionsBox={setShowLocationSuggestionsBox}
                  showLocationSuggestionsBox={showLocationSuggestionsBox}
                  handleLocationSelect={handleLocationSelect}
                />
              </div>
              <div className="">
                <Textfield label="Title" name="title" type="text" />
              </div>

              <fieldset className="flex jc-center">
                {/* <Button
                type="button"
                className={styles.profile__cancel}
                onClick={() => router.back()}
                variant="outlined"
                color="secondary"
              >
                Close
              </Button> */}
                <Button
                  variant="contained"
                  color="secondary"
                  type="submit"
                  className={styles.profile__submit}
                >
                  {loading ? <Spinner /> : "Update"}
                </Button>
              </fieldset>
            </div>
          </TabContent>
        </TabMenu>
      </div>
    );
  },
);

type LocationSearchProps = {
  showLocationSuggestionsBox: boolean;
  setShowLocationSuggestionsBox: (state: boolean) => void;
  handleLocationSelect: (value: TDropdownListObj) => void;
};
const LocationSearch = ({
  showLocationSuggestionsBox,
  setShowLocationSuggestionsBox,
  handleLocationSelect,
}: LocationSearchProps) => {
  const isMd = useMediaQuery("md");
  const onClose = () => setShowLocationSuggestionsBox(false);
  if (showLocationSuggestionsBox && isMd) {
    return (
      <BottomDrawer
        open={showLocationSuggestionsBox}
        onClose={onClose}
        onRelease={onClose}
      >
        <ShowSuggestion
          list={optionsListForCities}
          handleClickList={handleLocationSelect}
          placeholder="Search City"
          closeSuggestionBox={onClose}
          // ref={timezoneRef}
          virtualized
        />
      </BottomDrawer>
    );
  }
  Profile.displayName = "ProfileInputs";

  return showLocationSuggestionsBox ? (
    <ShowSuggestion
      list={optionsListForCities}
      handleClickList={handleLocationSelect}
      style={{
        position: "absolute",
        top: "4.5rem",
      }}
      placeholder="Search City"
      closeSuggestionBox={() => setShowLocationSuggestionsBox(false)}
      // ref={timezoneRef}
      virtualized
    />
  ) : null;
};

export default UserProfile;
