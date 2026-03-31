"use client";

import { useQuery } from "@apollo/client";
import { useSpace } from "context/Space.context";
import { useRoom } from "context/Room.context";
import { useParams, useRouter } from "next/navigation";
import { GET_MEETUP_LIST } from "@graphql/meetup.graphql";
import { GET_SPACE_BLOGS } from "@graphql/blog.graphql";
import { GET_EVENT_ACTIVITY } from "@graphql/event.graphql";
import { MeetStatusEnum } from "@type/graphql";
import styles from "./EventFocusPanel.module.scss";

const MEETUP_TYPE_COLORS: Record<string, { bg: string; text: string }> = {
  meet: { bg: "#dcfce7", text: "#15803d" },
  meetings: { bg: "#dbeafe", text: "#1d4ed8" },
  broadCast: { bg: "#f3e8ff", text: "#7c3aed" },
  webinars: { bg: "#fef3c7", text: "#92400e" },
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

const AVATAR_COLORS = ["#2dd4bf", "#fb923c", "#818cf8", "#f472b6", "#34d399", "#fbbf24"];

const ACTIVITY_TYPE_ICONS: Record<string, string> = {
  REGISTRATION: "🎟",
  DONATION: "💝",
  MEETUP_START: "🎙",
  MEETUP_END: "✅",
  POST: "📝",
  ANNOUNCEMENT: "📣",
};

const EventFocusPanel = (): React.ReactElement => {
  const { space } = useSpace();
  const room = useRoom();
  const router = useRouter();
  const params = useParams<{ tenant: string; space: string; room: string }>();

  // Fetch meetups for this space
  const { data: meetupData, loading: meetupsLoading } = useQuery(GET_MEETUP_LIST, {
    variables: { input: { space: space._id, room: room?._id, limit: 5 } },
    skip: !space._id,
  });

  // Fetch recent posts/blogs for this space
  const { data: blogData, loading: blogsLoading } = useQuery(GET_SPACE_BLOGS, {
    variables: { input: { spaceId: space._id, chatId: room?._id, limit: 5 } },
    skip: !space._id,
  });

  // Fetch recent activity feed — gracefully returns [] until backend is wired
  const { data: activityData, loading: activityLoading } = useQuery(GET_EVENT_ACTIVITY, {
    variables: { input: { spaceId: space._id, limit: 10 } },
    skip: !space._id,
    errorPolicy: "ignore",
  });

  const meetups = meetupData?.getMeetUpList ?? [];
  const blogs = blogData?.getAllSpaceBlogs?.blogs ?? [];
  const activityItems: Array<{
    _id: string;
    type: string;
    actorName: string;
    message: string;
    createdAt: string;
  }> = activityData?.getEventActivity?.items ?? [];

  const navigateToMeetup = (meetup: typeof meetups[number]): void => {
    const slug = meetup.slug || meetup.meetId || meetup._id;
    router.push(`/${params.tenant}/${params.space}/${params.room}/meetups/${slug}/stream`);
  };

  const navigateToBlog = (blogId: string): void => {
    router.push(`/${params.tenant}/${params.space}/${params.room}/blogs/${blogId}`);
  };

  return (
    <div className={styles.focus}>
      {/* Upcoming Meetups */}
      <h3 className={styles.focus__sectionTitle}>Upcoming Meetups</h3>

      <div className={styles.focus__meetups}>
        {meetupsLoading && (
          <div className={styles.focus__empty}>Loading meetups...</div>
        )}
        {!meetupsLoading && meetups.length === 0 && (
          <div className={styles.focus__empty}>No meetups scheduled yet</div>
        )}
        {meetups.map((meetup) => {
          const typeKey = meetup.meetupType || "meetings";
          const colors = MEETUP_TYPE_COLORS[typeKey] || MEETUP_TYPE_COLORS.meetings;
          const isActive = meetup.meetStatus === MeetStatusEnum.Started;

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
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>{formatDate(meetup.startedTime || meetup.createdAt)}</span>
                  </div>
                )}
                {meetup.participants && meetup.participants.length > 0 && (
                  <div className={styles.focus__cardMetaItem}>
                    <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>{meetup.participants.length} participants</span>
                  </div>
                )}
              </div>

              {isActive ? (
                <button
                  type="button"
                  className={styles.focus__cardBtnPrimary}
                  onClick={() => navigateToMeetup(meetup)}
                >
                  Join Meetup
                </button>
              ) : (
                <button
                  type="button"
                  className={styles.focus__cardBtnOutline}
                  onClick={() => navigateToMeetup(meetup)}
                >
                  View Details
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Recent Posts */}
      <div className={styles.focus__activityHeader}>
        <h3 className={styles.focus__sectionTitle}>Recent Posts</h3>
        {blogs.length > 0 && (
          <button
            type="button"
            className={styles.focus__viewAll}
            onClick={() => router.push(`/${params.tenant}/${params.space}/${params.room}/blogs`)}
          >
            View all
          </button>
        )}
      </div>

      <div className={styles.focus__activity}>
        {blogsLoading && (
          <div className={styles.focus__empty}>Loading posts...</div>
        )}
        {!blogsLoading && blogs.length === 0 && (
          <div className={styles.focus__empty}>No posts yet</div>
        )}
        {blogs.map((blog, i) => {
          const authorName = blog.author?.displayName
            || `${blog.author?.firstName || ""} ${blog.author?.lastName || ""}`.trim()
            || "Unknown";

          return (
            <div
              key={blog._id}
              className={styles.focus__activityItem}
              onClick={() => navigateToBlog(blog._id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === "Enter") navigateToBlog(blog._id); }}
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

      {/* Activity Feed */}
      {(activityLoading || activityItems.length > 0) && (
        <>
          <h3 className={styles.focus__sectionTitle} style={{ marginTop: "2rem" }}>Activity</h3>
          <div className={styles.focus__activity}>
            {activityLoading && (
              <div className={styles.focus__empty}>Loading activity...</div>
            )}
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
        </>
      )}
    </div>
  );
};

export default EventFocusPanel;
