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
    passcode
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

export const GET_MY_ACTIVE_MEETUPS_GQL_SCHEMA = `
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
  duration
  durationUnit
  isPaused
  recurring
  userId
  email
  spaceName
  roomName
`.trim();

export const PAST_MEETUP_GQL_SCHEMA = `
      _id
      title
      description
      startTime
      endTime
      status
      recurring
      spaceId
      everyone
      occurrence{
        date
        status
      }

      session {
        _id
      }
`.trim();

export const UPCOMING_MEETUP_GQL_SCHEMA = `
  id
  _id
  title
  description
  participants{
    firstName
    email
  }
  status
  startTime
  endTime
  duration
  durationUnit
  spaceId
  roomId
  type
  everyone
  recurring
  status
  recurrence{
    interval
    endDate
  }
  waitingRoom{
    participantsType
  }
  
  session{
    _id
  }
  
  occurrences {
    date
    status
  }
`.trim();
