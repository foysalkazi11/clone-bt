import React, { createContext, useState, useContext, ReactNode } from "react";

// Define the shape of the context data
interface DriveContextType {
  driveStatus: string;
  toggleDriveStatus: () => void;
}

// Create the context with a default value
const DriveContext = createContext<DriveContextType | undefined>(undefined);

// Create a provider component
interface DriveProviderProps {
  children: ReactNode;
}

export const DriveProvider = ({ children }: DriveProviderProps) => {
  const [driveStatus, setDriveStatus] = useState<string>("offline");

  const toggleDriveStatus = () => {
    setDriveStatus((prevStatus) =>
      prevStatus === "offline" ? "online" : "offline",
    );
  };

  return (
    <DriveContext.Provider value={{ driveStatus, toggleDriveStatus }}>
      {children}
    </DriveContext.Provider>
  );
};

// Custom hook to use the DriveContext
export const useDrive = (): DriveContextType => {
  const context = useContext(DriveContext);
  if (!context) {
    throw new Error("useDrive must be used within a DriveProvider");
  }
  return context;
};
