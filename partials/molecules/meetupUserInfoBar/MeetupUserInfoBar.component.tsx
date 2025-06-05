import Icon from "@atomic/atoms/Icon/Icon.component";
import { useMeetup, useMeetupParticipant } from "@av-meetup-react/contexts";
import {
  faMicrophone,
  faMicrophoneSlash,
} from "@fortawesome/pro-light-svg-icons";
import styles from "./MeetupUserInfoBar.module.scss";
import getUserName from "utils/string/userName";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { useParams } from "next/navigation";
import { getAvatarPath, DEFAULT_IMAGE } from "configs/images";

type MeetupUserInfoBarProps = React.ComponentPropsWithRef<"div"> & {
  userInfo?: any;
  showUserImage?: boolean;
};
const MeetupUserInfoBar = ({
  className,
  showUserImage,
  ...props
}: MeetupUserInfoBarProps) => {
  const { state } = useMeetupParticipant();
  //  const { state, actions, service } = useMeetup();
  // state.isMicrophoneEnabled;
  const userInfo = JSON.parse((state.participant?.metadata as string) || "");
  const params = useParams();

  return (
    <div className={`${styles.meetupUserInfoBar} ${className}`} {...props}>
      {showUserImage && (
        <Avatar
          src={
            userInfo?.userId
              ? getAvatarPath(params?.tenant as string, userInfo?.userId, {
                  domain: true,
                  version: false,
                }) ||
                userInfo?.image ||
                DEFAULT_IMAGE
              : "/assets/images/placeholder/guestUser.png"
          }
          size={20}
        />
      )}
      <div className={`${styles.meetupUserInfoBar__userName}`}>
        <Icon icon={state.isAudioEnabled ? faMicrophone : faMicrophoneSlash} />
        {/* <span>{state.participant?.name || state?.title}</span> */}
        <span className="line-clamp-1">
          {getUserName(userInfo)} {!userInfo?.userId && "| Guest"}
        </span>
      </div>
    </div>
  );
};

export default MeetupUserInfoBar;
