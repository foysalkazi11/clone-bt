"use client";

import React, { Fragment, useRef, useState } from "react";
import { FormProvider, SubmitHandler, useForm, useFormContext } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { faAngleDown, faCamera } from "@fortawesome/pro-regular-svg-icons";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { TabContent, TabMenu } from "@atomic/molecules/Tab/Tabmenu.component";
import Header from "@atomic/organism/Header/Header.component";
import { useMutation, useQuery } from "@apollo/client";
import { GET_USER, UPDATE_USER } from "@graphql/user.graphql";
import { UserQuery } from "@type/graphql";
import styles from "./page.module.scss";
import { uploadImageByPath } from "utils/image/uploadImage";
import imagePaths from "configs/images";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { toastSuccess } from "utils/toast";
import timeZones from "../../../../data/time-zones-names.json";
import ShowSuggestion from "@atomic/molecules/Suggestion/ShowSuggestion.component";
import GeneralTextFieldComponent from "@atomic/atoms/Forms/textfield/generalTextfield/GeneralTextField.component";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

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

const listForTimeZone: [string, TimeZoneInfo][] = Object.entries(JSON.parse(JSON.stringify(timeZones)));
const optionsListForTimeZone = listForTimeZone.map(([index, timezone]) => {
  let name = timezone?.name;
  let countryName = timezone?.continentName;
  const GMT = `(GMT ${timezone?.rawFormat?.slice(0, 5)})`;
  let label = `${name}, ${countryName} ${GMT}`;
  return {
    label,
    value: label?.toLowerCase(),
  };
});

const userSchema = z.object({
  displayName: z.string().nullable(),
  firstName: z.string().nullable(),
  lastName: z.string().nullable(),
  image: z.any(),
  role: z.string(),
  email: z.string().email(),
  location: z.string(),
});
type TUser = z.infer<typeof userSchema>;
const userDefault: TUser = {
  displayName: "",
  firstName: "",
  lastName: "",
  image: "",
  role: "",
  email: "",
  location: "",
};

const UserProfile = ({ params }: { params: { tenant: string } }) => {
  const methods = useForm({
    defaultValues: userDefault,
    resolver: zodResolver(userSchema),
  });
  const { data: user } = useQuery(GET_USER, {
    onCompleted(data) {
      if (!data?.getUserInfo) return;
      const user = data?.getUserInfo;
      methods.reset({
        displayName: user?.displayName,
        firstName: user?.firstName,
        lastName: user?.lastName,
        image: user?.image,
        role: user?.role!,
        email: user?.email,
        location: "",
      });
    },
  });
  const [updateUser, { loading }] = useMutation(UPDATE_USER);

  const onUserUpdate: SubmitHandler<TUser> = async (data) => {
    let image = data.image;
    if (image instanceof File) {
      await uploadImageByPath(image, imagePaths.profile(params.tenant, user?.getUserInfo?._id!, "avatar"), {
        maxWidthOrHeight: 50,
      });
      const response = await uploadImageByPath(image, imagePaths.profile(params.tenant, user?.getUserInfo?._id!), {
        maxWidthOrHeight: 600,
      });
      image = response?.data?.data?.image;
    }
    await updateUser({
      variables: {
        input: {
          editableObject: {
            displayName: data.displayName,
            firstName: data.firstName,
            image,
            lastName: data.lastName,
            location: data.location,
          },
        },
      },
    });
    toastSuccess("Profile updated successfully");
  };

  return (
    <Fragment>
      <Header tenant={params.tenant} />
      <div className="mb-30">
        <div className={styles.hero}>
          <div className={styles.hero__box}>
            <h2>Blending101 Spaces</h2>
            <p>Where you learn to blend life into your lifestyle</p>
          </div>
        </div>
        <div className="container">
          <FormProvider {...methods}>
            <div className="row">
              <div className="col-4">
                <Summary {...user?.getUserInfo!} />
              </div>
              <div className="col-8">
                <Profile loading={loading} onSubmit={onUserUpdate} />
              </div>
            </div>
          </FormProvider>
        </div>
      </div>
    </Fragment>
  );
};

const Summary = (props: UserQuery["getUserInfo"]) => {
  const { watch, setValue } = useFormContext<TUser>();
  const picture = watch("image");
  const image = picture instanceof File ? URL.createObjectURL(picture) : props?.image || "/default-user.jpg";

  const onImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const file = e.target.files[0];
    setValue("image", file);
  };

  return (
    <div className={styles.summary}>
      <figure className={styles.summary__image}>
        <img src={image} alt="Profile Image" />
        <span className={styles.summary__upload}>
          <input id="profilePicture" type="file" onChange={onImageUpload} />
          <label htmlFor="profilePicture">
            <Icon icon={faCamera} size={16} />
          </label>
        </span>
      </figure>
      <div className={styles.summary__info}>
        <h2>{props?.displayName}</h2>
        <p>{props?.email}</p>
      </div>
      <div className={styles.summary__about}>
        <h3>About Me</h3>
        <textarea />
      </div>
    </div>
  );
};

const Menu = ["About", "Membership", "Notification"] as const;
const Profile = ({ loading, onSubmit }: { loading: boolean; onSubmit: SubmitHandler<TUser> }) => {
  const [tabValue, setTabValue] = useState<(typeof Menu)[number]>("About");
  const [showLocationSuggestionsBox, setShowLocationSuggestionsBox] = useState(false);
  const timezoneRef = useRef<HTMLInputElement>(null);
  const { register, handleSubmit, setValue } = useFormContext<TUser>();

  const handleLocationSelect = (value: string) => {
    setValue("location", value);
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
          <form className="row" onSubmit={handleSubmit(onSubmit)}>
            <fieldset className={`col-6 ${styles.profile__field}`}>
              <label>First Name</label>
              <input type="text" {...register("firstName")} />
            </fieldset>
            <fieldset className={`col-6 ${styles.profile__field}`}>
              <label>Last Name</label>
              <input type="text" {...register("lastName")} />
            </fieldset>
            <fieldset className={`col-6 ${styles.profile__field}`}>
              <label>Display Name</label>
              <input type="text" {...register("displayName")} />
            </fieldset>
            <fieldset className={`col-6 ${styles.profile__field}`}>
              <label>Role</label>
              <input type="text" {...register("role")} disabled />
            </fieldset>
            <fieldset className={`col-6 ${styles.profile__field}`}>
              <label>Email</label>
              <input type="email" {...register("email")} disabled />
            </fieldset>
            <div className={`col-6`} style={{ position: "relative" }}>
              <fieldset className={`${styles.profile__field}`}>
                <label>Location</label>
                <GeneralTextFieldComponent
                  onClick={() => setShowLocationSuggestionsBox((pre) => !pre)}
                  type="text"
                  name="location"
                  readOnly
                  icon={<FontAwesomeIcon icon={faAngleDown} size="sm" />}
                  placeholder="Select location"
                />
              </fieldset>
              <ShowSuggestion
                list={optionsListForTimeZone}
                handleClickList={(list) => handleLocationSelect(list.label)}
                style={{ display: showLocationSuggestionsBox ? "block" : "none", top: "80%", width: "96%" }}
                placeholder="Search Location"
                closeSuggestionBox={() => setShowLocationSuggestionsBox(false)}
                ref={timezoneRef}
              />
            </div>

            <fieldset className="col-12">
              <button type="submit" className={styles.profile__submit}>
                {loading ? <Spinner /> : "Update Profile"}
              </button>
            </fieldset>
          </form>
        </TabContent>
      </TabMenu>
    </div>
  );
};
export default UserProfile;
