import React, { useEffect, useMemo, useState } from "react";
import styles from "./View.module.scss";
import { Member } from "@type/graphql";
import { faCameraWeb, faCommentLines } from "@fortawesome/pro-light-svg-icons";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Link from "next/link";
import { useSpace } from "hooks/useSpace";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import Status from "@atomic/atoms/Status/Status.component";
import { userStatus } from "hooks/api/useActivitiyStatus";
import getGeoTimeZone, { TimeZoneDataType, getLocalTime } from "utils/date/geotimezone";

interface IParticipants extends Member {
  onlineStatus: {
    [key: string]: boolean;
  };
  postCount?: number | null | undefined;
  ref?: (node: HTMLLIElement) => void;
}

export const Grid = (props: IParticipants) => {
  const { ref, postCount, onlineStatus, ...member } = props;
  const navigation = useNavigation();
  const { space } = useSpace();
  const { chatHistory, directMessage, location, meetCall } = space.participantsSettings;

  return (
    <article ref={ref} className={styles.member}>
      <figure className={styles.member__main}>
        <img src={member.image!} alt={member.displayName!} />
        <figcaption className={styles.member__content}>
          <h3>
            <Status className="mr-10" online={onlineStatus[member._id]} /> {member.displayName}
          </h3>
          {member?.location && <p>{member?.location}</p>}
          {member?.timeZone && <Clock cityInfo={JSON.parse(member.timeZone)} />}

        </figcaption>
      </figure>
      <menu className={styles.member__action}>
        {space.participantsSettings.directMessage}
        {directMessage && (
          <Link
            href={navigation.toSpace({
              page: routes.library.messages,
              extension: [member._id],
              queryParams: {
                user: member.displayName!,
              },
            })}
          >
            <IconButton size={20} icon={faCommentLines} />
          </Link>
        )}
        {meetCall && <IconButton size={20} icon={faCameraWeb} />}
        {chatHistory && (
          <Link
            className={styles.list__badge}
            href={navigation.toSpace({ page: routes.library.participants, queryParams: { user: member._id } })}
          >
            {postCount ?? 0}
          </Link>
        )}
      </menu>
    </article>
  );
};

export const List = (props: IParticipants) => {
  const { ref, postCount, onlineStatus, ...member } = props;
  const { id, tenant } = useSpace();
  return (
    <article ref={ref} className={styles.list__card}>
      <Avatar src={member.image} />
      <div className={styles.list__content}>
        <header className={styles.list__header}>
          <h3>
            <Status className="mr-10" online={onlineStatus[member._id]} />
            {member.displayName}
          </h3>
          {member?.location && <p>{member?.location}</p>}
          {member?.timeZone && <Clock cityInfo={JSON.parse(member.timeZone)} />}

        </header>
        <menu className={styles.list__menu}>
          <Link href={`/${tenant}/${id}/messages/${member._id}?user=${member.displayName}`}>
            <IconButton size={20} icon={faCommentLines} />
          </Link>
          <IconButton size={20} icon={faCameraWeb} />
          <Link className={styles.list__badge} href={`/${tenant}/${id}/participants/${member._id}`}>
            {postCount ?? 0}
          </Link>
        </menu>
      </div>
    </article>
  );
};

type ClockProps = {
  cityInfo: CityInfoType;
};

// TimeZoneDataType

function Clock({ cityInfo }: ClockProps) {
  const [currentTime, setCurrentTime] = useState("Loading...");
  const [timeZone, setTimezone] = useState<null | TimeZoneDataType>(null);

  useEffect(() => {
    const fetchData = async () => {
      if (!cityInfo.lat || !cityInfo.lng) return; // Avoid unnecessary API calls if no data
      const longitude = parseFloat(cityInfo.lng);
      const latitude = parseFloat(cityInfo.lat);
      const data: TimeZoneDataType | undefined = await getGeoTimeZone(longitude, latitude); // Assuming userData has longitude and latitude
      if (data) {
        setTimezone(data);
        setCurrentTime(getLocalTime(data));
      }
    };

    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run useEffect only when userData changes

  useEffect(() => {
    const intervalId = setInterval(() => {
      if (!timeZone) return null;

      // const now = new Date();
      // const adjustedDate = new Date(now.getTime() + timeZone.gmtOffset * 1000);
      // const formattedTime = adjustedDate.toLocaleTimeString("en-US", {
      //   hour: "2-digit",
      //   minute: "2-digit",
      //   hour12: true,
      //   timeZone: timeZone.zoneName,
      // });
      // setCurrentTime(formattedTime);
      setCurrentTime(getLocalTime({ ...timeZone, timestamp: timeZone.timestamp + 60 }));
      setTimezone({ ...timeZone, timestamp: timeZone.timestamp + 60 });
    }, 60000); // Update every minute

    // Cleanup function to clear the interval on unmount
    return () => clearInterval(intervalId);
  }, [timeZone]); // Run useEffect only when userData changes

  return <p>{currentTime}</p>;
}
