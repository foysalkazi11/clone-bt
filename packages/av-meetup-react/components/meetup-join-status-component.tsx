import { Fragment, JSX, useMemo, HTMLProps } from "react";
import { MeetingJoinStatusEnum } from "@av-meetup-core/enums";
import { AVParticipant } from "@av-meetup-core/types";

interface Props extends Omit<HTMLProps<HTMLSpanElement>, "children"> {
  children: (state: MeetingJoinStatusEnum) => React.JSX.Element;
  participants: AVParticipant[];
  userId?: string;
  email?: string;
}

export function MeetupJoinStatusComponent(props: Props) {
  const { participants, userId, email, children, ...rest } = props;
  const participant = useMemo(() => {
    return participants.find(
      (item) => item.userId === userId || item.email === email,
    );
  }, [participants, email, userId]);

  const status = useMemo(() => {
    if (!participant || !participant.meetingJoinStatus)
      return MeetingJoinStatusEnum.Waiting;
    return participant.meetingJoinStatus;
  }, [participant]);

  return <span {...rest}>{children(status)}</span>;
}
