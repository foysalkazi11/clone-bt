'use client';
import React, { Fragment } from 'react';
import { useSearchParams } from 'next/navigation';
import { useSpace } from 'context/Space.context';
import { SpaceType } from '@type/graphql';
import ThreadHeader from '@atomic/organism/Threads/partials/Header.component';
import Categories from '@atomic/organism/Threads/partials/Categories.component';
import Contents from '@atomic/organism/Threads/partials/Contents.component';
import SpaceThread from '@atomic/organism/Threads/Space/SpaceThread.component';
import CommunityCenterPanel from 'partials/pages/community/CommunityCenterPanel';
import AlbumViewer from '@atomic/pages/album/AlbumViewer.component';
import { useAlbumViewer } from 'partials/pages/album/albumViewerStore';
import { SearchParams } from '@atomic/organism/Threads/types/enums';

// ─── AlbumCenterPage ──────────────────────────────────────────────────────────
//
// Center slot for the album route. Shows the photo viewer when a thumbnail is
// clicked (store photoId set), otherwise falls back to the stream — so the
// center panel is never blank while the user browses the album panel on the right.

const AlbumCenterPage = (): React.ReactElement => {
  const { photoId } = useAlbumViewer();
  const { space } = useSpace();
  const searchParams = useSearchParams();
  const isCommunitySpace = space.spaceType?.toUpperCase() === SpaceType.Community;

  // Photo selected — show the viewer
  if (photoId !== null) {
    return <AlbumViewer />;
  }

  // No photo selected — show the stream so the center isn't blank
  if (isCommunitySpace) {
    return <CommunityCenterPanel />;
  }

  const type = searchParams.get(SearchParams.MESSAGE_TYPE) || '';

  return (
    <Fragment>
      <ThreadHeader memberName="Stream" />
      <Categories />
      {type === 'CONTENTS' ? <Contents /> : <SpaceThread />}
    </Fragment>
  );
};

export default AlbumCenterPage;
