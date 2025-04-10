// export enum DMMeetEventEnum {
//     // Meeting Events
//     Initiated = "dm-meet.initiated",
//     Accepted = "dm-meet.accepted",
//     Rejected = "dm-meet.rejected",
//     Joined = "dm-meet.joined",
//     Hold = "dm-meet.on_hold",
//     ResumeRequired = "dm-meet.resume_required",

//     // Messaging Events
//     MessageSent = "dm-meet.message_sent",
//     MessageReceived = "dm-meet.message_received",
   
// }
export enum DMMeetEventEnum {
  INITIATED = 'dm-meet.initiated',
  JOINED = 'dm-meet.joined',
  RESUMED = 'dm-meet.resumed',
  ON_HOLD = 'dm-meet.on_hold',
  REJECTED = 'dm-meet.rejected',
  JOIN_SOON = 'dm-meet.join_soon',
  ENDED = 'dm-meet.ended',
}
