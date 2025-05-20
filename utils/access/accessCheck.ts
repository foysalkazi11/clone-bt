import { GraphQLClient } from "graphql-request";
import { GetMyAccessInfoGlobalQuery } from "@type/graphql";
import { defaultUserAccess } from "context/UserRoleAccess.context";
import { accessibleMenu } from "utils/ui/accessibleMenu";
import { defaultMenuItems } from "utils/access/publicPath";

const GET_MY_ACCESS_INFO_GLOBAL = `
  query GetMyAccessInfoGlobal($input: GetMyAccessInfoGlobalInput!) {
    getMyAccessInfoGlobal(input: $input) {
      id
      tenantId
      spaceId
      roomId
      meetId
      userId
      access {
        entityAccess {
          library {
            apps
            directMessages
            meetups {
              call
              meet
              meetNow
              meeting
              permalink
              root
            }
            participants
            rooms
            shelves
            stream {
              comments
              content
              mentions
              messages
              root
              savedItems
            }
            toolBox {
              board
              notes
              posts
              root
              tasks
            }
          }
          settings {
            access
            dashboard
            market
            monetize
            participant
            profile
            root
          }
          spaces {
            mySpace
            root
            spaceHub
          }
        }
        tenantAccess {
          hubAccess {
            library {
              apps
              directMessages
              meetups {
                call
                meet
                meetNow
                meeting
                permalink
                root
              }
              participants
              rooms
              shelves
              stream {
                comments
                content
                mentions
                messages
                root
                savedItems
              }
              toolBox {
                board
                notes
                posts
                root
                tasks
              }
            }
            settings {
              access
              dashboard
              market
              monetize
              participant
              profile
              root
            }
            spaces {
              mySpace
              root
              spaceHub
            }
          }
          tenantSites
        }
      }
    }
  }
`;

interface AccessCheckParams {
  token: string;
  tenant: string;
  space: string;
  pathname: string;
  meetupId: string;
  userId: string;
}

export async function checkUserAccess({
  token,
  tenant,
  space,
  pathname,
  meetupId,
  userId,
}: AccessCheckParams) {
  try {
    const graphqlClient = new GraphQLClient(
      process.env.NEXT_PUBLIC_GRAPHQL_URL || "",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    const { getMyAccessInfoGlobal } =
      await graphqlClient.request<GetMyAccessInfoGlobalQuery>(
        GET_MY_ACCESS_INFO_GLOBAL,
        {
          input: {
            tenantId: tenant,
            spaceId: space,
            roomId: pathname.includes("/rooms/")
              ? pathname.split("/rooms/")[1].split("/")[0]
              : "",
            meetId: meetupId,
            userId: userId,
          },
        },
      );

    const userAccess = getMyAccessInfoGlobal || defaultUserAccess;
    const isHome = space === "home";

    // Check if user has access to the current path
    const hasAccess = accessibleMenu(defaultMenuItems, userAccess, isHome).some(
      (item) => pathname.includes(item.link),
    );

    return {
      hasAccess,
      userAccess,
    };
  } catch (error) {
    console.error("Error checking user access:", error);
    return {
      hasAccess: false,
      userAccess: defaultUserAccess,
    };
  }
}
