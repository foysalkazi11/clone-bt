"use client";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import React, { Fragment } from "react";
import styles from "./page.module.scss";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import routes from "routes";
import {
  EDIT_SPACE,
  EDIT_SPACE_HUB_SETTINGS,
  GET_SPACE_BY_ID,
  GET_SPACE_HUB_SETTINGS,
} from "@graphql/space.graphql";
import { useApolloClient, useMutation, useQuery } from "@apollo/client";
import { useSpace, useSpaceDispatch } from "context/Space.context";
import {
  CreateEditSpace,
  SpaceAccessEnum,
  SpaceHubSettingInput,
  SpaceType,
  TenantRoleType,
} from "@type/graphql";
import { useRouter } from "next/navigation";
import SettingPageWrapper from "../../../SettingPageWrapper";
import { faLockKeyhole } from "@fortawesome/pro-light-svg-icons";
import Access from "./partials/access/Access.component";
import Visibility from "./partials/visibility/Visibility.component";
import ParticipantAccess from "./partials/participantAccess/ParticipantAccess.component";
import Button from "@atomic/atoms/Button/Button.component";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { z } from "zod";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import notification from "@atomic/atoms/Notification.component";

const accessSchema = z.object({
  // name: z.string().trim().min(1, { message: "Required" }),
  spaceAccess: z.nativeEnum(SpaceAccessEnum),
  link: z.string(),
  embeddedCode: z.string(),
  participantAccess: z.object({
    creatingRoom: z.nativeEnum(TenantRoleType),
    publishingPosts: z.nativeEnum(TenantRoleType),
    libraryCollection: z.nativeEnum(TenantRoleType),
    invitingParticipants: z.nativeEnum(TenantRoleType),
    creatingMeetups: z.nativeEnum(TenantRoleType),
  }),
  profileVisibility: z.object({
    isTurnedOn: z.boolean(),
    latestPostAndContent: z.boolean(),
    directMessage: z.boolean(),
    directMeet: z.boolean(),
    location: z.boolean(),
  }),
});
type TAccess = z.infer<typeof accessSchema>;
let accessDefault: TAccess = {
  spaceAccess: SpaceAccessEnum.Public,
  link: "",
  embeddedCode: "",
  participantAccess: {
    creatingRoom: TenantRoleType.User,
    publishingPosts: TenantRoleType.User,
    libraryCollection: TenantRoleType.User,
    invitingParticipants: TenantRoleType.User,
    creatingMeetups: TenantRoleType.User,
  },
  profileVisibility: {
    isTurnedOn: true,
    latestPostAndContent: true,
    directMessage: true,
    directMeet: true,
    location: true,
  },
};

interface SpaceAccessProps {
  params: Params;
}
const SpaceAccess = ({ params }: PageProps) => {
  const { space } = params;
  const dispatch = useSpaceDispatch();
  const { shareLink, embedLink } = getAccess(params);
  let input: SpaceHubSettingInput = { spaceId: space };
  const { data: spaceSettingsData } = useQuery(GET_SPACE_HUB_SETTINGS, {
    variables: { input },
    onCompleted: (data) => {
      const settings = data.getASpaceHubSetting.settings;
      methods.reset({
        link: settings.link || shareLink,
        embeddedCode: settings.embeddedCode || embedLink,
        spaceAccess: settings.spaceAccess!,
        participantAccess: {
          creatingRoom: settings.participantAccess?.creatingRoom!,
          publishingPosts: settings.participantAccess?.publishingPosts!,
          libraryCollection: settings.participantAccess?.libraryCollection!,
          invitingParticipants:
            settings.participantAccess?.invitingParticipants!,
          creatingMeetups: settings.participantAccess?.creatingMeetups!,
        },
        profileVisibility: {
          isTurnedOn: settings.profileVisibility?.isTurnedOn!,
          latestPostAndContent:
            settings.profileVisibility?.latestPostAndContent!,
          directMessage: settings.profileVisibility?.directMessage!,
          directMeet: settings.profileVisibility?.directMeet!,
          location: settings.profileVisibility?.location!,
        },
      });
    },
  });

  const [editSpaceHubSettings, { loading }] = useMutation(
    EDIT_SPACE_HUB_SETTINGS,
  );

  const methods = useForm({
    defaultValues: accessDefault,
    resolver: zodResolver(accessSchema),
  });

  const router = useRouter();
  const [changeSettings] = useMutation(EDIT_SPACE, {
    onCompleted() {
      router.refresh();
    },
  });

  const onAccessChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
    key: keyof CreateEditSpace,
  ) => {
    dispatch({
      type: "SET_SPACE",
      payload: {
        ...params?.space,
        [key]: e.target.checked,
      },
    });
    await changeSettings({
      variables: {
        data: {
          editId: params.space,
          editableObject: {
            [key]: e.target.checked,
          },
        },
      },
    });
  };

  const onSubmit = async (data: TAccess) => {
    try {
      await editSpaceHubSettings({
        variables: {
          input: {
            editId: spaceSettingsData?.getASpaceHubSetting._id || "",
            createEditHubSetting: data,
          },
        },
      });
      notification("success", "Settings Updated Successfully");
    } catch (error) {
      notification("error", "Error Updating Settings");
    }
  };

  return (
    <SpaceWrapper>
      <SettingPageWrapper
        headerProps={{
          middleIcon: faLockKeyhole,
          middleText: "Access",
        }}
      >
        {/* <Actionbar title="Access" /> */}
        <FormProvider {...methods}>
          <form onSubmit={methods.handleSubmit(onSubmit)}>
            <div className={styles.accessContainer}>
              <div>
                <Access />
                <Visibility />
              </div>
              <ParticipantAccess />
            </div>
            <fieldset className="flex jc-center mt-40">
              <Button
                variant="contained"
                color="secondary"
                type="submit"
                butSize="lg"
              >
                {loading ? <Spinner /> : "Save"}
              </Button>
            </fieldset>
          </form>
        </FormProvider>
      </SettingPageWrapper>
    </SpaceWrapper>
  );
};

const getAccess = (params: Params) => {
  const { tenant, spaceType, space } = params;
  const SPACE_LINK = `${process.env.NEXT_PUBLIC_HOSTING_DOMAIN}/${tenant}/${space}/${routes.library.meetups}`;
  const SPACE_EMBED = `<iframe src="${process.env.NEXT_PUBLIC_HOSTING_DOMAIN}/${tenant}/${space}" width="100%" height="100%" />`;
  return { shareLink: SPACE_LINK, embedLink: SPACE_EMBED };
};

export default SpaceAccess;

{
  /* <h3 className={styles.access__title}>Configure Space Access</h3>
          <fieldset className={styles.access__checkbox}>
            <Checkbox
              checked={space?.isEnabledJoin!}
              onChange={(e) => onAccessChange(e, "isEnabledJoin")}
            />
            Enable Join
          </fieldset>
          <fieldset className={styles.access__checkbox}>
            <Checkbox
              checked={space?.isPublishedToDiscovery!}
              onChange={(e) => onAccessChange(e, "isPublishedToDiscovery")}
            />
            Publish to Discovery
          </fieldset>
          <fieldset className={styles.visibility}>
            <legend>Access to</legend>
            <ul className={styles.visibility__options}>
              <li>All</li>
              <li>Members Only</li>
            </ul>
          </fieldset>
          <fieldset className={styles.field}>
            <label htmlFor="link">Link</label>
            <div className={styles.field__input}>
              <input id="link" type="text" value={shareLink} />
              <button onClick={() => navigator.clipboard.writeText(shareLink)}>
                Copy
              </button>
            </div>
          </fieldset>
          <fieldset className={styles.field}>
            <label htmlFor="link">Embed Code</label>
            <div className={styles.field__input}>
              <input id="link" type="text" value={embedLink} />
              <button onClick={() => navigator.clipboard.writeText(embedLink)}>
                Copy
              </button>
            </div>
          </fieldset> */
}
