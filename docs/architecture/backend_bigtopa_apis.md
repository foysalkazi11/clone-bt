# Blending Messaging app(Bigtopa api)

## High-Level Architecture – blending_messaging_app + AVBackend

┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                                   FRONTEND / CLIENT                                    │
│         Blending Web App (React SPA) – GraphQL (AppSync), Pusher, HTTP APIs           │
└─────────────────────────────────────────────────────────────────────────────────────────┘
                           │
                           │ GraphQL (AppSync) + JWT (Cognito / service-to-service)
                           ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                  Blending Backend – blending_messaging_app (this repo)                │
│                                                                                       │
│  • AppSync GraphQL API                                                                 │
│    - Default auth: Lambda authorizer (JWT, tenant_id, roles)                          │
│    - Schema: users, spaces, rooms, messages, meetups, notifications                   │
│                                                                                       │
│  • Lambda resolvers (AppsyncStreamServiceLambdas)                                     │
│    - MongoMessageService (chat, meet streams, notifications)                          │
│    - BigtopaAdministration (admin, settings, addons integration)                      │
│    - GlobalBigtopaAPIs (cross-tenant / global APIs)                                   │
│                                                                                       │
│  • Data stores                                                                         │
│    - DynamoDB: core messaging table (spaces, rooms, messages, refs)                   │
│    - MongoDB (Atlas via lambda-layer): meetups, messages, notifications, etc.         │
│    - S3: media files, config, assets                                                  │
│                                                                                       │
│  • Notification entrypoints                                                            │
│    - GraphQL mutation: sendMeetingReminderNotification                                │
│    - HTTP Lambda URL: POST /internal/meeting-reminder                                 │
│      → both build INotificationEvent and PutEvents to EventBridge                     │
└─────────────────────────────────────────────────────────────────────────────────────────┘
                           │
                           │ EventBridge PutEvents (source='notification.service')
                           ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                      EventBridge – {env}-messaging-event-bus                          │
│                                                                                       │
│  • Rules                                                                               │
│    - source = "meetup.service"        → MeetupEventProcessor                          │
│    - source = "file.service"          → FileEventProcessor                            │
│    - source = "notification.service", detailType = "sendNotification"                 │
│          → NotificationEventProcessor                                                 │
└─────────────────────────────────────────────────────────────────────────────────────────┘
                           │
                           │ notification.service / sendNotification
                           ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                      NotificationEventProcessor (Lambda)                               │
│                                                                                       │
│  • Input: INotificationEvent (tenant, requestUserId, members, type, subtype, ...)     │
│  • Builds internal notificationPayload                                                │
│  • Real-time delivery (if PUSHER_APP_ID set):                                         │
│      - Resolve participantUserIds from members / participants                         │
│      - Trigger Pusher:                                                                │
│           channel: user-{userId} / user-{participantId}                               │
│           event:   "notification"                                                     │
│  • HTTP delivery (Notification Service) per platform:                                 │
│      - 'in-app'    → POST /api/v1/notifications                                       │
│      - 'web-push'  → POST /api/v1/push-notification                                   │
│      - 'meet-now'  → POST /api/v1/meetings                                            │
└─────────────────────────────────────────────────────────────────────────────────────────┘
                           │
                           │ realtime event: "notification"
                           ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                         Pusher / Soketi                                               │
│  • Channels: user-{userId}                                                            │
│  • Events:  "notification"                                                            │
└─────────────────────────────────────────────────────────────────────────────────────────┘
                           │
                           │ subscribe(user-{currentUserId})
                           ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                             FRONTEND – Notification UI                                │
│  • Pusher client listens on 'notification'                                            │
│  • Updates: bell badge, notification list, toasts                                     │
│  • For meeting reminders:                                                             │
│      - type = "Meeting", subtype = "Reminder"                                         │
│      - metadata.meetId used to open meet UI                                           │
└─────────────────────────────────────────────────────────────────────────────────────────┘

## AVBackend / AVMeetup Integration

```text
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                          AVBackendMicroservices (AV domain)                            │
│  • Owns meetups, sessions, AV-specific logic                                          │
│  • Detects “meeting starting in 5 minutes”                                            │
│                                                                                       │
│  Integration to blending_messaging_app:                                               │
│  • Option A – AppSync GraphQL                                                         │
│      - mutation sendMeetingReminderNotification(input: SendMeetingReminderInput!)     │
│  • Option B – HTTP                                                                    │
│      - POST {MeetingReminderEndpointUrl}/internal/meeting-reminder                    │
│  • Both paths only forward to Blending; delivery (Pusher + web-push) is handled here. │
└─────────────────────────────────────────────────────────────────────────────────────────┘---

## Environments & Deployment

┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                                  AWS Deployment                                        │
├─────────────────────────────────────────────────────────────────────────────────────────┤
│  • Deployed via: AWS CDK (TypeScript)                                                  │
│  • Stack: CdkChatAppStack                                                              │
│  • Main resources (per env: development / staging / production):                       │
│      - AppSync GraphQL API (name: {env}-blending-messaging-app)                        │
│      - DynamoDB table: {env}_bigtopa_messaging_app                                     │
│      - S3 buckets:                                                                     │
│          · {env}-bigtopa-bucket (or bigtopa-bucket for prod)                           │
│      - Lambda functions:                                                               │
│          · AppSync resolvers (AppsyncStreamServiceLambdas)                             │
│          · Authorization Lambdas                                                       │
│          · EventBus processors (MeetupEventProcessor, FileEventProcessor,              │
│            NotificationEventProcessor)                                                 │
│          · MeetingReminderEndpoint (Function URL)                                      │
│      - EventBridge bus: {env}-messaging-event-bus                                      │
│      - Cognito User Pool + App Client for auth                                         │
│      - SSM Parameters / envvars (loaded via lib/envvars.ts)                            │
└─────────────────────────────────────────────────────────────────────────────────────────┘### AWS Regions & Accounts

- Typical region: `us-east-1` (S3 bucket ARN patterns and defaults assume this).
- Each environment (dev/staging/production) deploys its own set of:

- AppSync API, Lambdas, EventBridge bus, DynamoDB table, S3 bucket(s), Cognito pool.
- Exact account/region are configured via CDK `env` when deploying (see `bin` / CI config).
### Key Resource Mappings (by concern)

- **API layer**

- AppSync GraphQL API (`lib/appsync_api_construct.ts`).
- Lambda authorizer (`lambdas/AppsyncAuthorizationLambda`).
- **Messaging / Meet / Notification logic**

- `lambdas/AppsyncStreamServiceLambdas/MongoMessageService/*`
- `lambdas/AppsyncStreamServiceLambdas/Helpers/*`
- **Event bus & processors**

- Event bus construct: `lib/event_bus_construct/index.ts`.
- MeetupEventProcessor: `lambdas/EventBusLambdas/MeetupEventProcessor`.
- FileEventProcessor: `lambdas/EventBusLambdas/FileEventProcessor`.
- NotificationEventProcessor: `lambdas/EventBusLambdas/NotificationEventProcessor`.
- **Meeting reminder entrypoints**

- GraphQL: `sendMeetingReminderNotification` (schema + MongoMessageService resolver).
- HTTP: `lambdas/MeetingReminderEndpoint` (Function URL, secured via optional API key).
---

## Meeting Reminder Notification Architecture

### 1. High-level flow

- **AVMeetupMicroservice / AVBackend**

- Detects meetings that will start in 5 minutes (scheduler / cron / background job).
- Calls Blending messaging app to trigger notifications for all participants.
- **Blending Messaging App (API layer)**

- **Option A – GraphQL (preferred for AV services)**

- Mutation: `sendMeetingReminderNotification(input: SendMeetingReminderInput!)`
- Handled by `MongoMessageService` Lambda (`MongoMessageService/main.ts` → `sendMeetingReminderNotification` in `MeetStream`).
- **Option B – HTTP (internal Lambda URL)**

- Endpoint: `POST /internal/meeting-reminder`
- Implemented by `MeetingReminderEndpoint` Lambda (Function URL).
- **Notification Event Creation**

- Both paths build an `INotificationEvent` compatible with `NotificationEventProcessor`:

- `notificationType: 'Meeting'`
- `subtype: 'Reminder'`
- `title`: from input or default `"Meeting starting soon"`
- `message`: from input or default `Your meeting "{title}" starts in 5 minutes.`
- `members`: `participantUserIds` (string[])
- `metadata`:

- `meetId: meetupId`
- `meetStatus: 'SCHEDULED'`
- `meetupType: 'MEETING'`
- `platforms: ['in-app', 'web-push']`
- `tag: meeting-reminder-{meetupId}`
- The event is sent to **EventBridge** with:

- `Source: 'notification.service'`
- `DetailType: 'sendNotification'`
- `Detail: INotificationEvent JSON`
- `EventBusName: {env}-messaging-event-bus`
- **Event Bus → NotificationEventProcessor**

- The custom EventBridge bus routes events with:

- `source: 'notification.service'`
- `detailType: 'sendNotification'`
- Target Lambda: `NotificationEventProcessor` (`lambdas/EventBusLambdas/NotificationEventProcessor`).
- **NotificationEventProcessor responsibilities**

- Validates `tenant`, `requestUserId`, `notificationType`, `title`, `message`.
- Normalizes timestamp to ISO string.
- Builds a generic `notificationPayload`:

- `type`: `notificationType` (e.g. `"Meeting"`)
- `subtype`: `"Reminder"` (for this feature)
- `title`, `message`, `timestamp`, `priority`, `metadata`, `tag`, etc.
- **Real-time delivery (Pusher)**:

- If `PUSHER_APP_ID` is configured:

- Resolves `participantUserIds` from `members` / `participants`.
- Calls `triggerPusherNotification` with:

- Channels: `user-{userId}` and `user-{participantId}` for each participant.
- Event name: `"notification"`.
- Payload: `notificationPayload`.
- **Fallback HTTP delivery (Notification Service)**:

- For each platform in `platforms`:

- `in-app` → POST `/api/v1/notifications`.
- `web-push` → POST `/api/v1/push-notification`.
- (Skipped for Pusher paths when Pusher is enabled for those platforms.)
- **Frontend (Blending web client)**

- Uses Pusher JS client:

- Subscribes to channel: `user-{currentUserId}`.
- Listens to event: `"notification"`.
- When a notification event arrives:

- Adds item to the in-app notification list.
- Increments the bell/unread count.
- For meeting reminders:

- Detect via `payload.type === 'Meeting'` and `payload.subtype === 'Reminder'`.
- Optionally use `payload.tag === 'meeting-reminder-{meetId}'` to:

- Avoid duplicates.
- Group reminders per meeting.
- Use `payload.metadata.meetId` to navigate to the meeting detail/join view when clicked.
### 2. Components and responsibilities

- **AVMeetupMicroservice / AVBackend**

- Owns meeting scheduling and time-based triggers (T-5 minutes).
- Chooses integration path:

- GraphQL mutation `sendMeetingReminderNotification`, or
- HTTP Function URL `/internal/meeting-reminder`.
- **Blending GraphQL API (AppSync + MongoMessageService Lambda)**

- Exposes `sendMeetingReminderNotification` mutation.
- Validates `SendMeetingReminderInput`.
- Builds and sends `INotificationEvent` via `SendNotificationEvent` helper.
- **MeetingReminderEndpoint Lambda (HTTP)**

- Simple HTTP façade for other services to call via Function URL.
- Validates JSON body.
- Optionally enforces `MEETING_REMINDER_API_KEY`.
- Builds and sends `INotificationEvent` to EventBridge.
- **EventBridge (Custom messaging bus)**

- Decouples producers (GraphQL/HTTP) from consumers (`NotificationEventProcessor`).
- Uses `source: 'notification.service'` and `detailType: 'sendNotification'`.
- **NotificationEventProcessor Lambda**

- Central notification fan-out and delivery orchestration.
- Pusher real-time notifications (bell + in-app list).
- Optional HTTP notification-service integration.
- **Frontend (Blending UI)**

- Realtime subscription (`Pusher`) for user-specific channel.
- Maps incoming `notification` events to UI notifications (bell, dropdown, toasts, etc.).
- Special handling for meeting reminders using `type`, `subtype`, and `metadata.meetId`.
### 3. Data contracts (summary)

- **SendMeetingReminderInput (GraphQL)**

- `tenant: String!`
- `meetupId: String!`
- `participantUserIds: [String!]!`
- `title: String`
- `message: String`
- `startTime: String` (ISO8601)
- `requestUserId: String`
- **HTTP body (MeetingReminderEndpoint)**
JSON with the same fields as `SendMeetingReminderInput`.
- **INotificationEvent (meeting reminder subset)**

- `tenant: string`
- `requestUserId: string`
- `members?: string[]` (participant user IDs)
- `notificationType: 'Meeting'`
- `subtype: 'Reminder'`
- `title: string`
- `message: string`
- `timestamp: string`
- `platforms: string[]` (`['in-app', 'web-push']`)
- `tag?: string` (`meeting-reminder-{meetId}`)
- `metadata?: { meetId?: string; meetStatus?: string; meetupType?: string }`