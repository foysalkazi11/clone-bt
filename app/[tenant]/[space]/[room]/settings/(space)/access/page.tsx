"use client";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import React, { use } from "react";
import { EMPTY_PARAMS_PROMISE } from "utils/emptyParamsPromise";
import styles from "./page.module.scss";
import {
  EDIT_SPACE,
  EDIT_SPACE_HUB_SETTINGS,
  GET_SPACE_HUB_SETTINGS,
} from "@graphql/space.graphql";
import { useMutation, useQuery } from "@apollo/client";
import { useSpaceDispatch } from "context/Space.context";
import {
  CreateEditSpace,
  SpaceAccessEnum,
  SpaceHubSettingInput,
  TenantRoleType,
} from "@type/graphql";
import { useRouter } from "next/navigation";
import { faLockKeyhole } from "@fortawesome/pro-light-svg-icons";
import Access from "./partials/access/Access.component";
import Visibility from "./partials/visibility/Visibility.component";
import ParticipantAccess from "./partials/participantAccess/ParticipantAccess.component";
import Button from "@atomic/ui/button/default/Button.component";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { z } from "zod";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import notification from "library/notification";
import useAccessLink from "hooks/interface/useAccessLink";
import SettingPageWrapper from "@atomic/organism/Wrapper/SettingPageWrapper.component";

const accessSchema = z.object({
  // name: z.string().trim().min(1, { message: "Required" }),
  spaceAccess: z.nativeEnum(SpaceAccessEnum),
  link: z.string(),
  embeddedCode: z.string(),
  enablingAddingMembers: z.boolean(),
  participantAccess: z.object({
    creatingRoom: z.nativeEnum(TenantRoleType),
    publishingPosts: z.nativeEnum(TenantRoleType),
    libraryCollection: z.nativeEnum(TenantRoleType),
    invitingParticipants: z.nativeEnum(TenantRoleType),
    creatingMeetups: z.nativeEnum(TenantRoleType),
    app: z.nativeEnum(TenantRoleType),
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
  enablingAddingMembers: true,
  participantAccess: {
    creatingRoom: TenantRoleType.User,
    publishingPosts: TenantRoleType.User,
    libraryCollection: TenantRoleType.User,
    invitingParticipants: TenantRoleType.User,
    creatingMeetups: TenantRoleType.User,
    app: TenantRoleType.User,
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
const SpaceAccess = (props: AppPageProps) => {
  const params = use(props.params ?? EMPTY_PARAMS_PROMISE);
  const { space, room, meetup } = params;
  const isRoom = room !== "room";
  const isMeetup = meetup ? meetup !== "meetup" : false;

  const dispatch = useSpaceDispatch();
  const { shareLink, embedLink } = useAccessLink(params);

  const spaceSettingsInput = React.useMemo(() => {
    let input: SpaceHubSettingInput = { spaceId: space };
    if (isRoom) {
      input = { ...input, roomId: room };
    }
    if (isMeetup) {
      input = { ...input, meetId: meetup };
    }
    return input;
  }, [space, room, meetup, isRoom, isMeetup]);

  const { data: spaceSettingsData } = useQuery(GET_SPACE_HUB_SETTINGS, {
    variables: { input: spaceSettingsInput },
    onCompleted: (data) => {
      const settings = data.getASpaceHubSetting.settings;

      methods.reset({
        link: shareLink,
        embeddedCode: embedLink,
        spaceAccess: settings.spaceAccess!,
        enablingAddingMembers: settings.enablingAddingMembers!,
        participantAccess: {
          creatingRoom: settings.participantAccess?.creatingRoom!,
          publishingPosts: settings.participantAccess?.publishingPosts!,
          libraryCollection: settings.participantAccess?.libraryCollection!,
          invitingParticipants:
            settings.participantAccess?.invitingParticipants!,
          creatingMeetups: settings.participantAccess?.creatingMeetups!,
          app: settings.participantAccess?.app!,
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
            <fieldset className="flex justify-center mt-10">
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
