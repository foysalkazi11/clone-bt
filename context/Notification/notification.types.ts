export interface NotificationAction {
  label: string;
  action_url: string;
  _id: string;
}

export interface NotificationBellUserListEntry {
  userId: string;
  read_status: boolean;
  readAt?: string;
}

export interface NotificationBellCreatedBy {
  userId?: string;
  displayName?: string;
  image?: string;
}

export interface INotification {
  _id?: string;
  target?: string;
  type?: string;
  subtype?: string;
  title: string;
  message: string;
  timestamp: string;
  priority?: string;
  actions?: NotificationAction[];
  metadata?: Record<string, unknown>;
  createdAt?: string;
  read_status?: boolean;
  icon?: string;
  link?: string;
  tag?: string;
  badge?: string;
  is_archived?: boolean;
  createdBy?: NotificationBellCreatedBy;
  userList?: NotificationBellUserListEntry[];
  isJoinable?: boolean | null;
}
