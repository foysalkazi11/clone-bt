import ParticipantsPage from "@atomic/pages/participants";
import { faUserCircle } from "@fortawesome/pro-light-svg-icons";
import React from "react";

const ParticipantsHub = (props: PageProps) => {
  return <ParticipantsPage {...props} icon={faUserCircle} />;
};

export default ParticipantsHub;
