export interface Channel {
  _id: string;
  spaceId: string;
  tenantId: string;
  name: string;
  slug: string;
  description?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateChannelInput {
  spaceId: string;
  tenantId: string;
  name: string;
  slug: string;
  description?: string;
}

export interface UpdateChannelInput {
  name?: string;
  slug?: string;
  description?: string;
}
