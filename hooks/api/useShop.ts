'use client';
import { useCallback } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import {
  GET_HUB_PRODUCTS,
  GET_SPACE_PRODUCTS,
  CREATE_PRODUCT,
  UPDATE_PRODUCT,
  ARCHIVE_PRODUCT,
  DELETE_PRODUCT,
  ASSIGN_PRODUCT_TO_SPACES,
  GET_SPACE_CAMPAIGNS,
  GET_HUB_CAMPAIGNS,
  CREATE_CAMPAIGN,
  UPDATE_CAMPAIGN,
  DELETE_CAMPAIGN,
  PUBLISH_CAMPAIGN,
  CONNECT_PRINTIFY,
  GET_PRINTIFY_SHOPS,
} from '@graphql/shop.graphql';
import type { Product, ShopCampaign } from 'types/product.types';

// --- Product hooks ---

export const useHubProducts = (tenantId: string, status?: string): {
  products: Product[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
} => {
  const { data, loading, error, refetch } = useQuery(GET_HUB_PRODUCTS, {
    variables: { tenantId, status },
    skip: !tenantId,
    errorPolicy: 'all',
  });

  return {
    products: (data?.getHubProducts ?? []) as Product[],
    loading,
    error: error?.message ?? null,
    refetch,
  };
};

export const useSpaceProducts = (spaceId: string, eventId?: string): {
  products: Product[];
  loading: boolean;
  error: string | null;
} => {
  const { data, loading, error } = useQuery(GET_SPACE_PRODUCTS, {
    variables: { spaceId, eventId },
    skip: !spaceId,
    errorPolicy: 'all',
  });

  return {
    products: (data?.getSpaceProducts ?? []) as Product[],
    loading,
    error: error?.message ?? null,
  };
};

export const useCreateProduct = (): {
  createProduct: (input: Record<string, unknown>) => Promise<Product>;
  loading: boolean;
  error: string | null;
} => {
  const [createProductMutation, { loading, error }] = useMutation(CREATE_PRODUCT);

  const createProduct = useCallback(
    async (input: Record<string, unknown>): Promise<Product> => {
      const { data } = await createProductMutation({ variables: { input } });
      if (!data?.createProduct) throw new Error('Failed to create product');
      return data.createProduct as Product;
    },
    [createProductMutation],
  );

  return { createProduct, loading, error: error?.message ?? null };
};

export const useUpdateProduct = (): {
  updateProduct: (id: string, input: Record<string, unknown>) => Promise<Product>;
  loading: boolean;
  error: string | null;
} => {
  const [updateProductMutation, { loading, error }] = useMutation(UPDATE_PRODUCT);

  const updateProduct = useCallback(
    async (id: string, input: Record<string, unknown>): Promise<Product> => {
      const { data } = await updateProductMutation({ variables: { id, input } });
      if (!data?.updateProduct) throw new Error('Failed to update product');
      return data.updateProduct as Product;
    },
    [updateProductMutation],
  );

  return { updateProduct, loading, error: error?.message ?? null };
};

export const useArchiveProduct = (): {
  archiveProduct: (id: string) => Promise<void>;
  loading: boolean;
} => {
  const [archiveProductMutation, { loading }] = useMutation(ARCHIVE_PRODUCT);

  const archiveProduct = useCallback(
    async (id: string): Promise<void> => {
      await archiveProductMutation({ variables: { id } });
    },
    [archiveProductMutation],
  );

  return { archiveProduct, loading };
};

export const useDeleteProduct = (): {
  deleteProduct: (id: string) => Promise<void>;
  loading: boolean;
} => {
  const [deleteProductMutation, { loading }] = useMutation(DELETE_PRODUCT);

  const deleteProduct = useCallback(
    async (id: string): Promise<void> => {
      await deleteProductMutation({ variables: { id } });
    },
    [deleteProductMutation],
  );

  return { deleteProduct, loading };
};

export const useAssignProductToSpaces = (): {
  assignProductToSpaces: (productId: string, spaceIds: string[]) => Promise<Product>;
  loading: boolean;
} => {
  const [assignMutation, { loading }] = useMutation(ASSIGN_PRODUCT_TO_SPACES);

  const assignProductToSpaces = useCallback(
    async (productId: string, spaceIds: string[]): Promise<Product> => {
      const { data } = await assignMutation({ variables: { productId, spaceIds } });
      if (!data?.assignProductToSpaces) throw new Error('Failed to assign product');
      return data.assignProductToSpaces as Product;
    },
    [assignMutation],
  );

  return { assignProductToSpaces, loading };
};

// --- Campaign hooks ---

export const useSpaceCampaigns = (spaceId: string): {
  campaigns: ShopCampaign[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
} => {
  const { data, loading, error, refetch } = useQuery(GET_SPACE_CAMPAIGNS, {
    variables: { spaceId },
    skip: !spaceId,
    errorPolicy: 'all',
  });

  return {
    campaigns: (data?.getSpaceCampaigns ?? []) as ShopCampaign[],
    loading,
    error: error?.message ?? null,
    refetch,
  };
};

export const useHubCampaigns = (tenantId: string): {
  campaigns: ShopCampaign[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
} => {
  const { data, loading, error, refetch } = useQuery(GET_HUB_CAMPAIGNS, {
    variables: { tenantId },
    skip: !tenantId,
    errorPolicy: 'all',
  });

  return {
    campaigns: (data?.getHubCampaigns ?? []) as ShopCampaign[],
    loading,
    error: error?.message ?? null,
    refetch,
  };
};

export const useCreateCampaign = (): {
  createCampaign: (input: Record<string, unknown>) => Promise<ShopCampaign>;
  loading: boolean;
  error: string | null;
} => {
  const [createCampaignMutation, { loading, error }] = useMutation(CREATE_CAMPAIGN);

  const createCampaign = useCallback(
    async (input: Record<string, unknown>): Promise<ShopCampaign> => {
      const { data } = await createCampaignMutation({ variables: { input } });
      if (!data?.createCampaign) throw new Error('Failed to create campaign');
      return data.createCampaign as ShopCampaign;
    },
    [createCampaignMutation],
  );

  return { createCampaign, loading, error: error?.message ?? null };
};

export const useUpdateCampaign = (): {
  updateCampaign: (id: string, input: Record<string, unknown>) => Promise<ShopCampaign>;
  loading: boolean;
  error: string | null;
} => {
  const [updateCampaignMutation, { loading, error }] = useMutation(UPDATE_CAMPAIGN);

  const updateCampaign = useCallback(
    async (id: string, input: Record<string, unknown>): Promise<ShopCampaign> => {
      const { data } = await updateCampaignMutation({ variables: { id, input } });
      if (!data?.updateCampaign) throw new Error('Failed to update campaign');
      return data.updateCampaign as ShopCampaign;
    },
    [updateCampaignMutation],
  );

  return { updateCampaign, loading, error: error?.message ?? null };
};

export const useDeleteCampaign = (): {
  deleteCampaign: (id: string) => Promise<void>;
  loading: boolean;
} => {
  const [deleteCampaignMutation, { loading }] = useMutation(DELETE_CAMPAIGN);

  const deleteCampaign = useCallback(
    async (id: string): Promise<void> => {
      await deleteCampaignMutation({ variables: { id } });
    },
    [deleteCampaignMutation],
  );

  return { deleteCampaign, loading };
};

export const usePublishCampaign = (): {
  publishCampaign: (id: string, channel: string, channelId?: string) => Promise<ShopCampaign>;
  loading: boolean;
} => {
  const [publishCampaignMutation, { loading }] = useMutation(PUBLISH_CAMPAIGN);

  const publishCampaign = useCallback(
    async (id: string, channel: string, channelId?: string): Promise<ShopCampaign> => {
      const { data } = await publishCampaignMutation({ variables: { id, channel, channelId } });
      if (!data?.publishCampaign) throw new Error('Failed to publish campaign');
      return data.publishCampaign as ShopCampaign;
    },
    [publishCampaignMutation],
  );

  return { publishCampaign, loading };
};

// --- Printify hooks ---

export const useConnectPrintify = (): {
  connectPrintify: (tenantId: string, apiKey: string) => Promise<void>;
  loading: boolean;
} => {
  const [connectPrintifyMutation, { loading }] = useMutation(CONNECT_PRINTIFY);

  const connectPrintify = useCallback(
    async (tenantId: string, apiKey: string): Promise<void> => {
      const { data } = await connectPrintifyMutation({ variables: { tenantId, apiKey } });
      if (!data?.connectPrintify) throw new Error('Failed to connect Printify');
    },
    [connectPrintifyMutation],
  );

  return { connectPrintify, loading };
};

export const useGetPrintifyShops = (tenantId: string): {
  shops: Array<{ id: string; title: string }>;
  loading: boolean;
} => {
  const { data, loading } = useQuery(GET_PRINTIFY_SHOPS, {
    variables: { tenantId },
    skip: !tenantId,
    errorPolicy: 'all',
  });

  return {
    shops: (data?.getPrintifyShops ?? []) as Array<{ id: string; title: string }>,
    loading,
  };
};
