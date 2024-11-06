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
