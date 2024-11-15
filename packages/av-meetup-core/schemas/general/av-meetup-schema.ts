export const AV_MEETUP_PARTICIPANT_GQL_SCHEMA = `
    id
    uid
    email
    bigTopaId
    role
    image
    displayName
`.trim();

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
  startTime
  endTime
  duration
  participants {
    ${AV_MEETUP_PARTICIPANT_GQL_SCHEMA}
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
  }
`.trim();

export const AV_SESSION_GQL_SCHEMA = `
  id 
  sid 
  occurrence
  state
  startTime
  endTime
`.trim();

export const AV_MEETUP_SESSION_GQL_SCHEMA = `
  meetup {
    ${AV_MEETUP_GQL_SCHEMA} 
  }
  session {
    ${AV_SESSION_GQL_SCHEMA} 
  }
`.trim();
