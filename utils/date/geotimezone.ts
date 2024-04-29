import notification from "@atomic/atoms/Notification.component";

const API = "https://api.geotimezone.com/public/timezone";

interface LocationData {
  longitude: number;
  latitude: number;
  location: string;
  country_iso: string;
  iana_timezone: string;
  timezone_abbreviation: string;
  dst_abbreviation: string;
  offset: string;
  dst_offset: string;
  current_local_datetime: string;
  current_utc_datetime: string;
}

const getGeoTimeZone = async (longitude: number, latitude: number) => {
  try {
    const response = await fetch(`${API}?longitude=${longitude}&latitude=${latitude}`, { mode: "no-cors" });
    const data: LocationData = await response.json();
    console.log({ data });
    return data;
  } catch (error: any) {
    return "";
  }
};

export default getGeoTimeZone;
