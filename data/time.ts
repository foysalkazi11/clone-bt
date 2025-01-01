const globalTime = {
  timestamp: typeof window !== "undefined" ? Date.now() : 0,
};

export const getGlobalTime = () => globalTime.timestamp;
