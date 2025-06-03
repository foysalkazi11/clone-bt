import { useQuery } from "@apollo/client";
import { MEDIA_TAGS, MEDIA_TAGS_GLOBAL } from "@graphql/shelf.graphql";
import { useUser } from "context/Auth.context";
import { useTenant } from "context/Tenant.context";
import { useParams } from "next/navigation";

interface MediaTagsInput {
  spaceId: string;
  roomSlug?: string;
  chatId?: string;
}

interface UseMediaTagsProps {
  input: MediaTagsInput;
}

interface UseMediaTagsReturn {
  tags: string[] | null;
  loading: boolean;
}

export const useMediaTags = (): UseMediaTagsReturn => {
  const { id } = useUser();
  const { slug: tenantId } = useTenant();
  const params = useParams();

  const input: MediaTagsInput = {
    spaceId: params.space as string,
    roomSlug: params.room !== "room" ? (params.room as string) : "",
    chatId: (params.chat as string) || "",
  };

  const queryVariables = {
    input: {
      ...input,
      ...(id ? {} : { tenantId }),
    },
  };

  const { data: hubData, loading: hubLoading } = useQuery(MEDIA_TAGS, {
    variables: queryVariables,
    skip: !id,
  });

  const { data: globalData, loading: globalLoading } = useQuery(
    MEDIA_TAGS_GLOBAL,
    {
      variables: queryVariables,
      skip: !!id,
    },
  );

  const tags = id
    ? hubData?.getAllMediaTags
    : globalData?.getAllMediaTagsGlobal;

  return {
    tags: tags || null,
    loading: id ? hubLoading : globalLoading,
  };
};
