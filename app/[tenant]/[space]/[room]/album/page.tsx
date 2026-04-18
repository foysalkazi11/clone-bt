'use client';
import React from 'react';
import SpaceWrapper from '@atomic/organism/Wrapper/Wrapper.component';
import AlbumPanel from '@atomic/pages/album/AlbumPanel.component';

const AlbumPage = (): React.ReactElement => {
  return (
    <SpaceWrapper>
      <AlbumPanel />
    </SpaceWrapper>
  );
};

export default AlbumPage;
