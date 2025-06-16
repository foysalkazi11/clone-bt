import { useMemo } from "react";
import { Logger } from "@av-meetup-core/utility";

export function useLogger(context?: string) {
  const logger = useMemo(() => {
    return new Logger(context);
  }, [context]);

  return {
    log: logger.log,
    error: logger.error,
    debug: logger.debug,
    info: logger.info,
    verbose: logger.verbose,
  };
}
