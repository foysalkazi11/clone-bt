"use client";

import { useQuery } from "@apollo/client";
import { useSpace } from "context/Space.context";
import { useRoom } from "context/Room.context";
import { useTenant } from "context/Tenant.context";
import { useParams, useRouter } from "next/navigation";
import { GET_MEETUP_LIST } from "@graphql/meetup.graphql";
import { GET_SPACE_BLOGS } from "@graphql/blog.graphql";
import { GET_EVENT_ACTIVITY } from "@graphql/event.graphql";
import { GET_SPACE_MEMBERS } from "@graphql/participant.graphql";
import { MeetStatusEnum, FileBundleSortEnum } from "@type/graphql";
import { useUser } from "context/Auth.context";
import { useRSVPForms } from "hooks/api/useRSVP";
import { useHubCampaigns } from "hooks/api/useShop";
import { useSpaceGalleries } from "hooks/api/useGallery";
import { useFitContext } from "context/Fit.context";
import { usePanel } from "context/Panel.context";
import { format } from "date-fns";
import routes from "routes";
import GalleryDashCard from "./GalleryDashCard.component";
import CampaignDashCard from "./CampaignDashCard.component";
import styles from "./CommunityFocusPanel.module.scss";

const MEETUP_TYPE_COLORS: Record<string, { bg: string; text: string }> = {
  meet:      { bg: "#dcfce7", text: "#15803d" },
  meetings:  { bg: "#dbeafe", text: "#1d4ed8" },
  broadCast: { bg: "#f3e8ff", text: "#7c3aed" },
  webinars:  { bg: "#fef3c7", text: "#92400e" },
};

const AVATAR_COLORS = ["#2dd4bf", "#fb923c", "#818cf8", "#f472b6", "#34d399", "#fbbf24"];

const ACTIVITY_TYPE_ICONS: Record<string, string> = {
  REGISTRATION:  "🎟",
  DONATION:      "💝",
  MEETUP_START:  "🎙",
  MEETUP_END:    "✅",
  POST:          "📝",
  ANNOUNCEMENT:  "📣",
};

function formatDate(dateStr: string | null | undefined): string {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
}

function formatShortDate(dateStr: string | null | undefined): string {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function getInitials(name: string): string {
  return name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);
}

// ─── Empty State ─────────────────────────────────────────────────────────────

interface EmptyStateProps {
  icon: React.ReactElement;
  message: string;
  ctaLabel?: string;
  onCta?: () => void;
}

const EmptyState = ({ icon, message, ctaLabel, onCta }: EmptyStateProps) => (
  <div className={styles.focus__emptyState}>
    <span className={styles.focus__emptyIcon}>{icon}</span>
    <p className={styles.focus__emptyMsg}>{message}</p>
    {ctaLabel && onCta && (
      <button type="button" className={styles.focus__emptyCta} onClick={onCta}>
        {ctaLabel}
      </button>
    )}
  </div>
);

// ─── Section Header ───────────────────────────────────────────────────────────

interface SectionHeaderProps {
  title: string;
  onViewAll?: () => void;
}

const SectionHeader = ({ title, onViewAll }: SectionHeaderProps) => (
  <div className={styles.focus__sectionHeader}>
    <h3 className={styles.focus__sectionTitle}>{title}</h3>
    {onViewAll && (
      <button type="button" className={styles.focus__viewAll} onClick={onViewAll}>
        View all
      </button>
    )}
  </div>
);

// ─── Main Component ───────────────────────────────────────────────────────────

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

const CommunityFocusPanel = (): React.ReactElement => {
  const { space } = useSpace();
  const room = useRoom();
  const { id: tenantId } = useTenant();
  const currentUser = useUser();
  const firstName = currentUser.name.split(" ")[0] || "";
  const { openPanel, openShop } = usePanel();
  const router = useRouter();
  const params = useParams<{ tenant: string; space: string; room: string }>();

  // Meetups
  const { data: meetupData, loading: meetupsLoading } = useQuery(GET_MEETUP_LIST, {
    variables: { input: { space: space._id, room: room?._id, limit: 3 } },
    skip: !space._id,
  });

  // Blogs
  const { data: blogData, loading: blogsLoading } = useQuery(GET_SPACE_BLOGS, {
    variables: { input: { spaceId: space._id, chatId: room?._id, limit: 5 } },
    skip: !space._id,
  });

  // Activity feed
  const { data: activityData } = useQuery(GET_EVENT_ACTIVITY, {
    variables: { input: { spaceId: space._id, limit: 10 } },
    skip: !space._id,
    errorPolicy: "ignore",
  });

  // Recent members
  const { data: membersData, loading: membersLoading } = useQuery(GET_SPACE_MEMBERS, {
    variables: {
      spaceId: space._id,
      page: 1,
      sortBy: FileBundleSortEnum.Descending,
      searchTerm: "",
    },
    skip: !space._id,
  });

  // Pinned RSVPs
  const { forms: rsvpForms } = useRSVPForms(space._id, "ACTIVE");
  const pinnedRSVPs = rsvpForms.filter((f) => f.pinned);

  // Active campaigns
  const { campaigns: allCampaigns } = useHubCampaigns(tenantId);
  const activeCampaigns = allCampaigns.filter((c) => c.isPublished && c.isActive).slice(0, 3);

  // Galleries
  const { photoAlbumEnabled } = useFitContext();
  const { galleries: allGalleries } = useSpaceGalleries(
    photoAlbumEnabled ? space._id : "",
    true,
  );
  const dashGalleries = allGalleries.slice(0, 2);

  const meetups = meetupData?.getMeetUpList ?? [];
  const blogs = blogData?.getAllSpaceBlogs?.blogs ?? [];
  const activityItems: Array<{
    _id: string; type: string; actorName: string; message: string; createdAt: string;
  }> = activityData?.getEventActivity?.items ?? [];
  const members = (membersData?.getAllMembersOfASpace?.users ?? []).slice(0, 6);
  const totalMembers = membersData?.getAllMembersOfASpace?.total ?? 0;

  const nav = (path: string) => router.push(`/${params.tenant}/${params.space}/${params.room}/${path}`);

  return (
    <div className={styles.focus}>
      {/* Dashboard header */}
      <div className={styles.focus__dashHeader}>
        <p className={styles.focus__dashLabel}>
          {getGreeting()}{firstName ? `, ${firstName}` : ""}
        </p>
        <p className={styles.focus__dashDate}>{format(new Date(), "EEE, MMM d")}</p>
      </div>

      {/* Quick RSVP — only when pinned RSVPs exist */}
      {pinnedRSVPs.length > 0 && (
        <section className={styles.focus__section}>
          <SectionHeader title="RSVPs" onViewAll={() => nav("rsvp")} />
          <div className={styles.focus__rsvpList}>
            {pinnedRSVPs.map((form) => (
              <button
                key={form._id}
                type="button"
                className={styles.focus__rsvpItem}
                onClick={() => nav("rsvp")}
              >
                <span className={styles.focus__rsvpDot} />
                <span className={styles.focus__rsvpTitle}>{form.title}</span>
                <span className={styles.focus__rsvpBadge}>RSVP</span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Upcoming Meetups — hidden when empty */}
      {(meetupsLoading || meetups.length > 0) && (
      <section className={styles.focus__section}>
        <SectionHeader title="Upcoming Meetups" onViewAll={() => nav(routes.library.meetups)} />
        {meetupsLoading && <div className={styles.focus__empty}>Loading...</div>}
        {meetups.map((meetup) => {
          const typeKey = meetup.meetupType || "meetings";
          const colors = MEETUP_TYPE_COLORS[typeKey] || MEETUP_TYPE_COLORS.meetings;
          const isActive = meetup.meetStatus === MeetStatusEnum.Started;
          const slug = meetup.slug || meetup.meetId || meetup._id;
          return (
            <div
              key={meetup._id}
              className={`${styles.focus__card} ${!isActive ? styles["focus__card--dim"] : ""}`}
            >
              <div className={styles.focus__cardHeader}>
                <div className={styles.focus__cardInfo}>
                  <h4 className={styles.focus__cardTitle}>{meetup.name}</h4>
                  {meetup.description && (
                    <p className={styles.focus__cardDesc}>{meetup.description}</p>
                  )}
                </div>
                <span
                  className={styles.focus__cardBadge}
                  style={{ background: colors.bg, color: colors.text }}
                >
                  {typeKey}
                </span>
              </div>
              <div className={styles.focus__cardMeta}>
                {(meetup.startedTime || meetup.createdAt) && (
                  <div className={styles.focus__cardMetaItem}>
                    <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>{formatDate(meetup.startedTime || meetup.createdAt)}</span>
                  </div>
                )}
              </div>
              {isActive ? (
                <button type="button" className={styles.focus__cardBtnPrimary}
                  onClick={() => nav(`${routes.library.meetups}/${slug}/stream`)}>
                  Join Meetup
                </button>
              ) : (
                <button type="button" className={styles.focus__cardBtnOutline}
                  onClick={() => nav(`${routes.library.meetups}/${slug}/stream`)}>
                  View Details
                </button>
              )}
            </div>
          );
        })}
      </section>
      )}

      {/* Members — hidden when empty */}
      {(membersLoading || members.length > 0) && (
      <section className={styles.focus__section}>
        <SectionHeader
          title={`Members · ${totalMembers}`}
          onViewAll={totalMembers > 0 ? () => nav(routes.library.participants) : undefined}
        />
        {membersLoading && <div className={styles.focus__empty}>Loading...</div>}
        {false && (
          <EmptyState
            icon={
              <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            }
            message="No members yet"
            ctaLabel="Invite members"
            onCta={() => nav(routes.library.participants)}
          />
        )}
        {members.length > 0 && (
          <div className={styles.focus__members}>
            {members.map((u, i) => {
              const name = u.member?.displayName
                || `${u.member?.firstName || ""} ${u.member?.lastName || ""}`.trim()
                || "Member";
              const initials = getInitials(name);
              const bg = AVATAR_COLORS[i % AVATAR_COLORS.length];
              return (
                <div key={u.member?._id ?? i} className={styles.focus__member}>
                  {u.member?.image ? (
                    <img
                      src={u.member.image}
                      alt={name}
                      className={styles.focus__memberAvatar}
                    />
                  ) : (
                    <div
                      className={styles.focus__memberAvatar}
                      style={{ background: bg }}
                    >
                      {initials}
                    </div>
                  )}
                  <span className={styles.focus__memberName}>{name.split(" ")[0]}</span>
                </div>
              );
            })}
          </div>
        )}
      </section>
      )}

      {/* Active Campaigns */}
      {activeCampaigns.length > 0 && (
        <section className={styles.focus__section}>
          <SectionHeader title="Active Campaigns" />
          <div className={styles.focus__campaignList}>
            {activeCampaigns.map((c) => (
              <CampaignDashCard
                key={c._id}
                campaign={c}
                onClick={() => { openPanel("right"); openShop(c._id); }}
              />
            ))}
          </div>
        </section>
      )}

      {/* Galleries */}
      {dashGalleries.length > 0 && (
        <section className={styles.focus__section}>
          <SectionHeader title="Galleries" />
          <div className={styles.focus__campaignList}>
            {dashGalleries.map((g) => (
              <GalleryDashCard
                key={g._id}
                gallery={g}
                onClick={() => { openPanel("right"); nav(routes.library.album); }}
              />
            ))}
          </div>
        </section>
      )}

      {/* Recent Posts */}
      <section className={styles.focus__section}>
        <SectionHeader
          title="Recent Posts"
          onViewAll={blogs.length > 0 ? () => nav(routes.library.blogs) : undefined}
        />
        {blogsLoading && <div className={styles.focus__empty}>Loading...</div>}
        {!blogsLoading && blogs.length === 0 && (
          <EmptyState
            icon={
              <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            }
            message="No posts yet"
            ctaLabel="Create a post"
            onCta={() => nav(routes.library.blogs)}
          />
        )}
        <div className={styles.focus__activity}>
          {blogs.map((blog, i) => {
            const authorName = blog.author?.displayName
              || `${blog.author?.firstName || ""} ${blog.author?.lastName || ""}`.trim()
              || "Unknown";
            return (
              <div
                key={blog._id}
                className={styles.focus__activityItem}
                onClick={() => nav(`blogs/${blog._id}`)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === "Enter") nav(`blogs/${blog._id}`); }}
              >
                <div
                  className={styles.focus__activityAvatar}
                  style={{ background: AVATAR_COLORS[i % AVATAR_COLORS.length] }}
                >
                  {getInitials(authorName)}
                </div>
                <div className={styles.focus__activityInfo}>
                  <span className={styles.focus__activityName}>{blog.title || "Untitled Post"}</span>
                  <span className={styles.focus__activityAction}>
                    {authorName} &middot; {formatShortDate(blog.updatedAt || blog.createdAt)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Activity Feed — only when populated */}
      {activityItems.length > 0 && (
        <section className={styles.focus__section}>
          <h3 className={styles.focus__sectionTitle}>Activity</h3>
          <div className={styles.focus__activity}>
            {activityItems.map((item, i) => (
              <div key={item._id} className={styles.focus__activityItem}>
                <div
                  className={styles.focus__activityAvatar}
                  style={{ background: AVATAR_COLORS[i % AVATAR_COLORS.length], fontSize: "1rem" }}
                >
                  {ACTIVITY_TYPE_ICONS[item.type] ?? "📌"}
                </div>
                <div className={styles.focus__activityInfo}>
                  <span className={styles.focus__activityName}>{item.message}</span>
                  <span className={styles.focus__activityAction}>
                    {item.actorName} &middot; {formatShortDate(item.createdAt)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default CommunityFocusPanel;
