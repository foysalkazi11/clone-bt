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
  GET_CAMPAIGN,
  GET_SPACE_CAMPAIGNS,
  GET_HUB_CAMPAIGNS,
  CREATE_CAMPAIGN,
  UPDATE_CAMPAIGN,
  DELETE_CAMPAIGN,
  PUBLISH_CAMPAIGN,
  SET_CAMPAIGN_PRODUCT_VISIBILITY,
  SET_PRODUCT_SPACE_VISIBILITY,
  UPDATE_SPACE_PRODUCTS,
  CONNECT_PRINTIFY,
  GET_PRINTIFY_SHOPS,
  GET_PRINTIFY_CATALOG,
  IMPORT_PRINTIFY_PRODUCTS,
  TRIGGER_PRINTIFY_ORDER,
  RECORD_CAMPAIGN_VIEW,
  GET_CAMPAIGN_VIEWS,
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

export const useSpaceProducts = (spaceId: string, eventId?: string, adminMode?: boolean): {
  products: Product[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
} => {
  const { data, loading, error, refetch } = useQuery(GET_SPACE_PRODUCTS, {
    variables: { spaceId, eventId, adminMode },
    skip: !spaceId,
    errorPolicy: 'all',
  });

  return {
    products: (data?.getSpaceProducts ?? []) as Product[],
    loading,
    error: error?.message ?? null,
    refetch,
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

export const useGetCampaign = (campaignId: string): {
  campaign: ShopCampaign | null;
  loading: boolean;
  error: string | null;
} => {
  const { data, loading, error } = useQuery(GET_CAMPAIGN, {
    variables: { campaignId },
    skip: !campaignId,
    errorPolicy: 'all',
  });

  return {
    campaign: (data?.getCampaign ?? null) as ShopCampaign | null,
    loading,
    error: error?.message ?? null,
  };
};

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
  const [createCampaignMutation, { loading, error }] = useMutation(CREATE_CAMPAIGN, {
    refetchQueries: ['GetHubCampaigns'],
    awaitRefetchQueries: true,
  });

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
  const [updateCampaignMutation, { loading, error }] = useMutation(UPDATE_CAMPAIGN, {
    refetchQueries: ['GetHubCampaigns'],
    awaitRefetchQueries: true,
  });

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

// --- Per-context visibility hooks (Priority 25) ---

export const useSetCampaignProductVisibility = (): {
  setCampaignProductVisibility: (campaignId: string, productId: string, isVisible: boolean) => Promise<void>;
  loading: boolean;
} => {
  const [mutate, { loading }] = useMutation(SET_CAMPAIGN_PRODUCT_VISIBILITY);

  const setCampaignProductVisibility = useCallback(
    async (campaignId: string, productId: string, isVisible: boolean): Promise<void> => {
      await mutate({ variables: { campaignId, productId, isVisible } });
    },
    [mutate],
  );

  return { setCampaignProductVisibility, loading };
};

export const useSetProductSpaceVisibility = (): {
  setProductSpaceVisibility: (productId: string, spaceId: string, isVisible: boolean) => Promise<void>;
  loading: boolean;
} => {
  const [mutate, { loading }] = useMutation(SET_PRODUCT_SPACE_VISIBILITY);

  const setProductSpaceVisibility = useCallback(
    async (productId: string, spaceId: string, isVisible: boolean): Promise<void> => {
      await mutate({ variables: { productId, spaceId, isVisible } });
    },
    [mutate],
  );

  return { setProductSpaceVisibility, loading };
};

export const useUpdateSpaceProducts = (): {
  updateSpaceProducts: (spaceId: string, products: Array<{ productId: string; isVisible: boolean }>) => Promise<void>;
  loading: boolean;
} => {
  const [mutate, { loading }] = useMutation(UPDATE_SPACE_PRODUCTS);

  const updateSpaceProducts = useCallback(
    async (spaceId: string, products: Array<{ productId: string; isVisible: boolean }>): Promise<void> => {
      await mutate({ variables: { spaceId, products } });
    },
    [mutate],
  );

  return { updateSpaceProducts, loading };
};

// --- Printify hooks ---

export const useConnectPrintify = (): {
  connectPrintify: (tenantId: string, apiKey: string, shopId: string) => Promise<{ success: boolean }>;
  loading: boolean;
} => {
  const [connectPrintifyMutation, { loading }] = useMutation(CONNECT_PRINTIFY);

  const connectPrintify = useCallback(
    async (tenantId: string, apiKey: string, shopId: string): Promise<{ success: boolean }> => {
      const { data } = await connectPrintifyMutation({ variables: { tenantId, apiKey, shopId } });
      // Backend returns a scalar (String/Boolean) — truthy = success
      if (!data?.connectPrintify) throw new Error('Failed to connect Printify');
      return { success: true };
    },
    [connectPrintifyMutation],
  );

  return { connectPrintify, loading };
};

export const useGetPrintifyShops = (tenantId: string): {
  shops: Array<{ id: string; title: string }>;
  loading: boolean;
  refetch: () => void;
} => {
  const { data, loading, refetch } = useQuery(GET_PRINTIFY_SHOPS, {
    variables: { tenantId },
    skip: !tenantId,
    errorPolicy: 'all',
  });

  return {
    shops: (data?.getPrintifyShops ?? []) as Array<{ id: string; title: string }>,
    loading,
    refetch,
  };
};

export interface PrintifyCatalogVariant {
  printifyVariantId: string;
  title: string;
  price: number;   // cents
}

export interface PrintifyCatalogProduct {
  printifyProductId: string;
  title: string;
  description?: string;
  images: string[];
  variants: PrintifyCatalogVariant[];
}

export const useGetPrintifyCatalog = (
  tenantId: string,
  shopId: string,
  page = 1,
  limit = 20,
): {
  products: PrintifyCatalogProduct[];
  loading: boolean;
  error: string | null;
} => {
  const { data, loading, error } = useQuery(GET_PRINTIFY_CATALOG, {
    variables: { tenantId, shopId, page, limit },
    skip: !tenantId || !shopId,
    errorPolicy: 'all',
  });

  return {
    products: (data?.getPrintifyCatalog ?? []) as PrintifyCatalogProduct[],
    loading,
    error: error?.message ?? null,
  };
};

export const useImportPrintifyProducts = (): {
  importProducts: (tenantId: string, printifyProductIds: string[], spaceId?: string) => Promise<Product[]>;
  loading: boolean;
} => {
  const [importMutation, { loading }] = useMutation(IMPORT_PRINTIFY_PRODUCTS);

  const importProducts = useCallback(
    async (tenantId: string, printifyProductIds: string[], spaceId?: string): Promise<Product[]> => {
      const { data } = await importMutation({
        variables: { tenantId, spaceId: spaceId ?? null, printifyProductIds },
      });
      if (!data?.importPrintifyProducts) throw new Error('Import failed');
      return data.importPrintifyProducts as Product[];
    },
    [importMutation],
  );

  return { importProducts, loading };
};

export const useTriggerPrintifyOrder = (): {
  triggerOrder: (orderId: string) => Promise<boolean>;
  loading: boolean;
} => {
  const [triggerMutation, { loading }] = useMutation(TRIGGER_PRINTIFY_ORDER);

  const triggerOrder = useCallback(
    async (orderId: string): Promise<boolean> => {
      const { data } = await triggerMutation({ variables: { orderId } });
      return !!data?.triggerPrintifyOrder;
    },
    [triggerMutation],
  );

  return { triggerOrder, loading };
};

// --- Campaign attribution hooks (Track 4) ---

export interface CampaignViewInput {
  campaignId: string;
  userId?: string;
  sourceType: string;   // "space" | "room" | "meetup" | "email" | "external"
  sourceId?: string;
  ref?: string;
}

export const useRecordCampaignView = (): {
  recordView: (input: CampaignViewInput) => Promise<void>;
} => {
  const [recordMutation] = useMutation(RECORD_CAMPAIGN_VIEW);

  const recordView = useCallback(
    async (input: CampaignViewInput): Promise<void> => {
      await recordMutation({ variables: { input } });
      // Fire-and-forget — errors are silently swallowed (analytics, non-critical)
    },
    [recordMutation],
  );

  return { recordView };
};

export const useGetCampaignViews = (campaignId: string): {
  views: Array<{ campaignId: string; userId?: string; sourceType: string; sourceId?: string; ref?: string; createdAt: string }>;
  loading: boolean;
  totalViews: number;
} => {
  const { data, loading } = useQuery(GET_CAMPAIGN_VIEWS, {
    variables: { campaignId },
    skip: !campaignId,
    errorPolicy: 'all',
  });

  const views = (data?.getCampaignViews ?? []) as Array<{
    campaignId: string;
    userId?: string;
    sourceType: string;
    sourceId?: string;
    ref?: string;
    createdAt: string;
  }>;

  return { views, loading, totalViews: views.length };
};
