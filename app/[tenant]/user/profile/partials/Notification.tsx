import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";
import { TabContent } from "@atomic/ui/menu/toggle/Tabmenu.component";
import {
  FlowEnum,
  RingtonesQuery,
  SoundSettingsFragment,
  SoundTypeEnum,
  StreamControlSettingInput,
  StreamControlTypeEnum,
  ThreadFlowFragment,
  UserNotificationSettingQuery,
} from "@type/graphql";
import React, { useEffect, useRef, useState } from "react";

import styles from "../page.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faBell,
  faClock,
  faMusic,
  faPaperPlane,
  faSpeaker,
  faVolume,
} from "@fortawesome/pro-regular-svg-icons";
import Togglebutton from "@atomic/atoms/Forms/togglebutton/Toggle.component";
import {
  faComputerSpeaker,
  faSpeakers,
} from "@fortawesome/pro-light-svg-icons";
import Timepicker from "@atomic/atoms/Forms/datepicker/Timepicker.component";
import { useMutation, useQuery } from "@apollo/client";
import {
  GET_RINGTONES,
  GET_USER_NOTIFICATION_SETTINGS,
  SET_SOUND_SETTINGS,
  SET_STREAM_FLOW,
} from "@graphql/user.graphql";
import { useSpace } from "context/Space.context";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";

interface NotificationProps {
  tabValue: string;
}
const NotificationTab = (props: NotificationProps) => {
  const { tabValue } = props;
  const [playing, setPlaying] = useState<HTMLAudioElement>();
  const { data } = useQuery(GET_USER_NOTIFICATION_SETTINGS);
  const { data: ringtoneData } = useQuery(GET_RINGTONES);

  if (!data?.getControlSetting) return null;
  const {
    streamControlSetting: flow,
    soundControlSettings: sound,
    notificationControlSetting: notification,
    quietHours,
  } = data.getControlSetting || {};

  const ringtones = ringtoneData?.getAllNotificationsSounds!;
  return (
    <TabContent id="Notification" value={tabValue} className="mt-12">
      <section className="mt-12">
        <h3 className={styles.notification__title}>
          <Icon icon={faBell} size={20} /> Notification Center
        </h3>
        <ul className={styles.notification__center}>
          <NotificationSetting
            keyName="activityUpdates"
            title="Activity Updates"
            checked={notification.activityUpdates!}
          />
          <NotificationSetting
            keyName="systemAlerts"
            title="System Alerts"
            checked={notification.systemAlerts!}
          />
          <NotificationSetting
            keyName="remainders"
            title="Reminders"
            checked={notification.remainders!}
          />
          <NotificationSetting
            keyName="promotional"
            title="Promotional"
            checked={notification.promotional!}
          />
        </ul>
      </section>
      <section className="mt-12">
        <h3 className={styles.notification__title}>
          <Icon icon={faPaperPlane} size={20} /> Post Settings
        </h3>
        <table className={styles.notification}>
          <thead>
            <tr>
              <th>Spaces</th>
              <th>Feed Flow</th>
              <th>Push</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            <PostSetting
              title="Streams"
              type={StreamControlTypeEnum.Streams}
              values={flow.streams}
            />
            <PostSetting
              title="Comments"
              type={StreamControlTypeEnum.Comments}
              values={flow.comments}
            />
            <PostSetting
              title="Meetups"
              type={StreamControlTypeEnum.Meetups}
              values={flow.meetups}
            />
          </tbody>
        </table>
      </section>
      <section className="mt-12">
        <h3 className={styles.notification__title}>
          <Icon icon={faMusic} size={20} /> Sound Settings
        </h3>
        <ul className={styles.volumes}>
          <SoundControl
            title="Direct Messages"
            type={SoundTypeEnum.DirectMessage}
            ringtones={ringtones}
            values={sound.direct_message!}
            playingState={[playing, setPlaying]}
          />
          <SoundControl
            title="Direct Meets"
            type={SoundTypeEnum.DirectMeet}
            ringtones={ringtones}
            values={sound.direct_meet!}
            playingState={[playing, setPlaying]}
          />
          <SoundControl
            title="MeetNow"
            type={SoundTypeEnum.MeetNow}
            ringtones={ringtones}
            values={sound.meet_now!}
            playingState={[playing, setPlaying]}
          />
          <SoundControl
            title="Meetings"
            type={SoundTypeEnum.Meetings}
            ringtones={ringtones}
            values={sound.meetings!}
            playingState={[playing, setPlaying]}
          />
          <QuietHours values={quietHours} />
        </ul>
      </section>
    </TabContent>
  );
};
export default NotificationTab;

interface NotificationSettingProps {
  keyName: string;
  title: string;
  checked: boolean;
}
const NotificationSetting = (props: NotificationSettingProps) => {
  const { keyName, title, checked } = props;

  const [setSoundSettings] = useMutation(SET_SOUND_SETTINGS);
  const onChangeSettings = (key: string, checked: boolean) => {
    setSoundSettings({
      variables: {
        input: {
          notificationCentre: {
            [key]: checked,
          },
        },
      },
    });
  };
  return (
    <li>
      <span>{title}</span>
      <Togglebutton
        size={36}
        defaultChecked={checked}
        onChange={(e) => onChangeSettings(keyName, e.target.checked!)}
      />
    </li>
  );
};

interface PostSettingProps {
  title: string;
  type: StreamControlTypeEnum;
  values: ThreadFlowFragment;
}
const PostSetting = (props: PostSettingProps) => {
  const { title, type, values } = props;

  const { id } = useSpace();
  const [setPostSettings] = useMutation(SET_STREAM_FLOW);
  const onChangeSettings = (
    key: "feedFlow" | "email" | "notification",
    value: FlowEnum,
  ) => {
    setPostSettings({
      variables: {
        input: {
          spaceId: id,
          streamControlType: type,
          settings: {
            [type.toLowerCase()]: {
              email: values.email,
              feedFlow: values.feedFlow,
              notification: values.notification,
              [key]: value,
            },
          },
        },
      },
    });
  };
  return (
    <tr>
      <td>{title}</td>
      <td>
        <Dropdown
          options={FLOW_OPTIONS}
          defaultValue={values.feedFlow}
          onChange={(e) =>
            onChangeSettings("feedFlow", e.target.value as FlowEnum)
          }
        />
      </td>
      <td>
        <Dropdown
          options={FLOW_OPTIONS}
          defaultValue={values.notification}
          onChange={(e) =>
            onChangeSettings("notification", e.target.value as FlowEnum)
          }
        />
      </td>
      <td>
        <Dropdown
          options={FLOW_OPTIONS}
          defaultValue={values.email}
          onChange={(e) =>
            onChangeSettings("email", e.target.value as FlowEnum)
          }
        />
      </td>
    </tr>
  );
};

interface SoundControlProps {
  title: string;
  type: SoundTypeEnum;
  values: SoundSettingsFragment;
  ringtones: RingtonesQuery["getAllNotificationsSounds"];
  playingState: [
    HTMLAudioElement | undefined,
    Dispatch<HTMLAudioElement | undefined>,
  ];
}
const SoundControl = (props: SoundControlProps) => {
  const { title, type, ringtones, values, playingState } = props;
  const [playing, setPlaying] = playingState;
  const [volume, setVolume] = useState(0);
  const [isMute, setIsMute] = useState(false);
  const [ringtone, setRingtone] = useState("");

  const [setSoundSettings] = useMutation(SET_SOUND_SETTINGS);

  useEffect(() => {
    setVolume(values.soundPercentage!);
    setIsMute(values.isTurnedOn!);
    setRingtone(values.sound?._id!);
    if (values.sound?.url) {
      setPlaying(new Audio(values.sound?.url));
    }
  }, [setPlaying, values]);

  // useEffect(() => {
  //   if (!playing) return;
  //   playing.play();
  // }, [playing]);

  const onVolumeChange = (e: any) => {
    setPlaying((prev) => {
      prev?.pause();
      const audio = new Audio(values.sound?.url);
      audio.volume = e.target.valueAsNumber / 100;
      audio.play();
      return audio;
    });
    setVolume(e.target.valueAsNumber);
    onChange("soundPercentage", e.target.valueAsNumber);
  };

  const onChange = (
    key: "sound" | "soundPercentage" | "isTurnedOn",
    value: any,
  ) => {
    setSoundSettings({
      variables: {
        input: {
          soundControl: {
            soundControlType: type,
            settings: {
              [type.toLowerCase()]: {
                sound: values.sound?._id,
                soundPercentage: values.soundPercentage,
                isTurnedOn: values.isTurnedOn,
                [key]: value,
              },
            },
          },
        },
      },
    });
  };
  return (
    <li className={styles.volumes__item}>
      <div className={styles.volumes__sound}>
        <header>
          <h6>
            <Icon icon={faVolume} size={16} className="mr-2" />
            {title}
          </h6>
          <Togglebutton
            size={36}
            label="Mute"
            checked={isMute}
            onChange={(e) => {
              setIsMute(e.target.checked);
              onChange("isTurnedOn", e.target.checked);
            }}
          />
        </header>
        <input
          type="range"
          min={0}
          className={styles.volumes__amount}
          max={100}
          step="1"
          value={volume}
          onChange={onVolumeChange}
        />
      </div>
      <div>
        <Dropdown
          options={
            ringtones?.map((r) => ({ id: r.soundName, value: r._id })) || []
          }
          value={ringtone}
          onChange={(e) => {
            const ringtone = ringtones?.find((r) => r._id === e.target.value);
            if (!ringtone) return;

            const audio = new Audio(ringtone.url);
            onChange("sound", e.target.value);
            setRingtone(e.target.value);
            setPlaying((prevAudio) => {
              prevAudio?.pause();
              audio.play();
              return audio;
            });
          }}
        />
      </div>
    </li>
  );
};

interface QuietHoursProps {
  values: UserNotificationSettingQuery["getControlSetting"]["quietHours"];
}
const QuietHours = ({ values }: QuietHoursProps) => {
  const [setQuietHours] = useMutation(SET_SOUND_SETTINGS);
  const onChangeHours = (key: "from" | "to", value: string) => {
    setQuietHours({
      variables: {
        input: {
          quietHours: {
            [key]: value,
          },
        },
      },
    });
  };
  return (
    <div className={styles.quiet}>
      <header>
        <h5>
          <Icon icon={faClock} size={20} /> Quiet Hours
        </h5>
        <Togglebutton size={36} />
      </header>
      <div className={styles.quiet__fieldset}>
        <Textfield
          className={styles.quiet__field}
          type="time"
          label="From"
          defaultValue={values?.from}
          onChange={(e) => onChangeHours("from", e.target.value)}
        />
        <Textfield
          className={styles.quiet__field}
          type="time"
          label="To"
          defaultValue={values?.to}
          onChange={(e) => onChangeHours("to", e.target.value)}
        />
      </div>
    </div>
  );
};

const FLOW_OPTIONS: Option[] = [
  { value: FlowEnum.AllThreads, id: "All threads" },
  { value: FlowEnum.MyThreads, id: "My threads" },
  { value: FlowEnum.RepliedTo, id: "Replied To" },
  { value: FlowEnum.MentionMe, id: "@Me" },
  { value: FlowEnum.None, id: "None" },
];
