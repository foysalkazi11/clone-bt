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
  const currentTime = getCurrentDateWithGMTOffset(gmtOffset);
  return currentTime;
}

function getCurrentDateWithGMTOffset(gmtOffset: number) {
  const now = new Date();
  const gmtOffsetMilliseconds = gmtOffset * 60 * 1000; // Convert minutes to milliseconds
  const adjustedTime = new Date(now.getTime() + gmtOffsetMilliseconds);
  const localTime = convertUtcToLocalTime(adjustedTime);
  return localTime;
}

function convertUtcToLocalTime(utcDateString: Date) {
  // let year = date.getUTCFullYear();
  // let month = (date.getUTCMonth() + 1).toString().padStart(2, "0"); // Months are zero-based, so we add 1
  // let day = date.getUTCDate().toString().padStart(2, "0");
  // let hours = date.getUTCHours().toString().padStart(2, "0");
  // let minutes = date.getUTCMinutes().toString().padStart(2, "0");
  // let seconds = date.getUTCSeconds().toString().padStart(2, "0");

  // Parse the UTC date string
  //const utcDate = new Date(utcDateString);

  // Get the local time zone offset in milliseconds
  //const localOffset = utcDate.getTimezoneOffset() * 60 * 1000;

  // Create a new date object with the local time
  //const localDate = new Date(utcDate.getTime() - localOffset);

  // Format the local time in desired format (12-hour clock with AM/PM)
  const hours = utcDateString.getUTCHours() % 12 || 12;
  const minutes = utcDateString.getUTCMinutes().toString().padStart(2, "0");
  const amPm = utcDateString.getUTCHours() >= 12 ? "PM" : "AM";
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
