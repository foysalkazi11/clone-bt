import { ApolloCache } from "@apollo/client";
import { NOTIFICATIONS } from "@graphql/notification.graphql";
import routes from "routes";

type NotificationKey = keyof typeof routes.library;

export function addNotification(
  cache: ApolloCache<object>,
  space: string,
  key: NotificationKey,
) {
  cache.updateQuery(
    {
      query: NOTIFICATIONS,
      variables: { input: { space } },
    },
    (prevCache) => {
      if (!prevCache) return prevCache;
      return {
        listNotification: {
          ...prevCache.listNotification,
          // @ts-ignore
          [key]: (prevCache.listNotification[key] || 0) + 1,
        },
      };
    },
  );
}

export function resetNotification(
  cache: ApolloCache<object>,
  space: string,
  key: NotificationKey,
) {
  cache.updateQuery(
    {
      query: NOTIFICATIONS,
      variables: {
        input: {
          space,
        },
      },
    },
    (cache) => {
      return {
        listNotification: {
          ...cache?.listNotification!,
          [key]: 0,
        },
      };
    },
  );
}
