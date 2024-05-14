import notification from "@atomic/atoms/Notification.component";

const API = "https://api.geotimezone.com/public/timezone";
const API2 = "https://api.timezonedb.com/v2.1/get-time-zone?key=3OP0WWL0G6LJ&format=json&by=position";
const ex1 =
  "https://api.timezonedb.com/v2.1/get-time-zone?key=3OP0WWL0G6LJ&format=json&by=position&lng=-81.65565&lat=30.33218";
const ex2 =
  "https://api.timezonedb.com/v2.1/get-time-zone?key=3OP0WWL0G6LJ&format=json&by=position&lng=11.39454&lat=47.26266";
const ex3 =
  "https://api.timezonedb.com/v2.1/get-time-zone?key=3OP0WWL0G6LJ&format=json&by=position&lng=90.37013&lat=22.70497";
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
    await new Promise((resolve) => setTimeout(resolve, 2000));
    const response = await fetch(`${API2}&lng=${longitude}&lat=${latitude}`);
    const data: TimeZoneDataType = await response.json();
    return data;
  } catch (error: any) {
    console.log(error);
  }
};

export default getGeoTimeZone;

export function getUserLocalTimeOne(userData: TimeZoneDataType) {
  // const { gmtOffset, dst, timestamp } = userData;
  // const isDst = dst === "1";
  // const offsetInSeconds = gmtOffset - (isDst ? 1 * 60 * 60 * 1000 : 0); // Subtract DST offset if applicable
  // const localTimestamp = timestamp + offsetInSeconds;
  // const localDate = new Date(localTimestamp * 1000);
  // const hours = localDate.getHours();
  // const minutes = localDate.getMinutes();
  // const period = hours >= 12 ? "PM" : "AM";
  // const formattedHours = hours % 12 || 12;
  // const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;
  // return `${formattedHours}:${formattedMinutes} ${period}`;

  const { gmtOffset, dst, timestamp, zoneName } = userData;
  const isDst = dst === "1";
  const offsetInSeconds = gmtOffset + (isDst ? 3600000 : 0); // Include DST offset if applicable
  const localTimestamp = timestamp + offsetInSeconds;
  const localDate = new Date(localTimestamp * 1000);

  // Set the time zone
  const timeZoneOptions = { timeZone: zoneName };
  const formattedTime = localDate.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: userData.zoneName,
  });

  return formattedTime;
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

export function getUserLocalTime(userData: TimeZoneDataType) {
  const { gmtOffset, timestamp, dst, zoneStart } = userData;

  // Convert timestamp to milliseconds
  const timestampMs = timestamp * 1000;

  // Calculate offset including DST
  const offset = gmtOffset + parseInt(dst, 10) * 3600;

  // Create Date object adjusted for offset and DST
  const localTime = new Date(timestampMs + offset * 1000);

  // Adjust for timezone start
  localTime.setSeconds(localTime.getSeconds() + zoneStart);

  // Format the time as "hh:mm A"
  const formattedTime = localTime.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: userData.zoneName,
    hour12: true,
  });

  return formattedTime;
}

export function getLocalTime(userData: TimeZoneDataType) {
  // Create a new Date object with the user's timestamp in milliseconds
  const date = new Date(userData.timestamp * 1000);

  // Adjust the date for the user's timezone offset
  date.setMinutes(date.getMinutes() - userData.gmtOffset / 60);

  // Use toLocaleTimeString() to format the date in the user's locale
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: userData.zoneName,
  });
}

const arrayTimeZoneData = [
  {
    status: "OK",
    message: "",
    countryCode: "US",
    countryName: "United States",
    regionName: "Florida",
    cityName: "Jacksonville",
    zoneName: "America/New_York",
    abbreviation: "EDT",
    gmtOffset: -14400,
    dst: "1",
    zoneStart: 1710054000,
    zoneEnd: 1730613600,
    nextAbbreviation: "EST",
    timestamp: 1715650719,
    formatted: "2024-05-14 01:38:39",
  },
  {
    status: "OK",
    message: "",
    countryCode: "AT",
    countryName: "Austria",
    regionName: "Tyrol",
    cityName: "Innsbruck",
    zoneName: "Europe/Vienna",
    abbreviation: "CEST",
    gmtOffset: 7200,
    dst: "1",
    zoneStart: 1711846800,
    zoneEnd: 1729990800,
    nextAbbreviation: "CET",
    timestamp: 1715665992,
    formatted: "2024-05-14 05:53:12",
  },
  {
    status: "OK",
    message: "",
    countryCode: "BD",
    countryName: "Bangladesh",
    regionName: "Barishal",
    cityName: "Barishal",
    zoneName: "Asia/Dhaka",
    abbreviation: "BST",
    gmtOffset: 21600,
    dst: "0",
    zoneStart: 1262278800,
    zoneEnd: null,
    nextAbbreviation: null,
    timestamp: 1715680523,
    formatted: "2024-05-14 09:55:23",
  },
];

export function getTimeWithGMTValue(gmtOffsetData: number) {
  const absOffset = Math.abs(+gmtOffsetData);

  // Calculate hours and minutes from offset
  const hours = Math.floor(absOffset / 3600);
  const minutes = Math.floor((absOffset % 3600) / 60);

  // Determine sign based on original offset
  const sign = gmtOffsetData >= 0 ? "+" : "-";

  // Format hours and minutes with leading zeros
  const formattedHours = hours.toString().padStart(2, "0");
  const formattedMinutes = minutes.toString().padStart(2, "0");

  const gmt = `${sign}${+formattedHours}.${+formattedMinutes}`;

  const gmtOffset = +gmt * 60; // GMT-4
  const currentDate = getCurrentDateWithGMTOffset(gmtOffset);
  return currentDate;
}

function getCurrentDateWithGMTOffset(gmtOffset: number) {
  const now = new Date();
  const gmtOffsetMilliseconds = gmtOffset * 60 * 1000; // Convert minutes to milliseconds
  const adjustedTime = new Date(now.getTime() + gmtOffsetMilliseconds);

  return convertUtcToLocalTime(adjustedTime.toISOString());
}

function convertUtcToLocalTime(utcDateString: string) {
  // Parse the UTC date string
  const utcDate = new Date(utcDateString);

  // Get the local time zone offset in milliseconds
  const localOffset = utcDate.getTimezoneOffset() * 60 * 1000;

  // Create a new date object with the local time
  const localDate = new Date(utcDate.getTime() - localOffset);

  // Format the local time in desired format (12-hour clock with AM/PM)
  const hours = localDate.getHours() % 12 || 12;
  const minutes = localDate.getMinutes().toString().padStart(2, "0");
  const amPm = localDate.getHours() >= 12 ? "PM" : "AM";
  const formattedLocalTime = `${hours}:${minutes} ${amPm}`;

  return formattedLocalTime;
}

// const localTimes = [];
// for (const userData of arrayTimeZoneData) {
//   const localTime = getTimeWithGMTValue(userData.gmtOffset);
//   if (localTime) {
//     localTimes.push(localTime);
//   }
// }

// console.log(localTimes);
