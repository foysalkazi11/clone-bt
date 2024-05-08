import { useState, useEffect } from "react";
import getGeoTimeZone, { TimeZoneDataType, getLocalTime } from "utils/date/geotimezone";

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

export default Clock;
