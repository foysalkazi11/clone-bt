import Participants from "@atomic/templates/participants/page";
import React, { Fragment } from "react";
import InvitePanel from "../../(space)/space-profile/partials/InvitePanel";
import { TENANT_USER_TYPE } from "data/users";
import { InviteType } from "@type/graphql";

const AdminParticipant = () => {
  return (
    <Fragment>
      <Participants spaceSlug="" />
      <InvitePanel
        emailOnly
        usersOnly
        inviteType={InviteType.Tenant}
        roles={TENANT_USER_TYPE}
      />
    </Fragment>
  );
};

export default AdminParticipant;
