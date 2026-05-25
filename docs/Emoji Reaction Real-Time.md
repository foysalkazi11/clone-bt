# Emoji Reaction Real-Time — Frontend Handoff

**Status:** Backend deployed / ready. **Frontend not updated yet** — reactions will not appear live for other users until the items below are implemented.

**Backend behavior today:** `addEmojis` (alias `toggleReaction`) saves to MongoDB and returns `"Done"`. A **silent** internal mutation `updateMessageSubscription` pushes the updated message to AppSync subscriptions (same pattern as `editAMeetForStream` — update only, no new-message notification).

---

## 1. What does NOT change

| Item | Action |
|------|--------|
| `addEmojis` / `ToggleReaction` mutation | **Keep as-is** |
| Mutation response | Still `"Done"` — not a full `Message` |
| Auth headers | Unchanged (`authorization`, `tenant_id`) |

```graphql
mutation ToggleReaction($input: AddEmojiInput!) {
  toggleReaction: addEmojis(input: $input)
}
```

```json
{
  "input": {
    "messageId": "<message _id>",
    "space": "home",
    "room": "<optional room slug>",
    "name": "pray",
    "emoji": "🙏",
    "emojiCode": "1f64f",
    "skinTone": "neutral",
    "image": "https://..."
  }
}
```

---

## 2. Why it “does not work” without frontend work

1. Mutation only returns `"Done"` — other clients never see updated `emojis` unless they **refetch** or receive a **subscription** event.
2. Backend publishes via **`updateMessageSubscription`** on existing subscription channels.
3. If the client **only appends** subscription payloads as new messages, or **only plays sound** on every event, reactions will not merge correctly (or will feel broken).

**Until frontend implements Section 4, only the user who clicked may see the reaction (optimistic UI or refetch).**

---

## 3. Backend subscription wiring (reference)

These subscriptions receive `updateMessageSubscription` events (in addition to their existing mutations):

| Subscription | Args | Use on screen |
|--------------|------|----------------|
| `onCreateHomeMessage` | `chatId`, `tenantId` | Home feed / home chat |
| `onCreateMessageBySpaceId` | `space`, `tenantId` | Space-level message stream |
| `onCreateMessageByRoom` | `space`, `room` | Room channel |
| `onUserMessageCreatedByParticipant` | `tenantId`, `chatId` | DM / group chat thread |

`createHomeMessage` is still used for **new** messages (may play sound).  
`updateMessageSubscription` is for **updates** to an existing message (reactions) — **no sound**.

---

## 4. Required frontend implementation

### 4.1 One shared handler for all message subscriptions

Use the **same logic** you use (or should use) for `editAMeetForStream`: **merge by `_id`**, do not treat as a new message.

```ts
type Message = {
  _id: string;
  emojis?: Array<{
    emojiCode: string;
    emojiCount?: number;
    emoji?: string;
    name?: string;
    image?: string;
    skinTone?: string;
    userList?: Array<{ userId: string }>;
  }>;
  // ...other fields
};

function handleIncomingMessage(
  payload: Message,
  messages: Message[],
  options: { allowNewMessageSound: boolean },
): Message[] {
  const idx = messages.findIndex((m) => m._id === payload._id);

  if (idx >= 0) {
    // EXISTING MESSAGE — silent update (reaction, meet edit, etc.)
    const next = [...messages];
    next[idx] = {
      ...next[idx],
      ...payload,
      emojis: payload.emojis ?? next[idx].emojis,
    };
    return next;
  }

  // NEW MESSAGE
  if (options.allowNewMessageSound) {
    playNewMessageSound();
    incrementUnreadIfNeeded();
  }
  return [...messages, payload];
}
```

Call this from:

- `onCreateHomeMessage`
- `onCreateMessageBySpaceId`
- `onCreateMessageByRoom`
- `onUserMessageCreatedByParticipant`

For **new** messages only, pass `allowNewMessageSound: true` when the event is from a true create (`createMessage` / `createHomeMessage` with a new `_id`).  
For **updates** (`_id` already exists), sound must be **off**.

**Simple rule (recommended):** if `_id` is already in the list → update in place, **never** sound. If not → append and allow sound.

---

### 4.2 User who toggled the reaction

On mutation success:

- **Optimistic update** (optional but good UX): update `emojis` locally immediately.
- Do **not** rely on `"Done"` to build emoji state.
- Other users depend on subscription (Section 4.1).

```ts
async function toggleReaction(input: AddEmojiInput) {
  // 1. Optimistic update (optional)
  updateMessageEmojisOptimistic(input.messageId, input);

  // 2. Mutation
  await client.mutate({ mutation: TOGGLE_REACTION, variables: { input } });

  // 3. Reconcile on error: rollback optimistic state
}
```

---

### 4.3 Subscription queries must request `emojis`

If `emojis` is not in the subscription selection set, the merge will have nothing to apply.

**Home example:**

```graphql
subscription OnCreateHomeMessage($chatId: String!, $tenantId: String!) {
  onCreateHomeMessage(chatId: $chatId, tenantId: $tenantId) {
    _id
    tenantId
    chatId
    space
    room
    content
    plainContent
    createdAt
    senderId
    emojis {
      emojiCode
      emojiCount
      emoji
      name
      image
      skinTone
      userList {
        userId
      }
    }
    senderInfo {
      _id
      displayName
      image
    }
  }
}
```

Apply the same `emojis` block to:

- `onCreateMessageByRoom`
- `onCreateMessageBySpaceId`
- `onUserMessageCreatedByParticipant`

---

### 4.4 Wire the correct subscription per route

| Route / UI | Subscription | Variables |
|------------|--------------|-----------|
| Home | `onCreateHomeMessage` | `chatId` = active home chat id, `tenantId` |
| Space (no room) | `onCreateMessageBySpaceId` | `space` = space slug, `tenantId` |
| Room | `onCreateMessageByRoom` | `space`, `room` slugs |
| DM | `onUserMessageCreatedByParticipant` | `tenantId`, `chatId` |

If the wrong subscription is active (e.g. home UI only listens to `onCreateMessageByRoom`), reaction updates will never arrive.

---

### 4.5 Do NOT play sound on reaction updates

Common bug: one handler plays sound for **every** `onCreateHomeMessage` event.

| Event | `_id` in list? | Sound? | Unread? |
|-------|----------------|--------|---------|
| New message | No | Yes (if product rules say so) | Yes |
| Reaction / `updateMessageSubscription` | Yes | **No** | **No** |
| `editAMeetForStream` | Yes | **No** | **No** |

---

### 4.6 Apollo Client example

```ts
useSubscription(HOME_MESSAGE_SUBSCRIPTION, {
  variables: { chatId, tenantId },
  onData: ({ data }) => {
    const msg = data.data?.onCreateHomeMessage;
    if (!msg) return;

    setMessages((prev) => {
      const i = prev.findIndex((m) => m._id === msg._id);
      if (i >= 0) {
        const next = [...prev];
        next[i] = { ...next[i], emojis: msg.emojis };
        return next;
      }
      playSound();
      return [...prev, msg];
    });
  },
});
```

---

## 5. Testing checklist

Use **two browsers** (User A and User B) on the **same message**.

- [ ] User A toggles reaction → A sees emoji (optimistic or refetch).
- [ ] User B sees emoji update **without** refreshing (subscription).
- [ ] User B's message avatar / sender name **unchanged** after reaction arrives.
- [ ] **No** new-message sound for B on reaction.
- [ ] **No** duplicate message row for the same `_id`.
- [ ] Removing reaction (toggle off) updates for both users.
- [ ] Test case: User B authored the message, User A reacts → B must still see the reaction (regression: was blocked by `isMyMessage` senderId check).
- [ ] Test on **space** with `onCreateMessageBySpaceId` connected.
- [ ] Test on **home** (`space: "home"`) with `onCreateHomeMessage` connected.
- [ ] Test in **DM** with `onUserMessageCreatedByParticipant` connected.

**DevTools:** Network → WS → AppSync subscription should show an event after User A toggles; payload must include `emojis` and same `_id` as the message. Confirm `senderInfo`, `spaceInfo` are still populated in the Apollo cache (DevTools → Apollo → Cache → `Message:<id>`).

---

## 6. Troubleshooting

| Symptom | Likely cause | Fix |
|---------|--------------|-----|
| Only clicker sees reaction | No subscription merge | `cache.writeFragment` in `addCommentToMedia` |
| Avatar / name wiped after reaction | Apollo auto-normalizes null fields from subscription payload | `senderInfo` / `spaceInfo` merge policies in `TYPE_POLICIES` |
| Author of message never sees reaction on own post | `isMyMessage` guard uses message `senderId`, not reactor id | Existing-message bypass in space/home `updateQuery` |
| Sound on every reaction | Append-only or always `playSound()` | Section 4.5 (already not called) |
| Duplicate messages | Append without `_id` check | Section 4.1 |
| B never updates | Wrong subscription for screen | Section 4.4 |
| `emojis` always empty on event | Subscription query missing `emojis` | Section 4.3 (already included via `...Message` fragment) |
| Works after refresh only | Subscriptions not connected / not running | Connect WS + correct vars |

---

## 7. Backend deploy note

Frontend can be developed against backend once this is deployed:

- GraphQL mutation: `updateMessageSubscription` (private; invoked by backend only)
- Subscriptions list includes `updateMessageSubscription` (see Section 3)
- Lambda: `addEmojis` → `broadcastMessageRealtime` → `updateMessageSubscriptionMutation`

No frontend call to `updateMessageSubscription` is required.

**Subscription payload note:** `updateMessageSubscription` returns the full message object but only populates `emojis` (and scalar ids). All resolved reference fields (`senderInfo`, `spaceInfo`, `roomInfo`, etc.) are `null`. The type-policy merge functions in `graphql/cache/_thread.ts` handle this so those fields are never overwritten.

---

## 8. Summary for PM

| Layer | Status |
|-------|--------|
| Backend API (`addEmojis`) | ✅ Done |
| Backend real-time (`updateMessageSubscription`) | ✅ Done |
| Frontend mutation | ✅ No change needed |
| Frontend `emojis` in subscription queries | ✅ Already included via `...Message` fragment |
| Frontend optimistic update on reaction | ✅ Already implemented in `useReaction.ts` |
| Frontend subscription merge (emoji cache write) | ✅ Done — `cache.writeFragment` in `addCommentToMedia` / `addCommentToMeetStream` / `addDirectMessageToThread` |
| Preserve avatar/name when subscription has null fields | ✅ Done — null-preserving merge policy on `Message.senderInfo`, `spaceInfo`, etc. |
| Author of message sees reactions on own post | ✅ Done — existing-message bypass in home + space `updateQuery` handlers |

---

## 9. Actual frontend file locations

| File | Role |
|------|------|
| `graphql/cache/_thread.ts` | `addCommentToMedia`, `addCommentToMeetStream` — emoji write + type-policy merge functions |
| `graphql/cache/_message.ts` | `addDirectMessageToThread` — DM emoji write |
| `partials/organism/Threads/hooks/useSubscribe.ts` | Home + space subscription handlers — existing-message bypass |
| `graphql/thread.graphql.ts:210` | `REACT_POST` / `ToggleReaction` mutation (no change) |
| `graphql/direct-message.graphql.ts:198` | `SUBSCRIBE_TO_DIRECT_MESSAGE` (no change, emojis already in fragment) |
| `partials/organism/Threads/hooks/useReaction.ts` | Optimistic update (no change) |
| `partials/templates/messages/thread/hooks/useReaction.ts` | Optimistic update DMs (no change) |