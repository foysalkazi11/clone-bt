"usa client";
import React, { useCallback } from "react";
import styles from "./Mirror.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGear, faPlay } from "@fortawesome/pro-solid-svg-icons";
import Combobox from "@atomic/atoms/Forms/combobox/Combobox.component";
import { z } from "zod";
import { FormProvider, useForm, useFormContext } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { useRouter } from "next/navigation";
import { faCircleChevronRight } from "@fortawesome/pro-regular-svg-icons";

const cameraOptions = ["Logitech Webcam C930e", "System Camera"];
const microphoneOptions = [
  "Headset Microphone (Plantronics C320)",
  "Standard Microphone",
];
const speakerOptions = [
  "Headset Earphone (Plantronics C320)",
  "Standard Speaker",
];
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

const MirrorSettings = () => {
  const router = useRouter();
  const methods = useForm({
    defaultValues: defaultSettings,
    resolver: zodResolver(settingsSchema),
  });

  const onSubmit = (data: TSettings) => {
    router.push("meetups/234234/stream");
  };

  return (
    <FormProvider {...methods}>
      <form
        className={styles.mirrorSettingsContainer}
        onSubmit={methods.handleSubmit(onSubmit)}
      >
        <Setting name="camera" label="Cameras" options={cameraOptions} />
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
        />
        <MeetupButton butText="Enter Meetup" type="submit" />
      </form>
    </FormProvider>
  );
};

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
};

const MeetupButton = ({
  butText = "Join Now",
  ...props
}: MeetupButtonProps) => {
  return (
    <button {...props} className={styles.meetupButton}>
      {butText}
      <Icon icon={faCircleChevronRight} size={20} />
    </button>
  );
};

export default MirrorSettings;
