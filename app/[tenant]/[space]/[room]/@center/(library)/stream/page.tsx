"use client";

import ThreadHeader from "@atomic/organism/Threads/partials/Header.component";
import SpaceThread from "@atomic/organism/Threads/Space/SpaceThread.component";
import React, { Fragment, useState } from "react";

import { useSearchParams } from "next/navigation";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import Categories from "@atomic/organism/Threads/partials/Categories.component";
import Contents from "@atomic/organism/Threads/partials/Contents.component";
import { useSpace } from "context/Space.context";
import { SpaceType } from "@type/graphql";
import CommunityCenterPanel from "partials/pages/community/CommunityCenterPanel";
import CommunityTopSection from "partials/pages/community/CommunityTopSection";

const communityLayout: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  height: "calc(100vh - var(--header))",
  overflow: "hidden",
};

const Stream = () => {
  const searchParams = useSearchParams();
  const type = searchParams.get(SearchParams.MESSAGE_TYPE) || "";
  const { space } = useSpace();
  const [showBanner, setShowBanner] = useState(true);
  const isCommunitySpace = space.spaceType?.toUpperCase() === SpaceType.Community;

  if (isCommunitySpace) {
    return (
      <div style={communityLayout}>
        <CommunityTopSection showBanner={showBanner} />
        <CommunityCenterPanel setShowBanner={setShowBanner} />
      </div>
    );
  }

  return (
    <Fragment>
      <ThreadHeader memberName="Stream" />
      <Categories />
      {type === "CONTENTS" ? <Contents /> : <SpaceThread />}
    </Fragment>
  );
};

export default Stream;
