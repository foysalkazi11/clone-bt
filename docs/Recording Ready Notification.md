# Recording Ready Notification — Frontend Handoff

## What changed on the backend

A new GraphQL mutation was added:

```graphql
mutation sendRecordingReadyNotification(input: SendRecordingReadyInput!): Boolean!

input SendRecordingReadyInput {
  tenant: String!
  meetupId: String!
  userId: String!
  title: String!
  downloadUrl: String!
}
```

The AV backend calls this after a recording finishes. It creates a `NotificationBell` entry for the user and fires an EventBridge event for push delivery.

**No new GraphQL types were added.** The notification lands in the existing `listNotificationBell` feed using the existing `NotificationBellItem` type.

---

## How to identify a recording-ready notification

When reading items from `listNotificationBell`, check:

```ts
item.type === 'Meeting' && item.tag?.startsWith('recording-ready-')
```

| Field | Value |
|---|---|
| `type` | `"Meeting"` |
| `subtype` | `"Notification"` |
| `tag` | `"recording-ready-{meetupId}"` |
| `link` | Direct R2 download URL |
| `metadata.meetId` | The meetup ID |
| `metadata.meetStatus` | `"ENDED"` |
| `metadata.meetupType` | `"MEETING"` |

> `metadata` is `AWSJSON` — parse it with `JSON.parse(item.metadata)` before reading fields.

---

## What to render

In the notification bell / feed, when the tag matches `recording-ready-*`, render a download action instead of a navigation link:

```tsx
{item.tag?.startsWith('recording-ready-') && item.link ? (
  <a href={item.link} download target="_blank" rel="noreferrer">
    Download recording
  </a>
) : (
  // existing navigation handling
)}
```

The `title` will be `"Recording ready: {meeting title}"` and `message` will be `"Your recording of "{title}" is ready."` — display them as-is.

---

## No subscription needed

There is no new AppSync subscription for this notification. The frontend receives it through the existing notification bell poll / `listNotificationBell` query. If real-time delivery is needed in future, a new `@aws_subscribe` subscription would need to be added on both sides.

---

## GraphQL query — no changes needed

The existing `listNotificationBell` query already returns all required fields:

```graphql
query ListNotificationBell($input: NotificationBellListInput) {
  listNotificationBell(input: $input) {
    items {
      _id
      type
      subtype
      title
      message
      link      # <-- download URL is here
      tag       # <-- use this to detect recording-ready
      metadata  # <-- AWSJSON: { meetId, meetStatus, meetupType }
      read_status
      timestamp
      createdBy { userId displayName image }
    }
    nextToken
  }
}
```