# Mark Notification as Read — Frontend Handoff

Two new mutations were added. Use them instead of the old `markNotificationBellAsRead` mutation wherever possible — each one has a single clear purpose.

---

## Mutations

### Mark a single notification as read

Call this when the user clicks or opens one notification.

```graphql
mutation MarkSingleNotificationAsRead($input: MarkSingleNotificationInput!) {
  markSingleNotificationAsRead(input: $input) {
    success
    modifiedCount
  }
}
```

```graphql
input MarkSingleNotificationInput {
  notificationId: String!   # the _id from the NotificationBellItem
}
```

**Example call:**
```ts
await client.mutate({
  mutation: MARK_SINGLE_NOTIFICATION_AS_READ,
  variables: { input: { notificationId: item._id } },
});
```

`modifiedCount` will be `1` on success, `0` if the notification was already read or does not belong to the current user.

---

### Mark all notifications as read

Call this when the user clicks "Mark all as read" in the bell dropdown.

```graphql
mutation MarkAllNotificationsAsRead {
  markAllNotificationsAsRead {
    success
    modifiedCount
  }
}
```

No input required — the backend uses the logged-in user's identity from the JWT to scope the update.

**Example call:**
```ts
await client.mutate({ mutation: MARK_ALL_NOTIFICATIONS_AS_READ });
```

`modifiedCount` is the number of notifications that were previously unread and are now marked read. It will be `0` if the bell was already clear.

---

## Response type (same for both mutations)

```graphql
type MarkNotificationBellAsReadResult {
  success: Boolean!
  modifiedCount: Int!
}
```

| Field | What it means |
|---|---|
| `success` | Always `true` if the mutation did not throw. Use this to confirm the call completed. |
| `modifiedCount` | How many notification records were actually updated. `0` means nothing changed (already read, or ID not found). |

---

## What to do after each mutation

### After `markSingleNotificationAsRead`

Update the item in local state immediately (optimistic update) — set `read_status: true` on the matching `_id`. Do not refetch the full list.

```ts
// Apollo example — optimistic update
cache.modify({
  id: cache.identify({ __typename: 'NotificationBellItem', _id: item._id }),
  fields: {
    read_status: () => true,
  },
});
```

### After `markAllNotificationsAsRead`

Reset `read_status: true` on every item in the cached bell list, and set the unread badge count to `0`.

```ts
// Simpler approach: just refetch the bell list
await client.refetchQueries({ include: ['ListNotificationBell'] });
```

---

## When to call each

| User action | Mutation to call |
|---|---|
| User clicks a single notification item | `markSingleNotificationAsRead` |
| User opens the notification panel (optional — mark on view) | `markSingleNotificationAsRead` per visible item |
| User clicks "Mark all as read" button | `markAllNotificationsAsRead` |

---

## Note on the old mutation

The original `markNotificationBellAsRead` (with the `markAll` flag) still exists and still works. The new mutations are cleaner replacements — prefer them for new code.