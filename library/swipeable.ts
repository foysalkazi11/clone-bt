import { useSwipeable, SwipeableDirectionCallbacks } from "react-swipeable";

export default function useSwipe(event: Partial<SwipeableDirectionCallbacks>) {
  return useSwipeable({
    ...event,
    delta: 200,
    swipeDuration: 350,
  });
}
