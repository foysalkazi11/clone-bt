import { useParams, useRouter, useSearchParams } from "next/navigation";
import routes from "routes";

type QueryParams = {
  [key: string]: string;
};
interface NavigationParams {
  tenant?: string;
  spaceType?: string;
  space?: string;
  room?: string;
  page?: string;
  extension?: string[];
  queryParams?: QueryParams;
}

const useNavigation = () => {
  const params = useParams<Params>();
  const tenant = params?.tenant;
  const space = params?.space;
  const room = params?.room;
  const meetup = params?.meetup;
  return {
    /** URL params */
    ...params,
    /** To navigate to tenant level pages */
    toTenant: (page?: string) => `/${params.tenant}/${page ?? ""}`,
    /** To navigate to space level pages */
    toSpace: (
      url: NavigationParams,
      isRoom: boolean = false,
      isMeet: boolean = false,
    ) => {
      const tenant = url.tenant ?? params.tenant;
      const space = url.space ?? params.space;
      const room = url.room ?? params.room;
      const page = url.page ?? routes.library.participants;
      const extension = url.extension ? url.extension.join("/") : "";

      const searchParams = url.queryParams
        ? Object.entries(url.queryParams).map(
            ([key, value]) => `${key}=${value}`,
          )
        : [];
      if (isRoom && room && isMeet && meetup)
        return `/${tenant}/${space}${isMeet ? `/rooms/${room}/meetups/${meetup}` : ""}/${page}/${extension}${searchParams.length ? `?${searchParams.join("&")}` : ""}`;
      if (isRoom && room)
        return `/${tenant}/${space}${isRoom ? `/rooms/${room}` : ""}/${page}/${extension}${searchParams.length ? `?${searchParams.join("&")}` : ""}`;
      if (isMeet && meetup)
        return `/${tenant}/${space}${isMeet ? `/meetups/${meetup}` : ""}/${page}/${extension}${searchParams.length ? `?${searchParams.join("&")}` : ""}`;

      return `/${tenant}/${space}/${page}/${extension}${searchParams.length ? `?${searchParams.join("&")}` : ""}`;
    },
  };
};

export default useNavigation;
