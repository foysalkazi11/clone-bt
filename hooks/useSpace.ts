import { SpaceContext } from "app/[space]/layout";
import { useContext } from "react";

export const useSpace = () => {
  const { state } = useContext(SpaceContext);
  return state;
};

export const useSpaceDispatch = () => {
  const { dispatch } = useContext(SpaceContext);
  return dispatch;
};
