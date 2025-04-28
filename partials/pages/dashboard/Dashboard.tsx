import { AccordionArrow } from "@atomic/atoms/Accordion/AccordionGeneral.Component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faCalendarDays,
  faClockThree,
  faEdit,
  faNotes,
  faTasks,
  faTemperatureThreeQuarters,
} from "@fortawesome/pro-light-svg-icons";
import { IconDefinition } from "@fortawesome/pro-solid-svg-icons";
import React, { useEffect, useState } from "react";
import MeetupsToday from "./dashboardComponents/MeetupToday.component";
import RecentSpaces from "./dashboardComponents/RecentSpaces.component";
import { format } from "date-fns";
import RecentContract from "./dashboardComponents/RecentContract.component";
import DoToday from "./dashboardComponents/DoToday.component";
import { useWeather } from "hooks/api/useWeather";

type DashboardProps = {
  dashboardContainerClassName?: string;
};
const Dashboard = ({ dashboardContainerClassName = "" }: DashboardProps) => {
  return (
    <div className={dashboardContainerClassName}>
      <Header />
      <div className="p-4 md:p-8 flex flex-col gap-8">
        <ActionButtons />
        <MeetupsToday />
        <DoToday />
        <RecentContract />
        <RecentSpaces />
      </div>
    </div>
  );
};

export default Dashboard;

export const AccordionHeader = ({
  expanded,
  setExpanded,
  icon,
  label,
}: {
  expanded: boolean;
  setExpanded: (arg: boolean) => void;
  icon: IconDefinition;
  label: string;
}) => (
  <div
    className="flex items-center justify-between gap-4 cursor-pointer rounded"
    onClick={() => setExpanded(expanded)}
  >
    <div className="flex items-center gap-2">
      <Icon icon={icon} color="primary" size={18} />
      <p className="text-[var(--foreground-dark)]">{label}</p>
    </div>
    <AccordionArrow isExpanded={expanded} />
  </div>
);

const ActionButtons = () => {
  return (
    <div className="flex gap-4 md:gap-8 overflow-x-auto whitespace-nowrap [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
      <ActionButton icon={faNotes} label="Add Note" />
      <ActionButton icon={faTasks} label="Add Task" />
      <ActionButton icon={faEdit} label="Create post" />
    </div>
  );
};

const ActionButton = ({
  icon,
  label,
}: {
  icon: IconDefinition;
  label: string;
}) => {
  return (
    <button className="flex items-center gap-2 p-[12px] w-[135px] h-10 rounded-[24px] border border-solid border-[var(--border)] hover:border-primary outline-none">
      <Icon icon={icon} color="primary" />
      <span className="text-[14px]"> {label}</span>
    </button>
  );
};

const Header = () => {
  const [time, setTime] = useState(new Date());
  const { weather } = useWeather();

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);
  return (
    <div className="bg-[var(--background)] py-4 px-4 md:px-8 flex items-center justify-between gap-4 overflow-x-auto whitespace-nowrap [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
      <IconWithText icon={faClockThree} label={format(time, "h:mm a")} />
      <IconWithText
        icon={faCalendarDays}
        label={format(new Date(), "EEEE, MMMM d")}
      />
      <IconWithText
        icon={faTemperatureThreeQuarters}
        label={weather?.current?.tempF.toString() + " F" || ""}
      />
    </div>
  );
};

const IconWithText = ({
  icon,
  label,
}: {
  icon: IconDefinition;
  label: string;
}) => {
  return (
    <div className="flex items-center gap-2">
      <Icon icon={icon} color="primary" />
      <span>{label}</span>
    </div>
  );
};
