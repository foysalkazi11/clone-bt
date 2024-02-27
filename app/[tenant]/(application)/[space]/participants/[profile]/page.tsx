"use client";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import React from "react";

const ProfileFeed = ({ params }: { params: { profile: string } }) => {
  console.log(params);
  return (
    <SpaceWrapper user={params.profile}>
      <h1>Profile</h1>
    </SpaceWrapper>
  );
};

export default ProfileFeed;
