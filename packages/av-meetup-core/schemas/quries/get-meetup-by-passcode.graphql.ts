import { gql } from "@apollo/client/core";

export const GET_MEETUP_BY_PASSCODE = gql`
  query GetMeetupByPasscode($passcode: String!) {
    getMeetupByPasscode(passcode: $passcode) {
      _id
      creatorId
      title
      description
      duration
      recurring
      spaceId
      meetingAccess {
        enablePeekForGuest
        level
      }
      occurrences {
        date
        endedAt
        startedAt
        oid
        didOccur
      }
      participants {
        displayName
        id
        role
      }
      durationUnit
      startTime
      endTime
      waitingRoom {
        enabled
        participantsType
        waitForHost
      }
      type
      status
      roomId
      spaceId
      tenantId
    }
  }
`;