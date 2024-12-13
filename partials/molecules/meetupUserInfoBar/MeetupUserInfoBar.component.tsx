import Icon from "@atomic/atoms/Icon/Icon.component";
import { useMeetupParticipant } from "@av-meetup-react/contexts";
import { faMicrophoneSlash } from "@fortawesome/pro-light-svg-icons";
import styles from "./MeetupUserInfoBar.module.scss";

type MeetupUserInfoBarProps = React.ComponentPropsWithRef<"div">;
const MeetupUserInfoBar = ({ className, ...props }: MeetupUserInfoBarProps) => {
  const { state } = useMeetupParticipant();
  // const userInfo = JSON.parse((state.participant?.metadata as string) || "");
  // console.log({ userInfo });

  return (
    <div className={`${styles.meetupUserInfoBar} ${className}`} {...props}>
      <div className={`${styles.meetupUserInfoBar__userName}`}>
        {state.isAudioMuted && <Icon icon={faMicrophoneSlash} />}
        <span>{state.participant?.name || state?.title}</span>
      </div>
    </div>
  );
};

export default MeetupUserInfoBar;
