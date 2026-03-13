import { useEffect, useRef } from "react";
import tippy, { Instance } from "tippy.js";

export const useTooltip = (selector: string, options: any) => {
  const instancesRef = useRef<Array<Instance> | undefined>(undefined);
  window.requestAnimationFrame(() => {
    if (instancesRef.current?.length) {
      return;
    }
    instancesRef.current = tippy(selector, options);
  });

  useEffect(
    () => () => {
      instancesRef.current?.every((i) => i.destroy());
    },
    [],
  );
  return instancesRef.current;
};
