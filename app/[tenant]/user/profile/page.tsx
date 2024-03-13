"use client";

import React, { Fragment, useState } from "react";
import { FormProvider, SubmitHandler, useForm, useFormContext } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { faCamera } from "@fortawesome/pro-regular-svg-icons";

import Icon from "@atomic/atoms/Icon/Icon.component";
import { TabContent, TabMenu } from "@atomic/molecules/Tab/Tabmenu.component";

import Header from "@atomic/organism/Header/Header.component";

import { useMutation, useQuery } from "@apollo/client";
import { GET_USER, UPDATE_USER } from "@graphql/user.graphql";
import { UserQuery } from "@type/graphql";

import styles from "./page.module.scss";
import uploadImage from "utils/image/uploadImage";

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
  const { data } = useQuery(GET_USER, {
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
  const [updateUser] = useMutation(UPDATE_USER);

  const onUserUpdate: SubmitHandler<TUser> = async (data) => {
    let image = data.image;
    if (image instanceof File) {
      const response = await uploadImage(image, params.tenant, {
        maxWidthOrHeight: 600,
      });
      image = response?.data?.data?.file_url;
    }
    updateUser({
      variables: {
        input: {
          editableObject: {
            displayName: data.displayName,
            firstName: data.firstName,
            image,
            lastName: data.lastName,
          },
        },
      },
    });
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
                <Summary {...data?.getUserInfo!} />
              </div>
              <div className="col-8">
                <Profile onSubmit={onUserUpdate} />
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
const Profile = ({ onSubmit }: { onSubmit: SubmitHandler<TUser> }) => {
  const [tabValue, setTabValue] = useState<(typeof Menu)[number]>("About");

  const { register, handleSubmit } = useFormContext<TUser>();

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
            <fieldset className={`col-6 ${styles.profile__field}`}>
              <label>Location</label>
              <input type="text" {...register("location")} value="Role" />
            </fieldset>
            <fieldset className="col-12">
              <button type="submit" className={styles.profile__submit}>
                Update Profile
              </button>
            </fieldset>
          </form>
        </TabContent>
      </TabMenu>
    </div>
  );
};
export default UserProfile;

const DATA = [
  {
    spaceId: {
      slug: "professional",
      __typename: "SimpleSpace",
    },
    _id: "65aa22802d43b1aba66db7b3",
    slug: "Room-1",
    name: "Room 1",
    description:
      "We've combined the power of the Following feed with the For you feed so there’s one place to discover content on GitHub. There’s improved filtering so you can customize your feed exactly how you like it, and a shiny new visual design. ✨",
    __typename: "SpaceRoomPopulated",
  },
  {
    spaceId: {
      slug: "professional",
      __typename: "SimpleSpace",
    },
    _id: "65aa22cc2d43b1aba66db7be",
    slug: "Room-2",
    name: "Room 2",
    description:
      "We've combined the power of the Following feed with the For you feed so there’s one place to discover content on GitHub. There’s improved filtering so you can customize your feed exactly how you like it, and a shiny new visual design. ✨",
    __typename: "SpaceRoomPopulated",
  },
  {
    spaceId: {
      slug: "educational-group",
      __typename: "SimpleSpace",
    },
    _id: "65b0adb59ff2225e36eadc60",
    slug: "new-era",
    name: "New Era",
    description: "This is a sample",
    __typename: "SpaceRoomPopulated",
  },
  {
    spaceId: {
      slug: "educational-group",
      __typename: "SimpleSpace",
    },
    _id: "65b0af4e812e568be66a70e1",
    slug: "ice-domain",
    name: "Ice Domain",
    description: "This is a sample Description of a Space Room",
    __typename: "SpaceRoomPopulated",
  },
  {
    spaceId: {
      slug: "potential-individual",
      __typename: "SimpleSpace",
    },
    _id: "65b0afc3812e568be66a70e8",
    slug: "waterfalls-expert",
    name: "Waterfalls Expert",
    description: "This is a sample Description of a Space Room",
    __typename: "SpaceRoomPopulated",
  },
  {
    spaceId: {
      slug: "potential-individual",
      __typename: "SimpleSpace",
    },
    _id: "65b0afe7812e568be66a70ee",
    slug: "around-the-peak",
    name: "Around The Peak",
    description: "This is a sample Description of a Space Room",
    __typename: "SpaceRoomPopulated",
  },
];
