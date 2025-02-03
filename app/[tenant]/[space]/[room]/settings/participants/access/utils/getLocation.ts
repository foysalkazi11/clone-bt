import { InviteType, RequestsQuery } from "@type/graphql";
import routes from "routes";

export default function getInheritance(
  data: RequestsQuery["getInviteInfo"]["invites"][number],
  params: Params,
): { source: string; link: string; breadcrumb: string } {
  const { tenant } = params;

  switch (data.inviteType) {
    case InviteType.Space:
      return {
        source: "Space Hub",
        link: `/${tenant}/home/${routes.library.participants}`,
        breadcrumb: "",
      };
    case InviteType.Room:
      return {
        source: data.spaceId?.name!,
        link: `/${tenant}/${data.spaceId?.slug}/rooms/${data.roomId?.slug}/${routes.library.participants}`,
        breadcrumb: "Space Hub",
      };
    case InviteType.Tenant:
      return {
        source: "Tenant",
        link: `/${tenant}`,
        breadcrumb: "",
      };
    case InviteType.Shelf:
      if (data.roomId) {
        return {
          source: data.roomId?.name ?? "",
          link: `/${tenant}/${data.spaceId?.slug}/rooms/${data.roomId?.slug}`,
          breadcrumb: data.spaceId?.name ?? "",
        };
      } else {
        return {
          source: data.spaceId?.name ?? "",
          link: `/${tenant}/${data.spaceId?.slug}`,
          breadcrumb: "",
        };
      }
    case InviteType.Meet:
      if (data.roomId) {
        return {
          source: data.roomId?.name ?? "",
          link: `/${tenant}/${data.spaceId?.slug}/rooms/${data.roomId?.slug}`,
          breadcrumb: data.spaceId?.name ?? "",
        };
      } else {
        return {
          source: data.spaceId?.name ?? "",
          link: `/${tenant}/${data.spaceId?.slug}`,
          breadcrumb: "",
        };
      }
    default: {
      return {
        source: "",
        link: "",
        breadcrumb: "",
      };
    }
  }
}

// export default function getLocation(
//   data: RequestsQuery["getInviteInfo"]["invites"][number],
//   params: Params,
// ): { source: string; link: string; breadcrumb: string } {
//   // const { space = "", room = "" } = variables as any;
//   // const tenant = readField<Message["tenantId"]>("tenantId") ?? "";
//   const { tenant, space, room } = params;
//   const spaceInfo = data.spaceId;
//   const roomInfo = data.roomId;
//   const mediaInfo = data.mediaId;

//   // Media Handle
//   if (mediaInfo) {
//     // const mediaId = readField("_id", mediaInfo);
//     // const mediaName = readField("name", mediaInfo);
//     // const archiveInfo = readField<Reference>("archiveInfo");
//     // const archiveId = readField("_id", archiveInfo);
//     // const archiveName = readField("archiveName", archiveInfo);
//     // return {
//     //   source: mediaName,
//     //   link: getLink(`archive/${archiveId}/comments/mediaId_${mediaId}`, {
//     //     tenant,
//     //     space: spaceInfo?.slug,
//     //     room: roomInfo?.slug,
//     //   }),
//     //   breadcrumb: `${archiveName} > ${roomInfo ? `${roomInfo.name} > ` : ""}${spaceInfo?.name}`,
//     // };
//     return {
//       source: "",
//       link: "aa",
//       breadcrumb: "",
//     };
//   } else {
//     const route = getLink(`${routes.library.participants}`, {
//       tenant,
//       space: spaceInfo?.slug,
//       room: roomInfo?.slug,
//     });

//     // Room Level
//     if (room && space) {
//       return { source: "", link: "", breadcrumb: "" };
//     }

//     // Space Level
//     if (space !== "home") {
//       if (roomInfo) {
//         return {
//           source: roomInfo.name,
//           link: route,
//           breadcrumb: "",
//         };
//       } else {
//         return { source: "", link: "", breadcrumb: "" };
//       }
//     }

//     // Hub Level
//     if (space === "home") {
//       if (roomInfo) {
//         return {
//           source: roomInfo.name,
//           link: route,
//           breadcrumb: `${spaceInfo?.name}`,
//         };
//       } else if (spaceInfo?.slug !== "home") {
//         return {
//           source: spaceInfo?.name ?? "",
//           link: route,
//           breadcrumb: "",
//         };
//       } else {
//         return { source: "", link: "", breadcrumb: "" };
//       }
//     }

//     return { source: "", link: "", breadcrumb: "" };
//   }
// }

function getLink(
  extension: string,
  { tenant, space, room }: { tenant?: string; space?: string; room?: string },
) {
  return `/${tenant}/${space}${room ? `/${routes.library.rooms}/${room}` : ""}/${extension}`;
}
