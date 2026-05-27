export enum SearchParams {
  /** Slug of room */
  ROOM = "room",
  /** For retrieving message for only that user */
  MEMBER_ID = "userId",
  /** For displaying user name instantly into thread header */
  MEMBER_NAME = "userName",
  /** Message id of the pointed message */
  MESSAGE_POINTER = "pointer",
  /** Message Share Pointer */
  MESSAGE_SHARE_POINTER = "share",
  /** Media id of the pointed media */
  MEDIA_ID = "mediaId",
  /** Message type */
  MESSAGE_TYPE = "type",
  /** Space specific stream filter */
  SPACE_FILTER = "space",
  /** Channel filter — filters stream to a specific channel */
  CHANNEL_ID = "channelId",
}
