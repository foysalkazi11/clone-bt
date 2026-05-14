# Recording Ready Notification — Frontend Handoff

## What was added

A dedicated HTTP endpoint that the meeting service calls after a recording finishes processing. The frontend does **not** call anything — it only needs to **receive and display** the resulting notification.

---

## How the notification reaches the frontend

```
Meeting service
  → POST /recording-ready  (MeetingReminderEndpoint Lambda — HTTP, no AppSync)
    → backend fires EventBridge event
      → NotificationEventProcessor Lambda runs

          Path A — Pusher configured (real-time)
            → triggers event "notification" on Pusher channel "user-{userId}"
            → frontend receives it instantly via Pusher subscription

          Path B — Pusher not configured (fallback)
            → POST /api/v1/push-notification  (browser push via service worker)

          Always (both paths)
            → POST /api/v1/notifications  (persists to the bell feed)
```

**There is no AppSync subscription for this.** Do not wait for a WebSocket event — it will never come.

---

## Real-time: Pusher (Path A)

If the app uses Pusher, the notification arrives on this channel/event:

| | Value |
|---|---|
| Channel | `user-{userId}` (the logged-in user's ID) |
| Event | `notification` |

The payload is the same shape as all other Pusher notification payloads. Identify a recording-ready notification by checking:

```ts
payload.tag?.startsWith('recording-ready-')
// or
payload.metadata?.meetStatus === 'ENDED'
```

Full payload shape:

```ts
{
  type: 'Meeting',
  subtype: 'Notification',
  title: 'Recording ready: <meeting title>',
  message: 'Your recording of "<meeting title>" is ready.',
  link: '<direct download URL>',
  tag: 'recording-ready-<meetupId>',
  metadata: {
    meetId: '<meetupId>',
    meetStatus: 'ENDED',
    meetupType: 'MEETING',
  },
  read_status: false,
  _id: '<bell entry ID>',   // use this to mark as read later
}
```

When this arrives, show a toast / in-app alert with a download button pointing to `payload.link`.

---

## Bell feed: listNotificationBell (both paths)

The notification is always persisted to the bell feed — no query changes needed. The existing `listNotificationBell` query already returns all required fields:

```graphql
query ListNotificationBell($input: NotificationBellListInput) {
  listNotificationBell(input: $input) {
    items {
      _id
      type
      subtype
      title
      message
      link        # the download URL
      tag         # "recording-ready-{meetupId}" — use this to detect
      metadata    # AWSJSON — parse before reading: { meetId, meetStatus, meetupType }
      read_status
      timestamp
      createdBy { userId displayName image }
    }
    nextToken
  }
}
```

> `metadata` is `AWSJSON` — always parse it: `const meta = JSON.parse(item.metadata)` before accessing `meta.meetId` etc.

---

## How to detect a recording-ready item

```ts
const isRecordingReady = (item: NotificationBellItem) =>
  item.tag?.startsWith('recording-ready-');
```

| Field | Value |
|---|---|
| `type` | `"Meeting"` |
| `subtype` | `"Notification"` |
| `tag` | `"recording-ready-{meetupId}"` |
| `link` | Direct download URL |
| `metadata.meetId` | The meetup ID |
| `metadata.meetStatus` | `"ENDED"` |
| `metadata.meetupType` | `"MEETING"` |

---

## What to render

In the bell list, render a download link instead of a navigation link when the tag matches:

```tsx
{isRecordingReady(item) && item.link ? (
  <a href={item.link} download target="_blank" rel="noreferrer">
    Download recording
  </a>
) : (
  // existing navigation handling
)}
```

`title` is always `"Recording ready: {meeting title}"` and `message` is always `"Your recording of "{title}" is ready."` — display them as-is.

---

## Meeting service HTTP call (reference only)

The meeting service POSTs to this endpoint — the frontend never calls it:

```
POST <MEETING_REMINDER_ENDPOINT_URL>recording-ready
Content-Type: application/json
X-Api-Key: <MEETING_REMINDER_API_KEY>   (if configured)

{
  "tenant": "<tenantId>",
  "meetupId": "<meetupId>",
  "userId": "<userId of the recorder>",
  "title": "<meeting title>",
  "downloadUrl": "<recording download URL>"
}
```