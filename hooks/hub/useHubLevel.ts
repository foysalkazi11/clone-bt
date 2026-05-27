'use client';

import { useParams } from 'next/navigation';
import { useRoom } from 'context/Room.context';

export type HubLevel = 'room' | 'space' | 'site';

export interface HubLevelInfo {
  level: HubLevel;
  /** URL to navigate up to the Space Hub (null at space/site level) */
  spaceHubUrl: string | null;
  /** URL to navigate up to the Site Hub (null at site level) */
  siteHubUrl: string | null;
}

/**
 * Detects which tier of the three-level hub hierarchy the user is currently on:
 *   room  — a specific room's hub     (/tenant/space/home/rooms/[roomSlug]/hub)
 *   space — a space's hub             (/tenant/space/home/hub)
 *   site  — the tenant-wide site hub  (/tenant/home/home/hub)
 */
const useHubLevel = (): HubLevelInfo => {
  const { tenant, space } = useParams<Params>();
  const { isRoom } = useRoom();

  if (space === 'home') {
    return { level: 'site', spaceHubUrl: null, siteHubUrl: null };
  }

  if (isRoom) {
    return {
      level: 'room',
      spaceHubUrl: `/${tenant}/${space}/home/hub`,
      siteHubUrl: `/${tenant}/home/home/hub`,
    };
  }

  return {
    level: 'space',
    spaceHubUrl: null,
    siteHubUrl: `/${tenant}/home/home/hub`,
  };
};

export default useHubLevel;
