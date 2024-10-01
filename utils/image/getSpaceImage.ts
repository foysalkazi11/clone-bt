import { SpaceType } from "@type/graphql";

function getSpaceImage(type: SpaceType) {
  if (type === SpaceType.Community) {
    return "/placeholder/tb_communityspace.png";
  } else if (type === SpaceType.Event) {
    return "/placeholder/tb_eventspace.png";
  } else if (type === SpaceType.Provider) {
    return "/placeholder/tb_Providerspace.png";
  } else if (type === SpaceType.Work) {
    return "/placeholder/tb_Workspace.png";
  } else {
    return "/placeholder/tb_communityspace.png";
  }
}

export default getSpaceImage;
