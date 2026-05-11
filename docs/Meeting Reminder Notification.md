# Meeting Reminder Notification — Frontend Handoff

## Status

Already implemented on the backend — no backend changes needed.

## What the backend does

A scheduler calls `sendMeetingReminderNotification` every minute for upcoming meetings.
It sends an in-app + web-push notification to every participant whose meeting starts in ~5 minutes.
The notification lands in the existing `listNotificationBell` feed.

---

## How to identify a meeting-reminder notification

When reading items from `listNotificationBell`, check:

```ts
item.type === 'Meeting' && item.tag?.startsWith('meeting-reminder-')
```

| Field | Value |
|---|---|
| `type` | `"Meeting"` |
| `subtype` | `"Reminder"` |
| `tag` | `"meeting-reminder-{meetupId}"` |
| `title` | Meeting title (e.g. `"Weekly Sync"`) |
| `message` | `"Your meeting "{title}" starts in 5 minutes."` |
| `metadata.meetId` | The meetup ID |
| `metadata.meetStatus` | `"SCHEDULED"` |
| `metadata.meetupType` | `"MEETING"` |

> `metadata` is serialised JSON — parse it with `JSON.parse(item.metadata)` before reading fields.

---

## What to render

Show a toast or bell item with a **Join** button that navigates to the meeting:

```tsx
{item.tag?.startsWith('meeting-reminder-') && (
  <NotificationItem
    title={item.title}
    message={item.message}
    action={
      <button onClick={() => navigateToMeeting(JSON.parse(item.metadata).meetId)}>
        Join now
      </button>
    }
  />
)}
```

---

## GraphQL query — no changes needed

Use the existing `listNotificationBell` query:

```graphql
query ListNotificationBell($input: NotificationBellListInput) {
  listNotificationBell(input: $input) {
    items {
      _id
      type
      subtype
      title
      message
      tag       # use this to detect meeting-reminder
      metadata  # JSON string: { meetId, meetStatus, meetupType }
      read_status
      timestamp
      createdBy { userId displayName image }
    }
    nextToken
  }
}
```

## Input shape (for reference — called by the backend scheduler, not the frontend)

```graphql
input SendMeetingReminderInput {
  tenant: String!
  meetupId: String!
  participantUserIds: [String!]!
  title: String
  message: String
  startTime: String
  requestUserId: String
}
```