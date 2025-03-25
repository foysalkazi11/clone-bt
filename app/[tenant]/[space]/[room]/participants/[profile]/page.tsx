import ProfileFeed from "@atomic/pages/participants/details";
import React from "react";

const ParticipantDetails = (props: PageProps) => {
  return <ProfileFeed params={props?.params} />;
};

export default ParticipantDetails;
