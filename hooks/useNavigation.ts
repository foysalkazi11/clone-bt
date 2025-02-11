import { useParams, useRouter } from "next/navigation";
import routes from "routes";

type QueryParams = Record<string, string>;

interface NavigationParams {
  tenant?: string;
  spaceType?: string;
  space?: string;
  room?: string;
  page?: string;
  extension?: string[];
  queryParams?: QueryParams;
  /** To store room and meet context */
  keepContext?: boolean;
}

const useNavigation = () => {
  const params = useParams<Params>();
  const router = useRouter();
  const meetup = params?.meetup;

  const buildUrl = (
    { tenant, space, room, page, extension, queryParams }: NavigationParams,
    basePath: string,
  ) => {
    const urlParts = [
      tenant,
      space,
      basePath,
      page,
      extension?.join("/"),
    ].filter(Boolean);
    const queryString = queryParams
      ? new URLSearchParams(queryParams).toString()
      : "";
    return `/${urlParts.join("/")}${queryString ? `?${queryString}` : ""}`;
  };

  const toTenant = (page?: string) => `/${params.tenant}/${page ?? ""}`;

  const toSpace = (url: NavigationParams, inRoom = false, inMeet = false) => {
    const { keepContext = false } = url;
    const tenant = url.tenant ?? params.tenant;
    const space = url.space ?? params.space;
    const room = keepContext ? params.room : url.room;
    const isRoom = keepContext ? params.room !== "room" : inRoom;
    const isMeet = keepContext
      ? Boolean(meetup && meetup !== "meetup")
      : inMeet;
    const page = url.page ?? routes.library.participants;
    const extension = url.extension;
    const queryParams = url.queryParams;

    let basePath = "";
    if (isRoom && room) basePath = `rooms/${room}`;
    if (isMeet && meetup) basePath += `${basePath ? "/" : ""}meetups/${meetup}`;

    return buildUrl(
      { tenant, space, room, page, extension, queryParams },
      basePath,
    );
  };

  return { ...router, toTenant, toSpace };
};

export default useNavigation;
