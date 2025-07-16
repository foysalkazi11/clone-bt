import {
  AccessStatusProps,
  MeetupInviteMessage,
} from "../AccessStatus/AccessStatus.component";

const PostForMeeting = (props: AccessStatusProps) => {
  return <MeetupInviteMessage {...props} />;
};

export default PostForMeeting;
