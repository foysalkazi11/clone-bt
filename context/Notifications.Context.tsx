"use client";
import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { NetworkStatus, useMutation, useQuery } from "@apollo/client";
import { useUser } from "./Auth.context";
import playNotification from "utils/ui/playNotification";
import { usePusherNotificationChannel } from "./Notification/usePusherNotificationChannel";
import type { INotification } from "./Notification/notification.types";
import {
  LIST_NOTIFICATION_BELL,
  MARK_NOTIFICATION_BELL_AS_READ,
} from "@graphql/notification.graphql";
import {
  bellHasMoreNextPage,
  mapBellItemsToNotifications,
  mergeBellIntoList,
  normalizeBellNextToken,
} from "./Notification/notificationBell.utils";

const BELL_PAGE_SIZE = 25;

export interface INotificationsContext {
  notifications: INotification[];
  newCount: number;
  newCountReset: () => void;
  refetchBell: () => Promise<unknown>;
  loadMore: () => Promise<void>;
  hasMore: boolean;
  loading: boolean;
  loadingMore: boolean;
  markBellAsRead: (notificationId: string) => Promise<void>;
  markAllBellAsRead: () => Promise<void>;
}

const NotificationsContext = createContext<INotificationsContext>({
  notifications: [],
  newCount: 0,
  newCountReset: () => {},
  refetchBell: async () => {},
  loadMore: async () => {},
  hasMore: false,
  loading: false,
  loadingMore: false,
  markBellAsRead: async () => {},
  markAllBellAsRead: async () => {},
});

const NotificationsProvider = ({ children }: { children: React.ReactNode }) => {
  const { token, tenant, id } = useUser();
  const canFetch = Boolean(token && tenant && id);

  const [notifications, setNotifications] = useState<INotification[]>([]);
  const [nextToken, setNextToken] = useState<string | null>(null);
  const [fallbackUnreadBump, setFallbackUnreadBump] = useState(0);

  const { data, loading, networkStatus, fetchMore, refetch } = useQuery(
    LIST_NOTIFICATION_BELL,
    {
      variables: { input: { limit: BELL_PAGE_SIZE } },
      skip: !canFetch,
      notifyOnNetworkStatusChange: true,
      onCompleted: (res) => {
        const bell = res.listNotificationBell;
        if (!bell) return;
        setNotifications(mapBellItemsToNotifications(bell.items));
        setNextToken(normalizeBellNextToken(bell.nextToken));
        setFallbackUnreadBump(0);
      },
    },
  );

  const loadingMore = networkStatus === NetworkStatus.fetchMore;

  const [markBellMutation] = useMutation(MARK_NOTIFICATION_BELL_AS_READ);

  const nextFromData = normalizeBellNextToken(data?.listNotificationBell?.nextToken);
  const effectiveNext = nextFromData ?? nextToken;
  const hasMore = bellHasMoreNextPage(effectiveNext);

  const unreadFromList = useMemo(
    () => notifications.filter((n) => n.read_status !== true).length,
    [notifications],
  );

  const newCount =
    loading && notifications.length === 0
      ? fallbackUnreadBump
      : unreadFromList;

  const handlePusherNotification = useCallback((payload: INotification) => {
    if (payload?.priority?.toLowerCase() === "high") {
      playNotification();
    }
    setNotifications((prev) => mergeBellIntoList(prev, payload));
    setFallbackUnreadBump((b) => b + 1);
  }, []);

  usePusherNotificationChannel(handlePusherNotification);

  const newCountReset = useCallback(() => {
    setFallbackUnreadBump(0);
  }, []);

  const refetchBell = useCallback(async () => {
    if (!canFetch) return;
    const { data: res } = await refetch({
      input: { limit: BELL_PAGE_SIZE },
    });
    const bell = res?.listNotificationBell;
    if (bell) {
      setNotifications(mapBellItemsToNotifications(bell.items));
      setNextToken(normalizeBellNextToken(bell.nextToken));
    }
    setFallbackUnreadBump(0);
  }, [canFetch, refetch]);

  const loadMore = useCallback(async () => {
    const tokenVal = effectiveNext;
    if (!canFetch || !tokenVal || loadingMore || loading) return;
    await fetchMore({
      variables: { input: { limit: BELL_PAGE_SIZE, nextToken: tokenVal } },
      updateQuery: (prev, { fetchMoreResult }) => {
        if (!fetchMoreResult?.listNotificationBell || !prev.listNotificationBell) {
          return prev;
        }
        return {
          ...prev,
          listNotificationBell: {
            ...fetchMoreResult.listNotificationBell,
            items: [
              ...prev.listNotificationBell.items,
              ...fetchMoreResult.listNotificationBell.items,
            ],
          },
        };
      },
    });
  }, [canFetch, effectiveNext, loadingMore, loading, fetchMore]);

  const markBellAsRead = useCallback(
    async (notificationId: string) => {
      if (!notificationId) return;
      setNotifications((prev) =>
        prev.map((n) =>
          n._id === notificationId ? { ...n, read_status: true } : n,
        ),
      );
      try {
        await markBellMutation({
          variables: {
            input: { notificationId, read_status: true },
          },
        });
      } catch {
        await refetchBell();
      }
    },
    [markBellMutation, refetchBell],
  );

  const markAllBellAsRead = useCallback(async () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read_status: true })));
    try {
      await markBellMutation({
        variables: { input: { markAll: true, read_status: true } },
      });
    } catch {
      await refetchBell();
    }
  }, [markBellMutation, refetchBell]);

  const value = useMemo(
    () => ({
      notifications,
      newCount,
      newCountReset,
      refetchBell,
      loadMore,
      hasMore,
      loading,
      loadingMore,
      markBellAsRead,
      markAllBellAsRead,
    }),
    [
      notifications,
      newCount,
      newCountReset,
      refetchBell,
      loadMore,
      hasMore,
      loading,
      loadingMore,
      markBellAsRead,
      markAllBellAsRead,
    ],
  );

  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  );
};

export default NotificationsProvider;

export const useNotifications = (): INotificationsContext => {
  return useContext(NotificationsContext);
};

export type { INotification } from "./Notification/notification.types";
