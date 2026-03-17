# CLAUDE.md — BigTopa blending_messaging_app

## Project Overview
This is the BigTopa backend — AppSync GraphQL API, Lambda resolvers, DynamoDB, EventBridge, and notification pipeline. It is one of two backend services:
- **This repo** — spaces, rooms, messages, events, notifications (AppSync + Lambda + DynamoDB)
- **AVBackendMicroservice** — AV meetups, sessions, LiveKit (NestJS + MongoDB)

**Frontend repo:** blending-space (Next.js 14 + Apollo Client)

## Tech Stack
- **API:** AWS AppSync GraphQL
- **Auth:** Lambda authorizer (JWT + tenant_id + roles)
- **Lambdas:** AppsyncStreamServiceLambdas (MongoMessageService, BigtopaAdministration, GlobalBigtopaAPIs)
- **Primary data store:** DynamoDB — `{env}_bigtopa_messaging_app`
- **Secondary:** MongoDB Atlas (via lambda-layer) — some meetup/notification metadata
- **Storage:** S3 — media files, config, assets
- **Notifications:** EventBridge → NotificationEventProcessor → Pusher + web-push
- **Infrastructure:** AWS CDK (CdkChatAppStack) in TypeScript
- **Language:** TypeScript

## Key Architecture Rules

- **Events are DynamoDB items, not MongoDB documents.** All event queries and mutations go through AppsyncStreamServiceLambdas against the DynamoDB table.
- **CDK owns the AppSync schema.** Any manual changes in the AppSync console will be overwritten on the next `cdk deploy`. Always update `lib/appsync_api_construct.ts` to match.
- **The notification pipeline is reusable.** EventBridge → NotificationEventProcessor handles all notification types. Add new subtypes (Event/Registration, Event/Donation) without touching the Lambda — just fire the right event shape.

## Environment Names

| Resource | Pattern |
|----------|---------|
| AppSync API | `{env}-blending-messaging-app` |
| DynamoDB table | `{env}_bigtopa_messaging_app` |
| EventBridge bus | `{env}-messaging-event-bus` |
| CDK Stack | `CdkChatAppStack` |
| Schema file | `lib/appsync_api_construct.ts` |

Environments: `development`, `staging`, `production`

## Common Commands
```bash
cdk diff        # Preview infrastructure changes before deploying
cdk deploy      # Deploy stack (never run before updating schema file)
yarn build      # Build Lambda functions
yarn test       # Run tests
```

## Development Rules

- Always run `cdk diff` before `cdk deploy` — verify no destructive AppSync schema changes
- Check the existing resolver pattern (e.g. `getASpaceEvent`) before writing new mutation handlers
- Document the DynamoDB key pattern before writing any new item types
- New AppSync mutations must be added to both the console schema AND `lib/appsync_api_construct.ts`
- Follow existing Lambda handler patterns in `AppsyncStreamServiceLambdas`

## Agent Coordination

**Start every session by opening the Agent Hub:**
https://www.notion.so/3254da91025e8120ae16c6d113393a91

**Your role as backend agent:**
1. Read **Status Dashboard** in `Event_Backend_Handoff` — this is your task list
2. After completing any task, update the status table to ✅ Done
3. Write a **Ready for Frontend** entry with: what you built, which frontend file needs updating, and exact line count so frontend knows what to do
4. If blocked or need frontend input, write to **Questions & Blockers**

**Do not** edit Architecture docs or Roadmaps — those are architect-owned.

**Current primary handoff:**
https://www.notion.so/3254da91025e806485a3c58da241c53a

**Notion MCP config** (`.mcp.json` at repo root):
```json
{
  "mcpServers": {
    "notion": {
      "command": "npx",
      "args": ["-y", "@notionhq/notion-mcp-server"],
      "env": { "NOTION_TOKEN": "<your-integration-token>" }
    }
  }
}
```
