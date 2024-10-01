import { useSwipeable, SwipeableDirectionCallbacks } from "react-swipeable";
import { ConfigurationOptions } from "react-swipeable/es/types";

export default function useSwipe(
  event: Partial<SwipeableDirectionCallbacks & ConfigurationOptions>,
) {
  return useSwipeable({
    delta: 100,
    swipeDuration: 200,
    ...event,
  });
}
