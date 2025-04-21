import { useReactiveVar } from "@apollo/client";
import { userStatus } from "../useActivitiyStatus";

const useGetUserOnlineStatue = () => {
  const status = useReactiveVar(userStatus);
  return status;
};

export default useGetUserOnlineStatue;
