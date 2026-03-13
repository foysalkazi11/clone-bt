import React, { ReactNode } from "react";

interface EventLayoutProps {
  children: ReactNode;
}

const EventLayout = ({ children }: EventLayoutProps): React.ReactElement => {
  return <main>{children}</main>;
};

export default EventLayout;
