import AccordionGeneral from "@atomic/atoms/Accordion/AccordionGeneral.Component";
import { faBtHub } from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import React from "react";
import { AccordionHeader } from "../Dashboard";
import { useQuery } from "@apollo/client";
import { LIST_RECENT_CONTRACTS } from "@graphql/user.graphql";
import { ListRecentContactsQuery } from "@type/graphql";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import getUserName from "utils/string/userName";
import {
  faAt,
  faCommentLines,
  faComments,
  faHeadphones,
  faHeadset,
  faUser,
  faUserCircle,
  faWebcam,
} from "@fortawesome/pro-light-svg-icons";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { format, parseISO } from "date-fns";
import getDateAgo from "utils/date/getDateAgo";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import createNumArray from "utils/arrar/createNumArray";
import {
  CircularMenu,
  UserPopupMenu,
} from "@atomic/organism/UserMenu/User.component";
import TippyTooltip from "library/tippy";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";

const RecentContract = () => {
  const { data, loading } = useQuery(LIST_RECENT_CONTRACTS, {
    variables: { input: { limit: 5 } },
  });
  console.log({ data });

  return (
    <AccordionGeneral
      customHeader={(expanded, setExpanded) => (
        <AccordionHeader
          icon={faUserCircle}
          label="Recent Contract"
          expanded={expanded}
          setExpanded={setExpanded}
        />
      )}
      expandByDefault
    >
      <div className="w-full flex flex-col justify-start gap-5 pt-4">
        {loading &&
          createNumArray(2).map((arr) => (
            <div key={arr}>
              <Skeleton width={"80%"} key={arr} />
              <Skeleton width={"30%"} key={arr} />
            </div>
          ))}
        {[...(data?.listRecentContacts?.items || [])]
          ?.reverse()
          ?.map((contact) => {
            return (
              <SingleContract
                key={contact.senderInfo?._id}
                contract={contact}
              />
            );
          })}
      </div>
    </AccordionGeneral>
  );
};
const circleMenuIcon = [
  <IconButton key={1} size={25} iconSize={15} icon={faHeadset} />,
  <IconButton key={2} size={25} iconSize={15} icon={faComments} />,
  <IconButton key={3} size={25} iconSize={15} icon={faUser} />,
  <IconButton key={4} size={25} iconSize={15} icon={faWebcam} />,
];

type SingleContractProps = {
  contract: ListRecentContactsQuery["listRecentContacts"]["items"][number];
};
const SingleContract = ({ contract }: SingleContractProps) => {
  const { senderInfo, space, messageType, createdAt } = contract;
  const { icon, label } = contractIconAndLabel(messageType);
  const date = parseISO(createdAt);
  return (
    <div className="w-full flex gap-4 items-center justify-between">
      <div className="flex items-center gap-4">
        <TippyTooltip
          key={senderInfo?._id}
          content={<UserPopupMenu userInfo={senderInfo} />}
          interactive={true}
        >
          <div>
            <Avatar src={senderInfo?.image} size={36} />
          </div>
        </TippyTooltip>

        <div className="flex flex-col font-medium">
          <span className="text-[14px]  text-[var(--foreground-dark)]">
            {getUserName(senderInfo)}
          </span>
          <span className="text-[12px] text-[var(--foreground-light)]">
            {label}
          </span>
        </div>
      </div>
      <div className="flex flex-col">
        <Icon className="self-end" icon={icon} size={14} />
        <span className="text-[12px] text-[var(--foreground-light)]">
          {getDateAgo(date)}
        </span>
      </div>
    </div>
  );
};

const contractIconAndLabel = (messageType: string | null | undefined) => {
  let data = { icon: faCommentLines, label: "Direct Message" };
  switch (messageType) {
    case "DIRECT_MEET":
      data = { icon: faWebcam, label: "Direct Meet" };
      break;
    case "MISSED_CALL":
      data = { icon: faHeadphones, label: "Missed Call" };
      break;
    case "MENTIONED":
      data = { icon: faAt, label: "@ Mentioned" };
      break;
    case "DIRECT_MESSAGE":
      data = data;
      break;

    default:
      break;
  }
  return data;
};

export default RecentContract;
