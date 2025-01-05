import { SpaceType } from "@type/graphql";

function getSpaceImage(type: SpaceType) {
  if (type === SpaceType.Community) {
    return "/assets/images/placeholder/tb_communityspace.png";
  } else if (type === SpaceType.Event) {
    return "/assets/images/placeholder/tb_eventspace.png";
  } else if (type === SpaceType.Provider) {
    return "/assets/images/placeholder/tb_Providerspace.png";
  } else if (type === SpaceType.Work) {
    return "/assets/images/placeholder/tb_Workspace.png";
  } else {
    return "/assets/images/placeholder/tb_communityspace.png";
  }
}

export default getSpaceImage;
