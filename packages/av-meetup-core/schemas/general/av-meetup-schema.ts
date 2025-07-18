export const AV_MEETUP_PARTICIPANT_GQL_SCHEMA = `
    id
    uid
    email
    userId
    role
    image
    displayName
`.trim();

export const AV_MEETUP_SESSION_REQUESTS_GQL_SCHEMA = `
    uuid
    clientId
    email
    firstName
    lastName
    image
    displayName
    createdAt
    updatedAt
`.trim();

export const AV_MEETUP_SESSION_GQL_SCHEMA = `
  _id 
  sid 
  occurrence
  state
  startedAt
  closedAt
  participants {
    ${AV_MEETUP_PARTICIPANT_GQL_SCHEMA}
  }
  requests {
    ${AV_MEETUP_SESSION_REQUESTS_GQL_SCHEMA}
  }
  activeParticipants {
    ${AV_MEETUP_PARTICIPANT_GQL_SCHEMA}
  }
`.trim();

// schemas/general.ts or similar
export const AV_SESSION_GQL_SCHEMA = `
  _id
  sid
  occurrence
  state
  startedAt
  closedAt
  meetup {
    id
    uid
    title
    description
    metadata
  }
  participants {
    userId
    displayName
    email
    role
    image
  }
  activeParticipants {
    userId
    displayName
    email
    role
    image
  }
  requests {
    clientId
    email
    displayName
    createdAt
  }
`;

export const AV_MEETUP_GQL_SCHEMA = `
  id
  uid
  type
  title
  creatorId 
  spaceId
  tenantId
  roomId
  description
  status
  activityStatus
  startTime
  endTime
  duration
  durationUnit
  participants {
    ${AV_MEETUP_PARTICIPANT_GQL_SCHEMA}
    meetingJoinStatus
    note
  }
  recurring
  recurrence {
    interval
    intervalCount
    endAfterOccurrence
    endDate
    weeklyDays
    monthlyDate
    yearlyMonth
    yearlyDate
    monthlyWeek
    monthlyDay
  }
  occurrences {
    date
    endedAt
    startedAt
    oid
    didOccur
    status
    duration
  }
  meetingAccess {
    level
  }
  shortId
  waitingRoom {
    enabled
    participantsType
    waitForHost
  }
  session {
  ${AV_MEETUP_SESSION_GQL_SCHEMA}
  }
`.trim();

export const AV_MEETUP_GQL_SCHEMA_PERMALINK = `
  id
  uid
  type
  title
  creatorId 
  spaceId
  tenantId
  roomId
  description
  status
  activityStatus
  startTime
  endTime
  duration
  durationUnit
  participants {
    ${AV_MEETUP_PARTICIPANT_GQL_SCHEMA}
    meetingJoinStatus
    note
  }
  recurring
  recurrence {
    interval
    intervalCount
    endAfterOccurrence
    endDate
    weeklyDays
    monthlyDate
    yearlyMonth
    yearlyDate
    monthlyWeek
    monthlyDay
  }
  occurrences {
    date
    endedAt
    startedAt
    oid
    didOccur
    status
    duration
  }
  shortId
  session {
  ${AV_MEETUP_SESSION_GQL_SCHEMA}
  }
`.trim();
