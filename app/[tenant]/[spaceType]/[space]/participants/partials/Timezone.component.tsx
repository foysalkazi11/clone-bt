import { useState, useEffect } from "react";
import getGeoTimeZone, { TimeZoneDataType, getLocalTime } from "utils/date/geotimezone";
import styles from "./View.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot } from "@fortawesome/pro-light-svg-icons";
import { keepTillComma } from "utils/string/split";
import Tippy from "library/tippy";
import Icon from "@atomic/atoms/Icon/Icon.component";

type ClockProps = {
  cityInfo: CityInfoType;
};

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

export const LocationAndTime = ({ location = "", timeZone = "" }: { location: string; timeZone: string }) => {
  // const tooltip = useTooltip("#post", { content: "Hello world", trigger: "click" });
  return (
    <div className={styles.timeAndLocationContainer}>
      {location && (
        <Tippy content={<LocationUnderTooltip location={location} />}>
          <div className={styles.timeAndLocationContainer__location}>
            <FontAwesomeIcon icon={faLocationDot} />
            <p>{keepTillComma(location)}</p>
          </div>
        </Tippy>
      )}
      {timeZone && <Clock cityInfo={JSON.parse(timeZone)} />}
    </div>
  );
};

const LocationUnderTooltip = ({ location }: { location: string }) => {
  return (
    <div className={styles.locationUnderToolTip}>
      <Icon icon={faLocationDot} size={12} color="primary" />
      <p>{location}</p>
    </div>
  );
};

export default Clock;
