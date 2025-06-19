import { useQuery } from "@apollo/client";
import { GET_USER_ROLE_LIST } from "@graphql/user.graphql";
import { GetMyAccessInfoInput } from "@type/graphql";
import { useUser } from "context/Auth.context";
import { useParams } from "next/navigation";

const useGetUserRole = (getAll: boolean = false) => {
  const params = useParams();
  const { id } = useUser();
  const isRoom = params?.room !== "room";
  const isMeetup = params?.meetup ? params?.meetup !== "meetup" : false;
  const input: GetMyAccessInfoInput = {
    meetId: isMeetup ? (params?.meetup as string) : "",
    roomId: isRoom ? (params?.room as string) : "",
    spaceId: (params?.space as string) || "home",
    tenantId: (params?.tenant as string) || "",
    userId: id,
    getAll,
  };
  const { ...data } = useQuery(GET_USER_ROLE_LIST, { variables: { input } });
  return data;
};

export default useGetUserRole;
