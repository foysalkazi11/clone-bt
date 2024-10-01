"use client";
import { useMemo, useEffect, useState } from "react";

type IMedia = "min" | "max";
type IUnit = "rem" | "px" | "em";
type IQuery =
  | "xsm"
  | "sm"
  | "md"
  | "lg"
  | "xl"
  | "xxl"
  | { [key in IMedia]?: `${number}${IUnit}` };

const getQuery = (query: IQuery) => {
  if (typeof query === "object") {
    const [key, value] = Object.entries(query)[0];
    return `(${key}-width: ${value})`;
  } else {
    if (query === "xsm") return "(max-width: 22.5em)";
    else if (query === "sm") return "(max-width: 36em)";
    else if (query === "md") return "(max-width: 48em)";
    else if (query === "lg") return "(max-width: 62em)";
    else if (query === "xl") return "(max-width: 75em)";
    else return "(max-width: 87.5em)";
  }
};

export function useMediaQuery(media: IQuery): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(getQuery(media));

    function handleMatchChange(matches: boolean) {
      setMatches(matches);
    }

    handleMatchChange(mediaQuery.matches);

    mediaQuery.addEventListener("change", (query) =>
      handleMatchChange(query.matches),
    );
    return () =>
      mediaQuery.removeEventListener("change", (query) =>
        handleMatchChange(query.matches),
      );
  }, [media]);

  return matches;
}
