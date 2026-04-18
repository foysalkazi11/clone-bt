"use client";

import React, { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import EventActivityHeader from "./EventActivityHeader";
import EventMeetupBanner from "./EventMeetupBanner";
import RSVPCard from "./RSVPCard";
import SpaceThread from "@atomic/organism/Threads/Space/SpaceThread.component";
import { useSpace } from "context/Space.context";
import { useRSVPForms } from "hooks/api/useRSVP";
import { usePanel } from "context/Panel.context";
import { useHubCampaigns } from "hooks/api/useShop";
import { useTenant } from "context/Tenant.context";
import { ShopRichLinkCard } from "partials/molecules/Editor/partials/ShopRichLinkCard";
import { useSpaceGalleries } from "hooks/api/useGallery";
import StreamGalleryCard from "partials/pages/album/StreamGalleryCard.component";
import { useFitContext } from "context/Fit.context";
import styles from "./EventCenterPanel.module.scss";

const EventCenterPanel = (): React.ReactElement => {
  const [showBanner, setShowBanner] = useState(true);
  const { space } = useSpace();
  const router = useRouter();
  const params = useParams<{ tenant: string; space: string; room: string }>();
  const { id: tenantId } = useTenant();
  const { openPanel, openShop } = usePanel();

  // Fetch pinned active RSVPs
  const { forms: rsvpForms, refetch: refetchRSVPs } = useRSVPForms(space._id, "ACTIVE");
  const pinnedRSVPs = rsvpForms.filter((f) => f.pinned);

  // Published campaigns shown as banners (isPublished set by "Pin to Stream" admin action)
  const { campaigns: allCampaigns } = useHubCampaigns(tenantId);
  const pinnedCampaigns = allCampaigns.filter((c) => c.isPublished && c.isActive);

  // Published galleries — isPublished: true IS the pin flag (no separate pin mutation)
  const { photoAlbumEnabled } = useFitContext();
  const { galleries: allGalleries } = useSpaceGalleries(
    photoAlbumEnabled ? space._id : "",
    true, // publishedOnly
  );
  // useSpaceGalleries skips when spaceId is empty, so this is a no-op when feature is off

  const handleViewRSVPList = (): void => {
    router.push(`/${params.tenant}/${params.space}/${params.room}/rsvp`);
  };

  return (
    <div className={styles.eventCenter}>
      <EventActivityHeader />
      <div className={styles.eventCenter__stream}>
        <div className={styles.eventCenter__banners}>
          <EventMeetupBanner />
          {pinnedRSVPs.map((form) => (
            <RSVPCard
              key={form._id}
              form={form}
              onViewList={handleViewRSVPList}
              onResponded={refetchRSVPs}
            />
          ))}
          {pinnedCampaigns.map((c) => (
            <ShopRichLinkCard
              key={c._id}
              linkType="campaign"
              entityId={c._id}
              onClick={() => { openPanel("right"); openShop(c._id); }}
            />
          ))}
          {allGalleries.map((gallery) => (
            <StreamGalleryCard key={gallery._id} gallery={gallery} />
          ))}
        </div>
        <SpaceThread key="EventThread" setShowBanner={setShowBanner} />
      </div>
    </div>
  );
};

export default EventCenterPanel;
