import notification from "@atomic/atoms/Notification.component";

const API = "https://api.geotimezone.com/public/timezone";
const API2 = "https://api.timezonedb.com/v2.1/get-time-zone?key=3OP0WWL0G6LJ&format=json&by=position";

export interface TimeZoneDataType {
  status: string;
  message: string;
  countryCode: string;
  countryName: string;
  regionName: string;
  cityName: string;
  zoneName: string;
  abbreviation: string;
  gmtOffset: number;
  dst: "0" | "1"; // DST can only be "0" (not in DST) or "1" (in DST)
  zoneStart: number;
  zoneEnd: number;
  nextAbbreviation: string;
  timestamp: number;
  formatted: string;
}

const getGeoTimeZone = async (longitude: number, latitude: number) => {
  try {
    const response = await fetch(`${API2}&lng=${longitude}&lat=${latitude}`);
    const data: TimeZoneDataType = await response.json();
    return data;
  } catch (error: any) {
    return {} as TimeZoneDataType;
  }
};

export default getGeoTimeZone;

export function getUserLocalTimeOne(userData: TimeZoneDataType) {
  const { gmtOffset, dst, timestamp } = userData;
  const isDst = dst === "1";
  const offsetInSeconds = gmtOffset - (isDst ? 1 * 60 * 60 * 1000 : 0); // Subtract DST offset if applicable
  const localTimestamp = timestamp + offsetInSeconds;
  const localDate = new Date(localTimestamp * 1000);
  const hours = localDate.getHours();
  const minutes = localDate.getMinutes();
  const period = hours >= 12 ? "PM" : "AM";
  const formattedHours = hours % 12 || 12;
  const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;
  return `${formattedHours}:${formattedMinutes} ${period}`;

  // const { gmtOffset, dst, timestamp, zoneName } = userData;
  // const isDst = dst === "1";
  // const offsetInSeconds = gmtOffset - (isDst ? 3600000 : 0); // Include DST offset if applicable
  // const localTimestamp = timestamp + offsetInSeconds;
  // const localDate = new Date(localTimestamp * 1000);

  // // Set the time zone
  // const timeZoneOptions = { timeZone: zoneName };
  // const formattedTime = localDate.toLocaleTimeString("en-US", timeZoneOptions);

  // return formattedTime;
}

export function getUserLocalTimeTwo(userData: TimeZoneDataType) {
  // Extract timestamp (handle potential absence)
  const timestamp = userData.timestamp || 0;

  // Extract GMT offset (handle potential absence)
  const gmtOffset = (userData.gmtOffset || 0) / 60;

  // Check for required data (timestamp at least)
  if (!timestamp) {
    throw new Error("Missing required data: timestamp");
  }

  // Create a Date object with the user's timestamp in UTC
  const utcDate = new Date(timestamp * 1000);

  // Calculate offset in milliseconds considering DST

  const dstOffset = userData.dst === "1" ? -1 * 60 * 60 * 1000 : 0; // Adjust for DST if enabled (subtract 1 hour)
  const offsetMs = gmtOffset * 60 * 60 * 1000 + dstOffset;

  // Create a new Date object with the local time
  const localDate = new Date(utcDate.getTime() + offsetMs);

  // Get hours, minutes, and format AM/PM
  const hours = localDate.getHours() % 12 || 12;
  const minutes = localDate.getMinutes().toString().padStart(2, "0");
  const amPm = localDate.getHours() >= 12 ? "PM" : "AM";

  // Return the formatted time string
  return `${hours}:${minutes} ${amPm}`;
}

export function getUserLocalTimeThree(data: TimeZoneDataType) {
  let d = new Date();
  let localTime = d.getTime();
  let localOffset = d.getTimezoneOffset() * 60000;

  // obtain UTC time in msec
  let utc = localTime + localOffset;
  // create new Date object for different city
  // using supplied offset
  var nd = new Date(utc + 3600000 * data.gmtOffset);
  const timeZoneOptions = { timeZone: data.zoneName };
  return nd.toLocaleTimeString("en-US", timeZoneOptions);
}
