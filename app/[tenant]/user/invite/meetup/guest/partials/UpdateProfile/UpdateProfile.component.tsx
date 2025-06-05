import Button from "@atomic/ui/button/default/Button.component";
import React, { Fragment, useState } from "react";
import styles from "./UpdateProfile.module.scss";
import {
  FormProvider,
  SubmitHandler,
  useForm,
  useFormContext,
} from "react-hook-form";
import Upload from "@atomic/organism/Upload/Upload.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faAngleDown, faCamera } from "@fortawesome/pro-regular-svg-icons";
import GeneralTextFieldComponent from "@atomic/atoms/Forms/textfield/generalTextfield/GeneralTextField.component";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import getGeoTimeZone from "utils/date/geotimezone";
import LocationSearch, {
  CityInfoType,
  TDropdownListObj,
} from "@atomic/molecules/LocationSearch/LocationSearch.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import imagePaths, { getAvatarPath } from "configs/images";
import { useParams } from "next/navigation";
import { useUser } from "context/Auth.context";
import { uploadImageByPath } from "utils/image/uploadImage";
import { toastSuccess } from "library/toast";
import useUpdateUserProfile from "hooks/api/useUpdateUserProfile";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import useGetUserInfo from "hooks/api/user/useGetUserInfo";

const UserProfileUpdateSchema = z.object({
  image: z.any(),
  location: z.string().nullable(),
  description: z.string().nullable(),
  timeZone: z.string().nullable(),
});
export type TUserProfileUpdate = z.infer<typeof UserProfileUpdateSchema>;
const defaultUserProfileUpdateData: TUserProfileUpdate = {
  image: "",
  location: "",
  description: "",
  timeZone: "",
};

const UpdateProfile = () => {
  //const { register, watch, setValue } = useFormContext<TUserProfileUpdate>();
  const [loading, setLoading] = useState(false);
  const params = useParams();
  const { handleUpdateUserProfile } = useUpdateUserProfile();
  const { id } = useUser();
  const methods = useForm({
    defaultValues: defaultUserProfileUpdateData,
    resolver: zodResolver(UserProfileUpdateSchema),
  });
  const [showLocationSuggestionsBox, setShowLocationSuggestionsBox] =
    useState(false);
  const { data: user } = useGetUserInfo({
    onCompleted(data) {
      if (!data?.getUserInfo) return;
      const user = data?.getUserInfo;
      methods.reset({
        // displayName: user?.displayName,
        // firstName: user?.firstName,
        // lastName: user?.lastName,
        image: user?.image,
        // role: user?.role!,
        // email: user?.email,
        location: user?.location,
        description: user?.description,
        timeZone: user?.timeZone,
        // phoneNumber: phoneNumber,
        // countryCode: countryCode,
        // title: user?.title,
      });
    },
  });
  const picture = methods?.watch("image");
  const image =
    picture instanceof File
      ? URL.createObjectURL(picture)
      : imagePaths.profile(params?.tenant as string, id, "avatar", true) ||
        user?.getUserInfo?.image ||
        "/assets/images/placeholder/default-user.jpg";

  const onImageUpload = (files: FileList) => {
    methods?.setValue("image", files[0]);
  };

  // select location
  const handleLocationSelect = async (value: TDropdownListObj) => {
    try {
      methods?.setValue("location", value.label);
      setShowLocationSuggestionsBox(false);
      const city: CityInfoType = JSON.parse(value.value);
      const longitude = parseFloat(city.lng);
      const latitude = parseFloat(city.lat);
      const timeZoneData = await getGeoTimeZone(longitude, latitude);
      methods?.setValue("timeZone", JSON.stringify(timeZoneData));
    } catch (error) {
      console.log(error);
    }
  };

  const onUserUpdate: SubmitHandler<TUserProfileUpdate> = async (data) => {
    setLoading(true);
    try {
      let image = data.image;
      if (image instanceof File) {
        const path = getAvatarPath((params.tenant as string) || "", id!, {
          version: false,
        });
        //Storing small version
        await uploadImageByPath(image, path, {
          maxWidthOrHeight: 50,
        });
        const response = await uploadImageByPath(image, path, {
          maxWidthOrHeight: 600,
        });
        image = response?.data?.data?.image;
        methods.setValue("image", response?.data?.data?.image);
      }
      if (!image && !data.location && !data.description) {
        setLoading(false);
        toastSuccess("No changes made");
        return;
      }

      // const phoneNumber = `${data.countryCode} ${data.phoneNumber}`;

      await handleUpdateUserProfile({
        editableObject: {
          image,
          location: data.location,
          description: data.description,
          timeZone: data.timeZone,
        },
      });
      setLoading(false);
      toastSuccess("Profile updated successfully");
    } catch (error) {
      setLoading(false);
    }
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onUserUpdate)}>
        <div
          className={styles.updateProfileContainer__signInContainer__borderTop}
        ></div>
        <p className={styles.updateProfileContainer__signInContainer__title}>
          Enhance your meeting experience
        </p>
        <div
          className={
            styles.updateProfileContainer__signInContainer__bulletPointBox
          }
        >
          <div
            className={styles.updateProfileContainer__signInContainer__button}
          >
            <Button type="submit" variant="outlined" color="primary">
              {loading ? <Spinner /> : "Update Profile"}
            </Button>
          </div>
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

          <div className="" style={{ position: "relative", width: "100%" }}>
            <GeneralTextFieldComponent
              onClick={() => setShowLocationSuggestionsBox((pre) => !pre)}
              type="text"
              name="location"
              readOnly
              icon={<FontAwesomeIcon icon={faAngleDown} size="sm" />}
              placeholder="City, State"
              // label="Location"
            />
            <LocationSearch
              setShowLocationSuggestionsBox={setShowLocationSuggestionsBox}
              showLocationSuggestionsBox={showLocationSuggestionsBox}
              handleLocationSelect={handleLocationSelect}
            />
          </div>
          <Textarea placeholder="About you" name="description" />
        </div>
      </form>
    </FormProvider>
  );
};

export default UpdateProfile;
