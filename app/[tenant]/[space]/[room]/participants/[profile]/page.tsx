import ProfileFeed from "@atomic/pages/participants/details";
import React from "react";

const ParticipantDetails = async (props: AppPageProps) => {
  const params = props?.params != null ? await props.params : {};
  return <ProfileFeed params={params as { profile: string; space: string; room: string }} />;
};

export default ParticipantDetails;
