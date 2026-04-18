import type { Metadata } from 'next';
import React from 'react';
import { getClient } from 'library/apollo/server';
import { GET_GALLERY } from 'graphql/album.graphql';
import GalleryPublicViewer from 'partials/pages/album/GalleryPublicViewer.component';

type Params = { tenant: string; id: string };

export async function generateMetadata(
  { params }: { params: Promise<Params> },
): Promise<Metadata> {
  const { id } = await params;
  try {
    const client = await getClient();
    const { data } = await client.query({
      query: GET_GALLERY,
      variables: { galleryId: id },
    });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const gallery = (data as any)?.getGallery;
    const coverUrl: string | undefined = gallery?.photos?.[0]?.url;
    return {
      title: gallery?.name ?? 'Gallery',
      description: gallery?.description ?? undefined,
      openGraph: {
        title: gallery?.name,
        description: gallery?.description ?? undefined,
        images: coverUrl ? [{ url: coverUrl }] : [],
      },
    };
  } catch {
    return { title: 'Gallery' };
  }
}

const GalleryPage = async ({ params }: { params: Promise<Params> }): Promise<React.ReactElement> => {
  const { id } = await params;
  return <GalleryPublicViewer galleryId={id} />;
};

export default GalleryPage;
