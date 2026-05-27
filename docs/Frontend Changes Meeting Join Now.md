# Frontend Changes — Meeting "Join Now" Button Visibility

## Overview

The backend now computes and streams `isJoinable` for scheduled meetings. The frontend should:

1. Read `isJoinable` from notification bell items to show/hide the **Join Now** button
2. Subscribe to `onMeetJoinableStatusChanged` to update that button in real time when the Meeting service closes a meeting
3. Optionally read `isJoinable` from `BasicMeetup` on the meet detail / meet list pages

---

## 1. Notification Bell Items — `listNotificationBell`

### What changed

`NotificationBellItem` now includes `isJoinable: Boolean`.

- `null` — not a meeting notification, no Join Now button
- `true` — meeting is active, show Join Now button
- `false` — meeting is closed (or not found), hide Join Now button

### GraphQL query update

Add `isJoinable` to your `listNotificationBell` query:

```graphql
query ListNotificationBell($limit: Int, $nextToken: String, $unreadOnly: Boolean) {
  listNotificationBell(limit: $limit, nextToken: $nextToken, unreadOnly: $unreadOnly) {
    nextToken
    items {
      _id
      type
      subtype
      title
      message
      timestamp
      priority
      read_status
      metadata
      icon
      link
      tag
      badge
      is_archived
      isJoinable          # <-- ADD THIS
      createdBy {
        userId
        displayName
        image
      }
      userList {
        userId
        read_status
        readAt
      }
    }
  }
}
```

### Usage

```tsx
// Show Join Now button only when isJoinable is explicitly true
{item.type === 'Meeting' && item.isJoinable === true && (
  <JoinNowButton meetId={item.metadata?.meetId} />
)}
```

---

## 2. Real-Time Subscription — `onMeetJoinableStatusChanged`

### What changed

New subscription that fires whenever the Meeting service changes a meeting's status (most importantly to `CLOSED`). This is how the Join Now button disappears in real time without a page refresh.

### New GraphQL type

```graphql
type MeetJoinableStatus {
  tenantId: String!
  meetId: String!
  isJoinable: Boolean!
}
```

### Subscription definition

```graphql
subscription OnMeetJoinableStatusChanged($tenantId: String!) {
  onMeetJoinableStatusChanged(tenantId: $tenantId) {
    tenantId
    meetId
    isJoinable
  }
}
```

### Usage

Subscribe once when the notification bell (or any meeting view) mounts. When an event arrives, find all notification items or meet cards whose `metadata.meetId` matches and update their local `isJoinable` state.

```tsx
useEffect(() => {
  const sub = API.graphql(
    graphqlOperation(ON_MEET_JOINABLE_STATUS_CHANGED, { tenantId })
  ).subscribe({
    next: ({ value }) => {
      const { meetId, isJoinable } = value.data.onMeetJoinableStatusChanged;
      // Update any notification items or meet cards that match this meetId
      setNotifications(prev =>
        prev.map(item =>
          item.metadata?.meetId === meetId ? { ...item, isJoinable } : item
        )
      );
    },
    error: (err) => console.warn('onMeetJoinableStatusChanged error', err),
  });

  return () => sub.unsubscribe();
}, [tenantId]);
```

> **Important:** Subscribe at the tenant level, not per-notification-item. One subscription covers all meetings for the tenant.

---

## 3. Meet Detail / Meet List Pages — `BasicMeetup`

### What changed

`BasicMeetup` now includes `isJoinable: Boolean`.

Logic applied by the backend:
- `false` if `meetStatus === 'CLOSED'`
- For scheduled meetings (`isScheduleMeetup = true`): `true` only when server time ≥ scheduled start − 5 minutes
- For non-scheduled meetings: `true` as long as not CLOSED

### GraphQL query update

Add `isJoinable` wherever you query `BasicMeetup` (meet list, meet detail, meetInfo inside messages):

```graphql
# Example: getMeetUpList / getAMeetInfo
meetInfo {
  _id
  meetId
  name
  meetStatus
  isScheduleMeetup
  scheduleMessageSetting {
    date
    time
    duration
  }
  isJoinable          # <-- ADD THIS
}
```

### Usage

```tsx
// On meet detail page or meet list card
{meet.isJoinable && (
  <JoinNowButton meetId={meet.meetId} />
)}
```

---

## 4. Summary of `isJoinable` Sources

| Location | Where `isJoinable` comes from | When to use |
|---|---|---|
| `listNotificationBell` → `NotificationBellItem` | Live DB lookup on every list call | Notification bell panel |
| `onMeetJoinableStatusChanged` subscription | Real-time push from Meeting service | Keeps bell panel in sync without refetch |
| `listMeetUps` / `getAMeetInfo` → `BasicMeetup` | Computed from schedule + status | Meet list / detail pages |

---

## 5. Behaviour Summary

| Scenario | `isJoinable` |
|---|---|
| Scheduled meeting, more than 5 min before start | `false` |
| Scheduled meeting, within 5 min of start (or started) | `true` |
| Meeting service sends CLOSED event | `false` (real-time via subscription) |
| Non-scheduled meeting (MEET_NOW, MEET, etc.) | `true` until CLOSED |
| Meeting not found in DB | `false` |
| Non-meeting notification item | `null` |