"usa client";
import React, { useCallback, useEffect, useRef } from "react";
import styles from "./Mirror.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGear, faPlay } from "@fortawesome/pro-solid-svg-icons";
import Combobox from "@atomic/atoms/Forms/combobox/Combobox.component";
import { z } from "zod";
import { FormProvider, useForm, useFormContext } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { useParams, useRouter } from "next/navigation";
import {
  IconDefinition,
  faCircleChevronRight,
} from "@fortawesome/pro-regular-svg-icons";
import { useMeetup, usePreview } from "@av-meetup-react/contexts";
import {
  useAudioInputDevices,
  useVideoInputDevices,
  useAudioOutputDevices,
} from "@av-meetup-react/hooks";
import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import Wave from "./partials/wave/Wave.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";

type setting = "camera" | "microphone" | "speaker";
const settingsSchema = z.object({
  camera: z.string(),
  microphone: z.string(),
  speaker: z.string(),
});
type TSettings = z.infer<typeof settingsSchema>;
const defaultSettings: TSettings = {
  camera: "",
  microphone: "",
  speaker: "",
};

type MirrorSettingsProps = {
  joinNow?: () => void;
};

const MirrorSettings = ({ joinNow = () => {} }: MirrorSettingsProps) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { videoInputDevices } = useVideoInputDevices();
  const { audioInputDevices } = useAudioInputDevices();
  const { audioOutputDevices } = useAudioOutputDevices();
  const { state, actions } = usePreview();
  const { room, meetup } = useParams();
  const navigate = useNavigation();
  const isRoom = room !== "room";
  const isMeetup = meetup ? meetup !== "meetup" : false;

  // console.log("meetup mirror..........");
  // console.log({
  //   isMicrophoneEnabled: state.isMicrophoneEnabled,
  //   isCameraEnabled: state.isCameraEnabled,
  //   isScreenShareEnabled: state.isScreenShared,
  //   localParticipant: state.localParticipant,
  //   remoteParticipant: state.remoteParticipant,
  // });

  const [selectedVideoDevice, setSelectedVideoDevice] = React.useState<
    string | undefined
  >(state.activeDeviceMap.camera || "");
  const [selectedAudioDevice, setSelectedAudioDevice] = React.useState<
    string | undefined
  >(state.activeDeviceMap.microphone || "");

  const [selectedSpeakerDevice, setSelectedSpeakerDevice] = React.useState<
    string | undefined
  >(state.activeDeviceMap.speaker || "");

  useEffect(() => {
    if (audioRef.current) {
      if (state.activeDeviceMap.speaker) {
        audioRef.current.setSinkId(state.activeDeviceMap.speaker);
      }
    }
  }, [state.activeDeviceMap.speaker]);

  const handleCameraChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const deviceId = event.target.value;
    setSelectedVideoDevice(deviceId);
    actions.switchCameraDevice(deviceId);
  };

  const handleMicrophoneChange = (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    const deviceId = event.target.value;
    setSelectedAudioDevice(deviceId);
    actions.switchMicrophoneDevice(deviceId);
  };
  const handleSpeakerChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const deviceId = event.target.value;
    setSelectedSpeakerDevice(deviceId);
    actions.switchSpeakerDevice(deviceId); // change microphone to speaker device
  };

  const checkSpeakerStart = useCallback(() => {
    if (audioRef.current && audioRef.current.paused) {
      audioRef.current.play();
    }
  }, []);

  const checkSpeakerStop = useCallback(() => {
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
    }
  }, []);

  const router = useRouter();
  const methods = useForm({
    defaultValues: defaultSettings,
    resolver: zodResolver(settingsSchema),
  });

  const onSubmit = (data: TSettings) => {
    router.push("meetups/234234/stream");
  };

  const handleJoinMeet = async () => {
    // await actions.joinMeeting((space as string) || "");
    const streamRoute = navigate.toSpace(
      {
        page: routes.library_meetup.stream,
      },
      isRoom,
      isMeetup,
    );
    router.push(streamRoute);
  };

  return (
    <div
      className={styles.mirrorSettingsContainer}
      // onSubmit={methods.handleSubmit(onSubmit)}
    >
      {/* <MeetupButton butText="Enter Meetup" onClick={joinNow} /> */}
      <div className={styles.mirrorSettingsContainer__singleSetting}>
        <FontAwesomeIcon color={"var(--foreground)"} icon={faGear} />
        <Dropdown
          className={styles.mirrorSettingsContainer__dropdown}
          options={videoInputDevices.map((device) => ({
            id: device.label || `Camera ${device.deviceId}`,
            value: device.deviceId,
          }))}
          onChange={handleCameraChange}
          value={selectedVideoDevice || ""}
          label="Select Camera"
          showPlaceholderLabel={false}
        />

        <div className={styles.mirrorSettingsContainer__singleSetting__checker}>
          <div style={{ width: "2.2500rem" }}></div>
        </div>
      </div>

      <div className={styles.mirrorSettingsContainer__singleSetting}>
        <FontAwesomeIcon color={"var(--foreground)"} icon={faGear} />
        <Dropdown
          className={styles.mirrorSettingsContainer__dropdown}
          options={audioInputDevices.map((device) => ({
            id: device.label || `Camera ${device.deviceId}`,
            value: device.deviceId,
          }))}
          onChange={handleMicrophoneChange}
          value={selectedAudioDevice || ""}
          label="Select Microphone"
          showPlaceholderLabel={false}
        />

        <div className={styles.mirrorSettingsContainer__singleSetting__checker}>
          <Wave audioLevel={state.microphoneLevel} />
        </div>
      </div>

      <div className={styles.mirrorSettingsContainer__singleSetting}>
        <FontAwesomeIcon color={"var(--foreground)"} icon={faGear} />
        <Dropdown
          className={styles.mirrorSettingsContainer__dropdown}
          options={audioOutputDevices.map((device) => ({
            id: device.label || `Speaker ${device.deviceId}`,
            value: device.deviceId,
          }))}
          onChange={handleSpeakerChange}
          value={selectedSpeakerDevice || ""}
          label="Select Speakers"
          showPlaceholderLabel={false}
        />

        <div className={styles.mirrorSettingsContainer__singleSetting__checker}>
          <IconButton
            onClick={checkSpeakerStart}
            size={36}
            icon={faPlay}
            variant="outline"
            iconColor="primary"
          />
          <audio
            ref={audioRef}
            src="/assets/audio/check-speaker.mp3"
            preload="auto"
            style={{ display: "none" }}
          />
        </div>
      </div>
    </div>
  );
};
{
  /* <Setting name="camera" label="Cameras" options={cameraOptions} />
        <Setting
          name="microphone"
          label="Microphones"
          options={microphoneOptions}
          rightSight={<SoundWaveBtn />}
        />
        <Setting
          name="speaker"
          label="Speakers"
          options={speakerOptions}
          rightSight={<PlayBtn />}
        /> */
}
const SoundWaveBtn = () => {
  return (
    <div className={styles.soundWaveBtn}>
      <div className={styles.soundWaveBtn__line} />
      <div className={styles.soundWaveBtn__line} />
      <div className={styles.soundWaveBtn__line} />
      <div className={styles.soundWaveBtn__line} />
      <div className={styles.soundWaveBtn__line} />
      <div className={styles.soundWaveBtn__line} />
    </div>
  );
};
const PlayBtn = () => {
  return (
    <div className={styles.payBtn}>
      <Icon icon={faPlay} color="primary" />
    </div>
  );
};

type SettingProps = {
  label: string;
  options: any[];
  name?: string;
  rightSight?: React.ReactNode;
};

const Setting = ({
  label,
  options,
  name = "",
  rightSight = "",
}: SettingProps) => {
  const [show, setShow] = React.useState(false);
  const { setValue } = useFormContext();

  const updateValue = useCallback(
    (key: string, value: string) => {
      setValue(key, value);
      setShow(false);
    },
    [setValue],
  );

  const list = useCallback(
    (key: string, value: string) => {
      return (
        <li
          onClick={() => updateValue(key, value)}
          key={value.toString()}
          className={styles.dropdownList}
        >
          {value}
        </li>
      );
    },
    [updateValue],
  );

  return (
    <div className={styles.mirrorSettingsContainer__singleSetting}>
      <FontAwesomeIcon color={"var(--foreground)"} icon={faGear} />
      <Combobox
        onFocus={() => {
          setShow(true);
        }}
        onBlur={() => {
          setShow(false);
        }}
        className=""
        show={show}
        label={label}
        options={options}
        name={name}
      >
        {(value) => list(name, value)}
      </Combobox>
      <div className={styles.mirrorSettingsContainer__singleSetting__checker}>
        {rightSight}
      </div>
    </div>
  );
};

type MeetupButtonProps = React.ComponentPropsWithoutRef<"button"> & {
  butText?: string;
  loading?: boolean;
  variant?: "primary" | "stream" | "primaryContain";
  icon?: TFontawesomeIcon;
};

export const MeetupButton = ({
  butText = "Join Now",
  loading = false,
  variant = "primary",
  icon = faCircleChevronRight,
  ...props
}: MeetupButtonProps) => {
  return (
    <button
      {...props}
      className={`${styles.meetupButton} ${styles[`meetupButton--${variant}`]}  ${props?.className}`}
      disabled={loading}
    >
      <div className="flex items-center gap-2">
        <span>{butText}</span>
        {loading ? <Spinner size={20} /> : <Icon icon={icon} size={20} />}
      </div>
    </button>
  );
};

export const StreamButton = ({
  butText = "Join Now",
  loading = false,
  variant = "stream",
  icon = faCircleChevronRight,
  ...props
}: MeetupButtonProps) => {
  return (
    <button
      {...props}
      className={`${styles.meetupButton} ${styles[`meetupButton--${variant}`]}  ${props?.className}`}
    >
      {loading ? (
        <Spinner variant="primary" size={20} />
      ) : (
        <div className="flex items-center gap-2">
          <Icon icon={icon} color="primary" size={16} />
          <span>{butText}</span>
        </div>
      )}
    </button>
  );
};

export default MirrorSettings;
