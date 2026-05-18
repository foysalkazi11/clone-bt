'use client';

import React from 'react';
import Link from 'next/link';
import useHubLevel from 'hooks/hub/useHubLevel';
import { useSpace } from 'context/Space.context';
import { useRoom } from 'context/Room.context';
import styles from './HubLevelNav.module.scss';

const Separator = (): React.ReactElement => (
  <span className={styles.separator} aria-hidden>›</span>
);

const HubLevelNav = (): React.ReactElement | null => {
  const { level, spaceHubUrl, siteHubUrl } = useHubLevel();
  const { space: spaceData } = useSpace();
  const { name: roomName } = useRoom();

  // Only render when there is at least one parent level to link to
  if (level === 'site') return null;

  return (
    <nav className={styles.nav} aria-label="Hub level">
      {/* Site Hub crumb — always a link when visible */}
      {siteHubUrl && (
        <span className={styles.crumb}>
          <Link href={siteHubUrl} className={styles.link}>
            Site
          </Link>
          <Separator />
        </span>
      )}

      {/* Space Hub crumb */}
      {level === 'room' && spaceHubUrl ? (
        <span className={styles.crumb}>
          <Link href={spaceHubUrl} className={styles.link}>
            {spaceData.name || 'Space'}
          </Link>
          <Separator />
        </span>
      ) : level === 'space' ? (
        <span className={styles.current}>{spaceData.name || 'Space'}</span>
      ) : null}

      {/* Room Hub crumb — current, no link */}
      {level === 'room' && (
        <span className={styles.current}>{roomName || 'Room'}</span>
      )}
    </nav>
  );
};

export default HubLevelNav;
