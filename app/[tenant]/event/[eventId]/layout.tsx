import React from "react";

interface EventLayoutProps {
  children: React.ReactNode;
}

const EventLayout = ({ children }: EventLayoutProps): React.ReactElement => {
  return <main>{children}</main>;
};

export default EventLayout;
