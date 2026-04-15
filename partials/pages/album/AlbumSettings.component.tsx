'use client';
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark } from '@fortawesome/pro-regular-svg-icons';
import type { AlbumBrowserLayout } from 'types/album.types';
import styles from './AlbumSettings.module.scss';

// SingleAccess placeholder — mirrors ParticipantAccess.component.tsx pattern
// TODO: Wire to participantAccess.addingToAlbum / creatingGallery when backend ships the schema fields
const SettingsAccessRow = ({
  label,
  description,
}: {
  label: string;
  description: string;
}): React.ReactElement => (
  <div className={styles.accessRow}>
    <div className={styles.accessRow__text}>
      <p className={styles.accessRow__label}>{label}</p>
      <p className={styles.accessRow__desc}>{description}</p>
    </div>
    <select
      className={styles.accessRow__select}
      disabled
      aria-label={label}
      title="Backend field required — pending schema update"
    >
      <option>Member</option>
      <option>Organizer</option>
      <option>Admin</option>
    </select>
  </div>
);

interface AlbumSettingsProps {
  layout: AlbumBrowserLayout;
  onLayoutChange: (layout: AlbumBrowserLayout) => void;
  onClose: () => void;
}

const AlbumSettings = ({
  layout,
  onLayoutChange,
  onClose,
}: AlbumSettingsProps): React.ReactElement => {
  return (
    <div className={styles.settings}>
      <div className={styles.header}>
        <h3 className={styles.header__title}>Album Settings</h3>
        <button
          type="button"
          className={styles.header__close}
          onClick={onClose}
          aria-label="Close settings"
        >
          <FontAwesomeIcon icon={faXmark} />
        </button>
      </div>

      <div className={styles.body}>
        {/* Participant access — stubbed until backend ships participantAccess fields */}
        <div className={styles.section}>
          <p className={styles.section__label}>Permissions</p>
          <SettingsAccessRow
            label="Add to Photo Album"
            description="Minimum role required to upload photos"
          />
          <SettingsAccessRow
            label="Create Gallery"
            description="Minimum role required to create galleries"
          />
          <p className={styles.section__pending}>
            Permission dropdowns are pending backend schema update
            (participantAccess.addingToAlbum + creatingGallery).
          </p>
        </div>

        {/* Default view */}
        <div className={styles.section}>
          <p className={styles.section__label}>Default View</p>
          <div className={styles.layoutOptions}>
            {(['grid', 'masonry'] as AlbumBrowserLayout[]).map((opt) => (
              <label key={opt} className={styles.layoutOption}>
                <input
                  type="radio"
                  name="albumLayout"
                  value={opt}
                  checked={layout === opt}
                  onChange={() => onLayoutChange(opt)}
                  className={styles.layoutOption__radio}
                />
                <span className={styles.layoutOption__label}>
                  {opt.charAt(0).toUpperCase() + opt.slice(1)}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlbumSettings;
