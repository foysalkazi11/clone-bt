import { useQuery } from "@apollo/client";
import { GET_USER } from "@graphql/user.graphql";
import { UserQuery } from "@type/graphql";

const useGetUserInfo = ({
  onCompleted,
}: {
  onCompleted?: (data: UserQuery) => void;
}) => {
  const { data } = useQuery(GET_USER, {
    onCompleted,
    fetchPolicy: "cache-and-network",
  });
  return { data };
};

export default useGetUserInfo;
