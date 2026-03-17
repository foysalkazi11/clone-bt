# main_architecture

## Main Architecture – Blending + AVBackend + LiveKit

### 1. High-Level System Diagram

┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                                   FRONTEND / CLIENT                                    │
│     Blending Web App (React SPA) – GraphQL (AppSync), Socket (Pusher), HTTP APIs       │
└─────────────────────────────────────────────────────────────────────────────────────────┘
             │                              │
             │ GraphQL/REST (Blending)      │ GraphQL/REST (AV: meetups, sessions)
             ▼                              ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                  Blending Backend – blending_messaging_app                             │
│  • AppSync GraphQL API (users, spaces, rooms, messages, meetups, notifications)        │
│  • Lambdas: MongoMessageService, BigtopaAdministration, GlobalBigtopaAPIs              │
│  • Data: DynamoDB (messaging), MongoDB (meetups/msgs), S3 (media/config)               │
│  • Meeting reminder entrypoints:                                                       │
│      - GraphQL: sendMeetingReminderNotification                                       │
│      - HTTP:   POST /internal/meeting-reminder (Lambda URL)                           │
└─────────────────────────────────────────────────────────────────────────────────────────┘
             │                          ▲
             │ GraphQL/REST + JWT       │ GraphQL/REST + JWT
             │ (service-to-service)     │ (service-to-service)
             ▼                          │
┌─────────────────────────┐             │          ┌──────────────────────────────────────┐
│  AVBackendMicroservice  │             │          │           LiveKit Server             │
│  (NestJS, AV domain)    │─────────────┘          │   (WebRTC signal server, :7880)     │
│  • GraphQL (Apollo)     │                        │  • Rooms / participants / tracks    │
│  • REST API             │                        │  • Egress API                       │
│  • Socket.IO Gateway    │                        └──────────────────────────────────────┘
│  • Bull Queues (Redis)  │                                        ▲
│  • livekit-server-sdk   │                                        │
│  • Owns AV meetups &    │                                        │
│    sessions (join rules,│                                        │
│    lifecycle, LiveKit)  │                                        │
└───────────┬─────────────┘                                        │
            │                                                      │
            │ Mongoose (MongoDB Atlas)                             │
            ▼                                                      │
┌───────────────────────┐                                          │
│  MongoDB (Atlas)      │                                          │
│  • AV meetups         │                                          │
│  • AV sessions        │                                          │
│  • AV participants    │                                          │
└───────────────────────┘                                          │
                                                                   │
                     ┌─────────────────────────────────────────────┘
                     │  Bull queues / pubsub / GraphQL subscriptions
                     ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                                      Redis                                             │
│  • Bull queues (AV jobs: reminders, close, notify-blending, etc.)                      │
│  • Socket.IO adapter (AV realtime)                                                     │
│  • LiveKit → Egress job queue                                                          │
└─────────────────────────────────────────────────────────────────────────────────────────┘
                                                              │
                                                              │ pick recording job
                                                              ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                          Egress Server (livekit/egress)                                │
│  • Reads jobs from Redis                                                                │
│  • Connects to LiveKit via WebSocket (ws_url)                                          │
│  • Records composite MP4 / HLS                                                         │
│  • Uploads to S3-compatible storage (Cloudflare R2 / S3)                               │
└─────────────────────────────────────────────────────────────────────────────────────────┘
                                                              │
                                                              │ upload MP4
                                                              ▼
┌─────────────────────────────────────────────────────────────────────────────────────────┐
│                        Object Storage – R2 / S3                                        │
│  • meetup-recordings bucket                                                            │
│  • meetups/<room>_<uuid>.mp4                                                           │
└─────────────────────────────────────────────────────────────────────────────────────────┘---

### 2. Logical Responsibilities

#### 2.1 Blending Backend – `blending_messaging_app`

- **API layer**

- AppSync GraphQL API

- Auth: Lambda authorizer (JWT from Cognito/service, tenant_id, roles).
- Schema: users, spaces, rooms, messages, meetups, notifications, etc.
- HTTP Lambda URLs (e.g. `/internal/meeting-reminder`) for internal service calls.
- **Business logic (Lambdas)**

- `MongoMessageService`

- Chat and meet-stream–related messaging.
- Notification mutation resolvers (incl. `sendMeetingReminderNotification`).
- `BigtopaAdministration`

- Admin/settings/addons integration.
- `GlobalBigtopaAPIs`

- Cross-tenant/global APIs.
- **Data stores**

- **DynamoDB**: main messaging table (spaces, rooms, messages, refs)।
- **MongoDB (Atlas)**: meetups, notification docs, some message/meet metadata।
- **S3**: media files, config, static assets।
- **Notification entrypoints (meeting reminder)**

- GraphQL mutation:

- `sendMeetingReminderNotification(input: SendMeetingReminderInput!)`
- HTTP:

- `POST /internal/meeting-reminder` (MeetingReminderEndpoint Lambda URL)।
- **Notification pipeline**

- উভয় path (`GraphQL` + `HTTP`) শেষ পর্যন্ত:

- `INotificationEvent` বিল্ড করে।
- EventBridge bus `{env}-messaging-event-bus` এ PutEvents করে:

- `source: 'notification.service'`
- `detailType: 'sendNotification'`
- `detail: INotificationEvent JSON`
- EventBridge Rule → `NotificationEventProcessor` Lambda:

- **Real-time (Pusher / Soketi)**:

- Channels: `user-{userId}`।
- Event: `"notification"`।
- **HTTP notification service** (per platform):

- `in-app`   → `/api/v1/notifications`
- `web-push` → `/api/v1/push-notification`
- `meet-now` → `/api/v1/meetings`
- **Frontend integration (Blending UI)**

- Pusher client:

- subscribe: `user-{currentUserId}`।
- event `"notification"` শুনে bell, list, toast আপডেট।
- Meeting reminder নোটিফিকেশন:

- `type = "Meeting"`, `subtype = "Reminder"`।
- `metadata.meetId` থেকে meet detail/join UI তে নেভিগেট।
#### 2.2 AVBackendMicroservice (এই repo, AV domain)

- **API**

- GraphQL (Apollo) – AVMeetup / sessions / join APIs।
- REST – কিছু AV-specific endpoints।
- Socket.IO Gateway – meet/join events, participant presence ইত্যাদি।
- **Domain ownership**

- AV meetups:

- Meet Now, Scheduled Meeting (recurring/non-recurring), PERMA_LINK ইত্যাদি।
- AV sessions:

- LiveKit room মেটাডাটা, join tokens, state (Created/Active/Closed)।
- Join rules:

- access control, waiting room, host/guest permissions।
- Lifecycle:

- Session creation (at creation/30 min before/1hr before, recurring rules সহ)।
- Auto-close rules (no-show, everyone left, recurrence endDate passed)।
- Recurring occurrences তৈরি করা।
- **LiveKit & Egress integration**

- `livekit-server-sdk` ব্যবহার করে:

- `createRoom()` + `createToken()` – `joinMeetup` এর সময়।
- Recording start/stop → LiveKit → Redis → Egress → R2।
- LiveKit webhooks (egress_started/ended) প্রসেস করে রেকর্ডিং state আপডেট।
- **Queues / cron jobs**

- Bull queues (Redis):

- Session-creation reminder jobs।
- NotifyBlendingMeetingStartingSoon (৫ মিনিট আগে Blending-এ সিগন্যাল)।
- CloseMeetup / HostAbsence ইত্যাদি।
- Cron jobs (`@nestjs/schedule`):

- `notifyBlendingForMeetingsStartingSoon` – safety net, প্রতি মিনিটে window scan।
- `ensureRecurringScheduledSessions` – recurring meetups এর জন্য session ensure করা।
- `closeNoShowScheduledMeetups` – non-recurring no-show close (endTime+30)।
- `closeEndedScheduledMeetups` – everyone-left close (10/30 min rules)।
- `closeRecurringScheduledMeetupSessions` – recurring sessions close (time-only, per day)।
- **Service-to-service contracts**

- **AV → Blending**:

- **GraphQL (preferred)**:

- `sendMeetingReminderNotification(input: SendMeetingReminderInput!)`
- **HTTP (fallback/alternative)**:

- `POST {MEETING_REMINDER_ENDPOINT_URL}/internal/meeting-reminder`
- উভয় ক্ষেত্রেই payload সমান: tenant, meetupId, participantUserIds, title/message, startTime, requestUserId।
- **Blending → AV**:

- GraphQL/REST calls (Cognito JWT বা service JWT সহ) – meetups list, joinMeetup, getActiveMeetups ইত্যাদি।
---

### 3. End-to-End Meeting Reminder Flow

#### 3.1 AVBackend: detect “meeting starting in 5 minutes”

- AVBackend scheduler/cron:

- Non-recurring:

- `startTime` উইন্ডো match করে যেসব meetup ৫ মিনিট পরে শুরু, সেগুলো বেছে নেয়।
- Recurring:

- `occurrences[].date` উইন্ডো match করে (আজকের occurrence)।
- Bull job enqueue:

- Queue: `NotifyBlendingMeetingStartingSoon`।
- Data: `tenantId`, `meetupId`, `participantUserIds`, `startTime`, `requestUserId` ইত্যাদি।
- Queue processor:

- Job রান হলে, integration mode অনুযায়ী:

- **Option A (GraphQL)**:

- AppSync এ `sendMeetingReminderNotification` mutation call।
- **Option B (HTTP)**:

- Blending এর internal Lambda URL `/internal/meeting-reminder` এ POST।
#### 3.2 Blending: build & dispatch notifications

- Blending GraphQL resolver / HTTP endpoint:

- ইনপুট validate করে:

- `tenant`, `meetupId`, `participantUserIds`, `title`, `message`, `startTime`, `requestUserId`।
- `INotificationEvent` বানায়:

- `notificationType: 'Meeting'`, `subtype: 'Reminder'`।
- `members: participantUserIds`।
- `metadata`:

- `meetId: meetupId`
- `meetStatus: 'SCHEDULED'`
- `meetupType: 'MEETING'`
- `platforms: ['in-app', 'web-push']`।
- `tag: meeting-reminder-{meetupId}` (optional, dedupe/group এর জন্য)।
- EventBridge-এ PutEvents:

- `Source: 'notification.service'`
- `DetailType: 'sendNotification'`
- `EventBusName: {env}-messaging-event-bus`।
- EventBridge Rule:

- `source = 'notification.service' AND detailType = 'sendNotification'` →
`NotificationEventProcessor` Lambda।
- `NotificationEventProcessor`:

- Pusher:

- প্রতিটি member userId এর জন্য:

- Channel: `user-{userId}`
- Event: `"notification"`
- Payload: generic notification object।
- HTTP notification service:

- Per platform:

- `in-app` → `/api/v1/notifications`
- `web-push` → `/api/v1/push-notification`
- `meet-now` → `/api/v1/meetings`
- Frontend:

- subscribe: `user-{currentUserId}` চ্যানেল।
- event `"notification"` পেলে:

- bell icon badge, notification list, toast আপডেট।
- যদি `type='Meeting' && subtype='Reminder'`:

- “Meeting starting in 5 minutes” UI দেখায়।
- `metadata.meetId` দিয়ে meet join স্ক্রিন ওপেন করে।
---

### 4. Deployment Architecture

#### 4.1 Blending Messaging App (AWS)

- **Provisioning**: AWS CDK (TypeScript), `CdkChatAppStack`।
- **Per-environment resources** (development / staging / production):

- **AppSync GraphQL API**

- Name: `{env}-blending-messaging-app`।
- **DynamoDB**

- Table: `{env}_bigtopa_messaging_app`।
- **S3 buckets**

- `{env}-bigtopa-bucket` (বা `bigtopa-bucket` প্রোডে) – media/assets।
- **Lambda functions**

- AppSync resolvers (MongoMessageService, admin, global APIs)।
- Auth Lambdas (AppSync authorizer)।
- EventBus processors:

- `MeetupEventProcessor`
- `FileEventProcessor`
- `NotificationEventProcessor`
- `MeetingReminderEndpoint` (Function URL)।
- **EventBridge**

- Custom bus: `{env}-messaging-event-bus`।
- **Cognito**

- User Pool & App Client (frontend auth)।
- **Config & secrets**

- SSM Parameter Store / env vars – CDK code (`lib/envvars.ts`) এর মাধ্যমে Lambda তে inject।
- **Regions & accounts**

- Typical region: `us-east-1`।
- Env-specific accounts/regions CI/CD পাইপলাইনে `env` কনফিগ দিয়ে সেট করা।
#### 4.2 AVBackendMicroservice (NestJS + LiveKit/Egress)

- **Runtime**

- Local dev:

- `npm run start:dev` (NestJS, hot-reload)।
- Prod:

- `npm run start:prod` বা PM2/systemd/docker ইত্যাদি দিয়ে run।
- Important env vars:

- `MONGO_URI`
- `REDIS_HOST`, `REDIS_PORT` (+ auth fields যখন দরকার)।
- `LIVEKIT_SERVER_URL`, `LIVEKIT_WSS_URL`।
- `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET`।
- S3/R2 credentials: `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `S3_ENDPOINT`, `S3_BUCKET`।
- Blending integration:

- AppSync endpoint URL, AppSync API key বা client credentials।
- Blending system user id / JWT signing secrets (service-to-service JWT)।
- **Infra dependencies**

- **MongoDB Atlas**: AV meetups, sessions, participants ইত্যাদির জন্য।
- **Redis**:

- Bull queue (AV jobs)।
- Socket.IO adapter (AV realtime)।
- LiveKit/Egress job queue share করলে একই Redis ব্যবহার।
- **LiveKit Server**:

- Self-hosted বা managed।
- Config matched to env vars above।
- **Egress Server** (Docker `livekit/egress`):

- Config.yaml এ:

- `api_key`, `api_secret`
- `ws_url` (LiveKit WebSocket)।
- `redis.address` (LiveKit-এর মতো একই Redis)।
- `s3.*` (R2/S3 credentials)।
---

### 5. Time & Recurrence Semantics (AV)

- **Dates & UTC**

- MongoDB Date সবসময় UTC হিসেবে রাখা হয়।
- `startTime` / `endTime` recurring meetups-এর ক্ষেত্রে কেবল **time portion** ব্যবহৃত হয়; date অংশ আজ/recurrence-day দিয়ে replace করা হয়।
- **Recurrence endDate**

- `recurrence.endDate` কে **date-only** হিসেবে ধরা:

- পুরো endDate দিন valid।
- “Ended” ধরা হয় পরের দিনের 00:00:00.000 থেকে।
- Aggregation pipeline এ:

- `endOfRecurrenceEndDate = endDate + 23:59:59.999`।
- `isRecurrenceEndDatePassed = $$NOW > endOfRecurrenceEndDate`।
- `isRecurringActive` = recurring && (no endDate || !isRecurrenceEndDatePassed)।
- **Recurring session close**

- `closeRecurringScheduledMeetupSessions` (cron প্রতি ১০ মিনিটে):

- `todayEnd` (UTC date + stored `endTime` এর UTC time) বের করে।
- `endPlus10`, `endPlus30` ক্যালকুলেট করে:

- Nobody ever joined → `now >= endPlus30` হলে সেশন close।
- Everybody joined তারপর left → `now >= endPlus10` হলে সেশন close।
- Close করার পর:

- `closeSessionBySid(session.sid)`।
- `AVMeetup.session` unset: `$unset: { session: 1 }`।
- `createNextOccurrences(meetupId)` → পরের recurrence তৈরি।
---

### 6. Summary

- **Frontend**:

- Blending GraphQL API + AV GraphQL/REST – দুইটাতেই কল করে।
- Pusher দিয়ে user-channel এ notification শুনে UI আপডেট করে।
- **Blending Backend (**`**blending_messaging_app**`**)**:

- Core product domain (users, spaces, rooms, messages, notifications) own করে।
- Meeting reminder-এর notification fan-out (Pusher + web-push + notification-service) এখানেই হয়।
- AVBackend থেকে কেবল “এই meetup T-5 এ আছে, সবাইকে জানাও” সিগন্যাল পায়।
- **AVBackendMicroservice**:

- AV meetups, sessions, join rules, LiveKit/Egress integration – সব AV-specific প্রসেস own করে।
- কখন session তৈরি/close হবে ও কখন Blending-কে notify করতে হবে – সব scheduler/cron এখানে।
- **Infra / DevOps**:

- Blending: AWS CDK দিয়ে AppSync, Lambdas, EventBridge, DynamoDB, S3, Cognito stack।
- AV: NestJS service + MongoDB Atlas + Redis + LiveKit + Egress + R2/S3।
- দুই backend-এর GraphQL/REST **contracts** আর service-to-service **JWT convention** সবসময় sync রাখতে হবে, কারণ meeting scheduling/notification দুই সিস্টেম মিলে কাজ করে।