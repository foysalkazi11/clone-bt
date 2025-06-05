interface Data {
  [key: string]: any;
  spaceId?: any;
  spaceInfo?: any;
  roomId?: any;
  roomInfo?: any;
  meetId?: any;
}
function getEntitySource(entity: Data): string {
  if (!entity) return "";
  const {
    spaceId = null,
    spaceInfo = null,
    roomId = null,
    roomInfo = null,
    meetId = null,
  } = entity;
  if (meetId) {
    return meetId?.name;
  } else if (roomId || roomInfo) {
    return roomId?.name || roomInfo?.name;
  } else if (spaceId || spaceInfo) {
    return spaceId?.name || spaceInfo?.name;
  } else {
    return "Space Hub";
  }
}

export default getEntitySource;
