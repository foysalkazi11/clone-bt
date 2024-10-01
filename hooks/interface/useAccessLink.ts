import useNavigation from "hooks/useNavigation";
import routes from "routes";

const useAccessLink = (params: Params) => {
  const { room, meetup } = params;
  const { toSpace } = useNavigation();
  const isRoom = room !== "room";
  const isMeetup = meetup ? meetup !== "meetup" : false;
  const route = toSpace(
    {
      page: routes.library.participants,
    },
    isRoom,
    isMeetup,
  );

  let SPACE_LINK = `${process.env.NEXT_PUBLIC_HOSTING_DOMAIN}${route}`;
  let SPACE_EMBED = `<iframe src="${process.env.NEXT_PUBLIC_HOSTING_DOMAIN}${route}" width="100%" height="100%" />`;

  return { shareLink: SPACE_LINK, embedLink: SPACE_EMBED };
};

export default useAccessLink;
