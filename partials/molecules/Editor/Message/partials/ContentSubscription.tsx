import { useSubscription } from "@apollo/client";
import { SUBSCRIBE_CONTENT_UPLOAD } from "@graphql/contents.graphql";
import { ContentFragment } from "@type/graphql";
import { useCallback } from "react";

interface ContentSubscriptionProps {
  content: ContentFragment;
  onThumbnailUpdate: (updatedContent: any, client: any) => void;
}

const ContentSubscription = ({
  content,
  onThumbnailUpdate,
}: ContentSubscriptionProps) => {
  const handleData = useCallback(
    ({ data, client }: { data: any; client: any }) => {
      console.log({ useSubscription: data, contentId: content._id });
      const updatedContent = data.data?.onThumbnailUploadConfirmed;

      if (!updatedContent) return;

      onThumbnailUpdate(updatedContent, client);
    },
    [content._id, onThumbnailUpdate],
  );

  useSubscription(SUBSCRIBE_CONTENT_UPLOAD, {
    variables: { id: content._id },
    skip: !content._id,
    onData: handleData,
  });

  // This component doesn't render anything, it just handles the subscription
  return null;
};

export default ContentSubscription;
