import { SpaceContext } from "app/[tenant]/[space]/layout";
import { useContext } from "react";

export const useSpace = () => {
  const { state } = useContext(SpaceContext);
  return state;
};

export const useSpaceDispatch = () => {
  const { dispatch } = useContext(SpaceContext);
  return dispatch;
};
