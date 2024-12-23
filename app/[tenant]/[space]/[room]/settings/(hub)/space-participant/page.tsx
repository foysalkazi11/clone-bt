"use client";
import Participants from "@atomic/templates/participants/page";
import React, { Fragment, useState } from "react";
import { SPACE_USER_TYPE } from "data/users";
import { InviteType } from "@type/graphql";
import InvitePanel from "../../(space)/space-profile/partials/InvitePanel";

const SpaceParticipant = ({ params }: PageProps) => {
  return (
    <Fragment>
      <Participants spaceSlug={params.space || ""} />
      <InvitePanel inviteType={InviteType.Space} roles={SPACE_USER_TYPE} />
    </Fragment>
  );
};
SpaceParticipant.fullPage = true;

export default SpaceParticipant;
