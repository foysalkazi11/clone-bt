import React, { useEffect, useState } from "react";
import styles from "./MeetingDetails.module.scss";
import {
  GetAScheduleMeetupDetailsViewQuery,
  MeetingJoinStatusEnum,
} from "@type/graphql";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import {
  faCalendarDays,
  faCalendarPlus,
  faMinus,
  faPlus,
} from "@fortawesome/pro-light-svg-icons";
import Button from "@atomic/ui/button/default/Button.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import { useMutation, useQuery } from "@apollo/client";
import {
  SENT_MEET_ADMIN_MESSAGE,
  UPDATE_USER_MEETING_JOIN_STATUS,
} from "@graphql/meetup.graphql";
import notification from "library/notification";
import { useUser } from "context/Auth.context";
import { useParams } from "next/navigation";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { formatEventTime } from "utils/date/calculateTimeDuration";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { faCalendarCirclePlus } from "@fortawesome/pro-regular-svg-icons";
import generateTextMessage from "@atomic/molecules/Editor/Message/utils/generateTextMessage";
type meetupDetailsViewProps = {
  meeting: GetAScheduleMeetupDetailsViewQuery["getAMeetInfo"];
};

const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const MeetingDetails = ({ meeting }: meetupDetailsViewProps) => {
  const [isAddNote, setIsAddNote] = useState(false);
  const [note, setNote] = useState("");
  //   const meetingJoinStatus = meeting?.scheduleMeetMembers?.[0].meetingJoinStatus;
  const [meetupJoinStatus, setMeetupJoinStatus] =
    useState<MeetingJoinStatusEnum>(MeetingJoinStatusEnum.Waiting);
  const { email } = useUser();
  const params = useParams();
  const [sentMeetNoteToAdmin, { loading }] = useMutation(
    SENT_MEET_ADMIN_MESSAGE,
  );

  const handleSentNoteToAdmin = async (note: string) => {
    try {
      await sentMeetNoteToAdmin({
        variables: {
          input: {
            meetId: meeting?.meetId || "",
            content: JSON.stringify(generateTextMessage(note)),
            plainContent: note,
          },
        },
      });

      notification("success", "Sent Meeting Note to Admin");
      setNote("");
      setIsAddNote(false);
    } catch (error) {
      notification("error", "Failed to Send Meeting Note to Admin");
    }
  };
  //   const {
  //     _id,
  //     meetId,
  //     scheduleMeetMembers,
  //     scheduleMemberAcceptanceChart,
  //     scheduleMessageSetting,
  //     name,
  //     description,
  //     createdBy,
  //   } = meeting;

  const meetupDateAndTime = React.useMemo(
    () =>
      meeting?.scheduleMessageSetting?.date
        ? formatEventTime(
            `${meeting?.scheduleMessageSetting?.date}`,
            "",
            parseInt(meeting?.scheduleMessageSetting?.duration || "0"),
            meeting?.scheduleMessageSetting?.durationUnit || "Minutes", // Default to "Minutes"
          )
        : { time: "", duration: "" },
    [
      meeting?.scheduleMessageSetting?.date,
      meeting?.scheduleMessageSetting?.duration,
      meeting?.scheduleMessageSetting?.durationUnit,
    ],
  );

  const [updateScheduleMeetingStatus, { loading: updateStatusLoading }] =
    useMutation(UPDATE_USER_MEETING_JOIN_STATUS);

  const toggleNode = () => {
    setIsAddNote((pre) => !pre);
  };

  const handleUpdateMeetupJoinStatus = async (
    joinStatus: MeetingJoinStatusEnum,
    meetId: string = "",
  ) => {
    setMeetupJoinStatus(joinStatus);
    if (meetId) {
      handleUpdateScheduleMeetingStatus(meetId, joinStatus);
      setIsAddNote(false);
    }
  };

  const handleUpdateScheduleMeetingStatus = async (
    meetId: string,
    joinStatus: MeetingJoinStatusEnum,
  ) => {
    if (!meetId || !joinStatus)
      return notification("error", "Not Found Meetup for update status");
    try {
      await updateScheduleMeetingStatus({
        variables: {
          input: {
            meetId,
            joinStatus,
            tenantId: (params?.tenant as string) || "",
            email,
          },
        },
      });
      //    setIsMeetupStatusUpdated(true);
    } catch (error) {
      notification("error", "Failed to update meeting status");
    }
  };

  useEffect(() => {
    if (meeting?.scheduleMeetMembers?.[0]?.meetingJoinStatus) {
      handleUpdateMeetupJoinStatus(
        meeting?.scheduleMeetMembers[0].meetingJoinStatus,
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [meeting?.scheduleMeetMembers]);

  return (
    <div className={styles.meetingDetailsViewContainer}>
      <div className={styles.meetingDetailsViewContainer__responseBox}>
        <div
          className={styles.meetingDetailsViewContainer__responseBox__leftSide}
        >
          <button
            className={`${styles.meetingDetailsViewContainer__responseBox__button} ${meetupJoinStatus === MeetingJoinStatusEnum.Yes ? styles["meetingDetailsViewContainer__responseBox--buttonActive"] : ""}`}
            onClick={() =>
              handleUpdateMeetupJoinStatus(
                MeetingJoinStatusEnum.Yes,
                meeting?.meetId || "",
              )
            }
          >
            Yes
          </button>
          <button
            className={`${styles.meetingDetailsViewContainer__responseBox__button} ${meetupJoinStatus === MeetingJoinStatusEnum.Maybe ? styles["meetingDetailsViewContainer__responseBox--buttonActive"] : ""}`}
            onClick={() =>
              handleUpdateMeetupJoinStatus(
                MeetingJoinStatusEnum.Maybe,
                meeting?.meetId || "",
              )
            }
          >
            Maybe
          </button>
          <button
            className={`${styles.meetingDetailsViewContainer__responseBox__button} ${meetupJoinStatus === MeetingJoinStatusEnum.No ? styles["meetingDetailsViewContainer__responseBox--buttonActive"] : ""}`}
            onClick={() =>
              handleUpdateMeetupJoinStatus(
                MeetingJoinStatusEnum.No,
                meeting?.meetId || "",
              )
            }
          >
            No
          </button>
          <div className="flex items-center gap-2 ">
            <IconButton
              onClick={toggleNode}
              icon={isAddNote ? faMinus : faPlus}
              size={24}
              variant="primary"
            />
            <span
              className={styles.meetingDetailsViewContainer__responseBox__title}
            >
              Add Note
            </span>
          </div>
        </div>
        <button
          className={`${styles.meetingDetailsViewContainer__responseBox__button} `}
          //   onClick={() =>
          //     handleUpdateMeetupJoinStatus(MeetingJoinStatusEnum.No, meetId || "")
          //   }
        >
          <Icon icon={faCalendarCirclePlus} color="primary" />
        </button>
      </div>

      {isAddNote ? (
        <div className={styles.meetingDetailsViewContainer__noteContainer}>
          <Textarea
            label="Add Note"
            value={note}
            onChange={(e) => setNote(e?.target?.value)}
          />

          <div className="flex items-center justify-center gap-5 mt-5">
            <Button
              variant="text"
              butSize="sm"
              color="default"
              onClick={toggleNode}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              butSize="sm"
              onClick={() => handleSentNoteToAdmin(note)}
              disabled={loading}
            >
              <span>{loading ? <Spinner /> : "Send"}</span>
            </Button>
          </div>
        </div>
      ) : null}
      <BorderBox title="Meetup Name">
        <p>{meeting?.name || ""}</p>
      </BorderBox>
      <BorderBox title="Description">
        <p>{meeting?.description || ""}</p>
      </BorderBox>

      <BorderBox title="Date">
        <div className="flex items-center gap-2">
          <Icon icon={faCalendarDays} size={16} color="primary" />
          <span>
            {`${meetupDateAndTime?.time} ${meetupDateAndTime?.duration}`}
          </span>
        </div>
      </BorderBox>

      <BorderBox title="Reoccurring">
        <div className="flex items-center gap-2">
          <span>{`${meeting?.scheduleMessageSetting?.recurring || ""} ${meeting?.scheduleMessageSetting?.weekdays?.length ? `(${meeting?.scheduleMessageSetting?.weekdays?.map((day) => day?.replace("day", "")).join(", ")})` : ""}`}</span>
        </div>
      </BorderBox>

      <BorderBox title="Scheduled By">
        <div className="flex items-center gap-2">
          <Avatar src={meeting?.createdBy?.image} size={30} />
          <span>{`${meeting?.createdBy?.displayName || `${meeting?.createdBy?.firstName} ${meeting?.createdBy?.lastName}`}`}</span>
        </div>
      </BorderBox>
    </div>
  );
};

export default MeetingDetails;

// ... existing code ...

type BorderBox = {
  title?: string;
  children?: React.ReactNode;
};

const BorderBox = ({ title, children }: BorderBox) => {
  return (
    <fieldset className={styles.borderBoxContainer}>
      <legend>{title}</legend>
      {children}
    </fieldset>
  );
};
