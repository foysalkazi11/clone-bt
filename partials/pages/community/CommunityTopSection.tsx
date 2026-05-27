"use client";

import React, { useMemo } from "react";
import { useRouter, useParams } from "next/navigation";
import CommunityActivityHeader from "./CommunityActivityHeader";
import PinStrip, { PinItem } from "./PinStrip.component";
import { useSpace } from "context/Space.context";
import { useRSVPForms } from "hooks/api/useRSVP";
import { usePanel } from "context/Panel.context";
import { useHubCampaigns } from "hooks/api/useShop";
import { useTenant } from "context/Tenant.context";
import { useSpaceGalleries } from "hooks/api/useGallery";
import { useFitContext } from "context/Fit.context";
import routes from "routes";

function formatDate(dateStr: string | null | undefined): string {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

type CommunityTopSectionProps = {
  showBanner: boolean;
};

const CommunityTopSection = ({ showBanner }: CommunityTopSectionProps): React.ReactElement => {
  const { space, id: spaceId } = useSpace();
  const router = useRouter();
  const params = useParams<{ tenant: string; space: string; room: string }>();
  const { id: tenantId } = useTenant();
  const { openPanel, openShop } = usePanel();

  const { forms: rsvpForms } = useRSVPForms(space._id, "ACTIVE");
  const pinnedRSVPs = rsvpForms.filter((f) => f.pinned);

  const { campaigns: allCampaigns } = useHubCampaigns(tenantId);
  const pinnedCampaigns = allCampaigns.filter((c) => c.isPublished && c.isActive);

  const { photoAlbumEnabled } = useFitContext();
  const { galleries: allGalleries } = useSpaceGalleries(
    photoAlbumEnabled ? space._id : "",
    true,
  );

  const pinItems = useMemo((): PinItem[] => {
    const items: PinItem[] = [];

    items.push({
      id: `meetup-${spaceId}`,
      type: "meetup",
      title: "Virtual Welcome Session",
      subtitle: "Today 7:00 PM",
      ctaLabel: "Join",
      onCta: () =>
        router.push(
          `/${params.tenant}/${params.space}/${params.room}/${routes.library.meetups}`,
        ),
    });

    pinnedRSVPs.forEach((form) => {
      items.push({
        id: form._id,
        type: "rsvp",
        title: form.title,
        subtitle: formatDate(form.targetDate),
        ctaLabel: "RSVP",
        onCta: () =>
          router.push(
            `/${params.tenant}/${params.space}/${params.room}/rsvp`,
          ),
      });
    });

    pinnedCampaigns.forEach((c) => {
      const productCount = c.productIds.length;
      const groupDiscount = c.discounts.find((d) => d.scope === "group" && d.type === "percent");
      const subtitleParts: string[] = [
        `${productCount} item${productCount !== 1 ? "s" : ""}`,
      ];
      if (groupDiscount) subtitleParts.push(`${groupDiscount.value}% off`);
      if (c.endDate) subtitleParts.push(`End ${formatDate(c.endDate)}`);
      items.push({
        id: c._id,
        type: "campaign",
        title: c.name,
        subtitle: subtitleParts.join(" · "),
        ctaLabel: "Shop",
        onCta: () => {
          openPanel("right");
          openShop(c._id);
        },
      });
    });

    allGalleries.forEach((gallery) => {
      items.push({
        id: gallery._id,
        type: "gallery",
        title: gallery.name,
        subtitle: `${gallery.photoCount} photo${gallery.photoCount !== 1 ? "s" : ""}`,
        ctaLabel: "View",
        onCta: () =>
          router.push(
            `/${params.tenant}/${params.space}/${params.room}/${routes.library.album}`,
          ),
      });
    });

    return items;
  }, [
    spaceId,
    pinnedRSVPs,
    pinnedCampaigns,
    allGalleries,
    router,
    params,
    openPanel,
    openShop,
  ]);

  return (
    <>
      <div
        style={{
          maxHeight: showBanner ? "20rem" : "0",
          overflow: "hidden",
          transition: "max-height 0.3s ease",
          flexShrink: 0,
        }}
      >
        <CommunityActivityHeader />
      </div>
      {pinItems.length > 0 && (
        <PinStrip items={pinItems} spaceId={space._id} />
      )}
    </>
  );
};

export default CommunityTopSection;
