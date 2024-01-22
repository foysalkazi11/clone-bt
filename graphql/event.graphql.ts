// import { gql } from "@type";

// gql(`
//   fragment Event on SimpleSpaceEvent {
//     _id
//     name
//     description
//     createdAtStringType
//     tickets {
//       price
//     }
//     duration
//   }
// `);

// export const CREATE_SPACE_EVENT = gql(`
//   mutation CreateEvent($data: CreateSpaceEvent!) {
//     createNewSpaceEvent(input: $data) {
//       _id
//       name
//       description
//       spaceId
//       createdAtStringType
//       createdAtDateType
//       duration
//       tickets {
//         _id
//         name
//       }
//       createdBy
//     }
//   }
// `);

// export const GET_GLOBAL_EVENTS = gql(`
//   query Events {
//     getAllSpaceEventSuggestions {
//       ...Event
//     }
//   }
// `);

// export const GET_SPACE_EVENTS = gql(`
//   query SpaceEvents($spaceId: ID!) {
//     getAllSpaceEventsForASpace(spaceId: $spaceId) {
//       ...Event
//     }
//   }
// `);
