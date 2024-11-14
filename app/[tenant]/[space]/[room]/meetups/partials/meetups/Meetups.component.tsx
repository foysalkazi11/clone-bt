"use client";

import {
  faCalendarDays,
  faCircleChevronRight,
  faPlus,
  faSearch,
} from "@fortawesome/pro-regular-svg-icons";
import React, { useEffect, useMemo, useState } from "react";
import styles from "./Meetups.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import ToggleCard from "@atomic/atoms/ToggleCard/toggleCard.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  faCirclePlay,
  faCalendarDays as faCalendarDaysLight,
} from "@fortawesome/pro-light-svg-icons";
import Menu, { TMenu } from "@atomic/atoms/Menu/Menu.component";
import { MeetupPanel } from "../../page";
import { useParams, useRouter } from "next/navigation";
import notification from "@atomic/atoms/Notification.component";
import { useMeetup } from "@av-meetup-react/contexts";
import { AVMeetup, AVMeetup as MeetupType } from "@av-meetup-core/types";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { MeetupButton } from "@atomic/organism/mirror/MirrorSettings.component";
import PastMeetups from "./partials/past/PastMeetups.component";
import { AVMeetupType } from "@av-meetup-core/enums";
import CurrentMeetups from "./partials/current/CurrentMeetups.component";

type MeetupProps = {
  changePanel?: (panel: MeetupPanel, meetupId?: string) => void;
};
const Meetups = ({ changePanel = () => {} }: MeetupProps) => {
  const [toggler, setToggler] = useState(true);
  const { actions, service } = useMeetup();
  const [meetups, setMeetups] = useState<MeetupType[]>([]);
  const { space } = useParams();

  const menu: TMenu[] = useMemo(
    () => [
      {
        title: "Meetup Now",
        icon: faCirclePlay,
        handler: () => changePanel("createMeetupNow"),
      },
      {
        title: "Schedule",
        icon: faCalendarDaysLight,
        handler: () => changePanel("scheduleMeetup"),
      },
    ],
    [changePanel],
  );

  const handleGetMeetups = React.useCallback(async () => {
    if (service) {
      try {
        const response = await service.getMeetups({
          spaceId: space as string,
          type: [AVMeetupType.Meeting],
        });
        //AVMeetupType.DMMeet
        setMeetups(response);
      } catch (error: any) {
        notification(
          "error",
          error?.response?.data?.message || "Error getting  meetups",
        );
      }
    }
  }, [space, service]);

  useEffect(() => {
    console.log({ meetups });
  }, [meetups]);

  const createMeetup = (meetup: AVMeetup) => {
    setMeetups((preMeetups) => [meetup, ...preMeetups]);
    console.log({ createMeetup: meetup });
  };
  const updateMeetup = (meetup: AVMeetup) => {
    setMeetups((preMeetups) =>
      preMeetups?.map((meet) =>
        meet?.id === meetup?.id ? { ...meet, ...meetup } : meet,
      ),
    );
    console.log({ updateMeetup: meetup });
  };
  const reminderMeetup = (meetup: AVMeetup) => {
    setMeetups((preMeetups) =>
      preMeetups?.map((meet) =>
        meet?.id === meetup?.id ? { ...meet, ...meetup } : meet,
      ),
    );
    console.log({ reminderMeetup: meetup });
  };

  React.useEffect(() => {
    handleGetMeetups();
  }, [handleGetMeetups]);
  React.useEffect(() => {
    if (service) {
      service?.onMeetupCreated(createMeetup);
      service?.onMeetupUpdated(updateMeetup);
      service?.onMeetupReminder(reminderMeetup);
    }
  }, [service]);

  return (
    <div className={styles.meetups}>
      <Actionbar title="Meetups">
        <div className={styles.meetupActionButtons}>
          {!toggler && <IconButton variant="outline" icon={faSearch} />}
          <Menu items={menu}>
            <IconButton variant="outline" icon={faPlus} />
          </Menu>

          {/* <IconButton variant="outline" icon={faCalendarDays} /> */}
        </div>
      </Actionbar>
      <div className={styles.meetups__content}>
        <ToggleCard
          noRoute
          toggler={toggler}
          setTogglerFunc={setToggler}
          leftToggleHeading="Scheduled"
          rightToggleHeading="Past"
          headingStyle={{
            padding: "15px 5px",
          }}
        />
        <div className={styles.meetups__items}>
          {toggler ? (
            meetups?.map((meetup) => {
              return (
                <SingleMeetup
                  key={meetup.id}
                  meetup={meetup}
                  changePanel={changePanel}
                />
              );
            })
          ) : (
            <PastMeetups />
          )}
        </div>
      </div>
    </div>
  );
};

// <CurrentMeetups />

//  meetups?.map((meetup) => {
//               return (
//                 <SingleMeetup
//                   key={meetup.id}
//                   meetup={meetup}
//                   changePanel={changePanel}
//                 />
//               );
//             })

type SingleMeetupProps = MeetupProps & { meetup: MeetupType };

const SingleMeetup = ({ meetup }: SingleMeetupProps) => {
  const { room, space } = useParams();
  const { toSpace } = useNavigation();
  const router = useRouter();
  const isRoom = room !== "room";

  const handleRedirectMirrorPage = React.useCallback(
    (mirrorId: string, spaceId: string) => {
      const mirrorRoute = toSpace(
        {
          space: spaceId || (space as string),
          page: "meetups",
          extension: ["mirror", mirrorId],
        },
        isRoom,
      );
      router.push(mirrorRoute);
    },
    [space, router, isRoom, toSpace],
  );

  return (
    <div className={styles.meetup}>
      <h3>{meetup?.title}</h3>
      <p>{meetup?.description || ""}</p>
      <span>
        {" "}
        <Icon icon={faCirclePlay} color="primary" /> Now, Today
      </span>
      <MeetupButton
        className="mt-10"
        onClick={() =>
          handleRedirectMirrorPage(meetup?.id || "", meetup?.spaceId)
        }
      />
    </div>
  );
};

type MeetupButtonProps = React.ComponentPropsWithoutRef<"button"> & {
  butText?: string;
};

// export const MeetupButton = ({
//   butText = "Join Now",
//   ...props
// }: MeetupButtonProps) => {
//   return (
//     <button {...props} className={styles.meetupButton}>
//       {butText}
//       <Icon icon={faCircleChevronRight} size={20} />
//     </button>
//   );
// };

export default Meetups;
