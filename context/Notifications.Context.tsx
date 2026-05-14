"use client";
import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { toast } from "react-toastify";
import { NetworkStatus, useMutation, useQuery, useSubscription } from "@apollo/client";
import { useUser } from "./Auth.context";
import playNotification from "utils/ui/playNotification";
import { usePusherNotificationChannel } from "./Notification/usePusherNotificationChannel";
import type { INotification } from "./Notification/notification.types";
import {
  LIST_NOTIFICATION_BELL,
  MARK_SINGLE_NOTIFICATION_AS_READ,
  MARK_ALL_NOTIFICATIONS_AS_READ,
  ON_MEET_JOINABLE_STATUS_CHANGED,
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

  const [markSingleMutation] = useMutation(MARK_SINGLE_NOTIFICATION_AS_READ);
  const [markAllMutation] = useMutation(MARK_ALL_NOTIFICATIONS_AS_READ);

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
    if (payload.tag?.startsWith("recording-ready-") && payload.link) {
      toast(
        <span>
          <strong>{payload.title}</strong>
          <br />
          <a href={payload.link} download target="_blank" rel="noreferrer">
            Download recording
          </a>
        </span>,
        { autoClose: false, closeOnClick: false },
      );
    }
    setNotifications((prev) => mergeBellIntoList(prev, payload));
    setFallbackUnreadBump((b) => b + 1);
  }, []);

  usePusherNotificationChannel(handlePusherNotification);

  useSubscription(ON_MEET_JOINABLE_STATUS_CHANGED, {
    variables: { tenantId: tenant ?? "" },
    skip: !canFetch,
    onData({ data }) {
      const result = data.data?.onMeetJoinableStatusChanged;
      if (!result) return;
      const { meetId, isJoinable } = result;
      setNotifications((prev) =>
        prev.map((n) =>
          n.metadata?.meetId === meetId ? { ...n, isJoinable } : n,
        ),
      );
    },
  });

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
        await markSingleMutation({
          variables: { input: { notificationId } },
        });
      } catch {
        await refetchBell();
      }
    },
    [markSingleMutation, refetchBell],
  );

  const markAllBellAsRead = useCallback(async () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read_status: true })));
    try {
      await markAllMutation();
      await refetchBell();
    } catch {
      await refetchBell();
    }
  }, [markAllMutation, refetchBell]);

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
