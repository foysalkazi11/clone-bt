"use client";

import React, { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import EventActivityHeader from "./EventActivityHeader";
import EventMeetupBanner from "./EventMeetupBanner";
import RSVPCard from "./RSVPCard";
import SpaceThread from "@atomic/organism/Threads/Space/SpaceThread.component";
import { useSpace } from "context/Space.context";
import { useRSVPForms } from "hooks/api/useRSVP";
import styles from "./EventCenterPanel.module.scss";

const EventCenterPanel = (): React.ReactElement => {
  const [showBanner, setShowBanner] = useState(true);
  const { space } = useSpace();
  const router = useRouter();
  const params = useParams<{ tenant: string; space: string; room: string }>();

  // Fetch pinned active RSVPs — gracefully returns [] until backend is live
  const { forms: rsvpForms, refetch: refetchRSVPs } = useRSVPForms(space._id, "ACTIVE");
  const pinnedRSVPs = rsvpForms.filter((f) => f.pinned);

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
        </div>
        <SpaceThread key="EventThread" setShowBanner={setShowBanner} />
      </div>
    </div>
  );
};

export default EventCenterPanel;
