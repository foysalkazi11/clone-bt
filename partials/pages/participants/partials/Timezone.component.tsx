import { useState, useEffect } from "react";
import getGeoTimeZone, {
  TimeZoneDataType,
  getLocalTime,
  getTimeWithGMTValue,
} from "utils/date/geotimezone";
import styles from "./View.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot } from "@fortawesome/pro-light-svg-icons";
import { keepTillComma } from "utils/string/split";
import Tippy from "library/tippy";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";

function Clock({ status = "", gmtOffset = 0 }: TimeZoneDataType) {
  const [currentTime, setCurrentTime] = useState(
    getTimeWithGMTValue(gmtOffset) || " ",
  );
  const [timeZone, setTimezone] = useState<null | TimeZoneDataType>(null);

  // useEffect(() => {
  //   const fetchData = async () => {
  //     if (!cityInfo.lat || !cityInfo.lng) return; // Avoid unnecessary API calls if no data
  //     const longitude = parseFloat(cityInfo.lng);
  //     const latitude = parseFloat(cityInfo.lat);
  //     const data: TimeZoneDataType | undefined = await getGeoTimeZone(longitude, latitude); // Assuming userData has longitude and latitude
  //     if (data) {
  //       setTimezone(data);
  //       setCurrentTime(getLocalTime(data));
  //     }
  //   };

  //   fetchData();
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, []); // Run useEffect only when userData changes

  useEffect(() => {
    const intervalId = setInterval(() => {
      // const now = new Date();
      // const adjustedDate = new Date(now.getTime() + timeZone.gmtOffset * 1000);
      // const formattedTime = adjustedDate.toLocaleTimeString("en-US", {
      //   hour: "2-digit",
      //   minute: "2-digit",
      //   hour12: true,
      //   timeZone: timeZone.zoneName,
      // });
      // setCurrentTime(formattedTime);
      // setCurrentTime(getLocalTime({ ...timeZone, timestamp: timeZone.timestamp + 60 }));
      // setTimezone({ ...timeZone, timestamp: timeZone.timestamp + 60 });
      const newTime = getTimeWithGMTValue(gmtOffset);
      setCurrentTime(newTime);
    }, 60000); // Update every minute

    // Cleanup function to clear the interval on unmount
    return () => clearInterval(intervalId);
  }, [status, gmtOffset]); // Run useEffect only when userData changes

  if (status !== "OK") return null;

  return (
    <p className={styles.timeAndLocationContainer__location + " truncate"}>
      {currentTime}
    </p>
  );
}

export const LocationAndTime = ({
  location = "Not found",
  timeZone = "",
  containerStyle = {},
}: {
  location: string;
  timeZone: string;
  containerStyle?: React.CSSProperties;
}) => {
  // const tooltip = useTooltip("#post", { content: "Hello world", trigger: "click" });

  return (
    <div
      className={styles.timeAndLocationContainer + " truncate max-w-full"}
      style={containerStyle}
    >
      <Tippy
        content={
          <LocationUnderTooltip location={location || "Not found !!!"} />
        }
      >
        <div className={styles.timeAndLocationContainer__location}>
          <FontAwesomeIcon icon={faLocationDot} />
          <p>{keepTillComma(location || "Not found")}</p>
        </div>
      </Tippy>

      {timeZone && <Clock {...JSON.parse(timeZone)} />}
    </div>
  );
};

LocationAndTime.Skeleton = <Skeleton line={1} width={"75%"} />;

const LocationUnderTooltip = ({ location }: { location: string }) => {
  return (
    <div className={styles.locationUnderToolTip}>
      <Icon icon={faLocationDot} size={12} color="primary" />
      <p>{location}</p>
    </div>
  );
};

export default Clock;
