'use client';

import React, { useMemo, useState } from 'react';
import { useSpace } from 'context/Space.context';
import { useRoom } from 'context/Room.context';
import { useUserRoleAccess } from 'context/UserRoleAccess.context';
import { RoleAccessEnum } from '@type/graphql';
import HubCenterPanel from 'partials/pages/hub/HubCenterPanel';
import HubFeedTabs from 'partials/pages/hub/partials/HubFeedTabs';
import HubLayoutDialog from 'partials/pages/hub/partials/HubLayoutDialog';
import HubLevelNav from 'partials/pages/hub/partials/HubLevelNav';

const HubPage = (): React.ReactElement => {
  const { space } = useSpace();
  const { isRoom, discoveryImage } = useRoom();
  const { currentSettingAccess } = useUserRoleAccess();
  const [showBanner, setShowBanner] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Admins have non-Na settings root access (same gate as sidemenu Settings link)
  const isAdmin = currentSettingAccess.root !== RoleAccessEnum.Na;

  const banner = useMemo(() => {
    if (!isRoom) return space.banner ?? '';
    return discoveryImage ?? '';
  }, [discoveryImage, isRoom, space.banner]);

  return (
    <div className="relative flex flex-col h-full overflow-hidden group">
      {/* Admin layout edit button — hidden until hover */}
      {isAdmin && !isDialogOpen && (
        <div className="absolute top-2 right-3 z-10 opacity-0 group-hover:opacity-60 transition-opacity duration-200">
          <button
            aria-label="Edit homepage layout"
            title="Edit Homepage"
            className="w-8 h-8 flex items-center justify-center text-base rounded border border-[var(--border)] bg-[var(--background-light)] hover:border-[var(--primary,#fe5d1f)] hover:text-[var(--primary,#fe5d1f)] hover:opacity-100"
            onClick={() => setIsDialogOpen(true)}
          >
            ⊞
          </button>
        </div>
      )}

      {banner && showBanner && (
        <div
          className="relative h-[300px] bg-cover bg-center transition-all duration-1000 flex-shrink-0"
          style={{ backgroundImage: `url(${banner})` }}
        />
      )}

      <HubLevelNav />
      <HubFeedTabs />
      <HubCenterPanel setShowBanner={setShowBanner} />

      {isDialogOpen && (
        <HubLayoutDialog onClose={() => setIsDialogOpen(false)} />
      )}
    </div>
  );
};

export default HubPage;
