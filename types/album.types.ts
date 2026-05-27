export type PhotoStatus = 'active' | 'deleted';
export type PhotoMediaType = 'photo' | 'video';
export type GalleryTransition = 'fade' | 'slide' | 'none';
export type AlbumBrowserLayout = 'grid' | 'masonry'; // carousel not valid for album browser (Mode 1)
export type GalleryLayout = 'grid' | 'masonry' | 'carousel'; // carousel valid for deployments only
export type GalleryDeploymentChannel = 'stream' | 'landing_page' | 'email' | 'external';

export interface Photo {
  _id: string;
  spaceId: string;
  tenantId: string;
  url: string;          // S3 URL for photos; thumbnail/poster URL for videos
  blurhash?: string;    // result.blurhash_code from uploadImageByPath()
  mediaType?: PhotoMediaType; // defaults to 'photo' if absent
  videoLinkUrl?: string;      // YouTube or Google Drive share URL for linked videos
  caption?: string;
  description?: string; // longer text — awaiting backend updatePhoto mutation
  tags?: string[];      // label chips — awaiting backend updatePhoto mutation
  uploadedBy: string; // userId
  uploadedAt: string; // ISO
  status: PhotoStatus;
}

export interface GalleryDeployment {
  _id: string;
  channel: GalleryDeploymentChannel;
  channelId?: string;    // landingPageEventId, emailId, etc.
  channelLabel?: string; // "Family Reunion Landing Page"
  deployedAt: string;
  // Phase 2+:
  viewCount?: number;
}

export type GalleryMobileLayout = 'photo-wall' | 'carousel';

export interface GalleryLandingPageConfig {
  position: 'before' | 'after';
  relativeTo: string;    // section id the gallery is positioned relative to (e.g. 'schedule', 'tickets')
  displayTitle?: string; // overrides gallery.name as the public heading on the landing page
  subtitle?: string;     // optional tagline shown below the heading
  autoplay: boolean;
  transition: GalleryTransition;
  speed: number;         // ms between slides (carousel) or between batch rotations (grid/masonry)
  batchSize: number;     // photos shown per batch in grid/masonry autoplay
  layout: GalleryLayout;
  mobileLayout: GalleryMobileLayout; // mobile-specific display: 2×2 photo wall or swipe carousel
}

export interface Gallery {
  _id: string;
  spaceId: string;
  tenantId: string;
  name: string;
  description?: string;
  coverPhotoId?: string;            // used as thumbnail in rich links and stream pin
  photos: Photo[];                  // gallery-owned photos — independent from the space album
  photoCount: number;               // always populated; derived from photos.length on backend
  stripPhotoUrls?: string[];        // first 5 photo URLs for card preview — awaiting backend (priority 22)
  viewCount?: number;               // total views from GalleryView collection — awaiting backend (priority 23)
  videoAutoplay?: boolean;           // true = videos auto-play when navigated to in viewer
  videoLoop?: boolean;               // true = videos loop after finishing (default true)
  isPublished: boolean;             // true = shareable as rich link, pinnable to stream
  deployments?: GalleryDeployment[];
  landingPageConfig?: GalleryLandingPageConfig; // set when deployed to event landing page
  createdBy: string;                // userId
  createdAt: string;
  updatedAt: string;
}

// SpaceAlbum — one per space, implicit (no explicit create needed)
// First addPhotosToAlbum call creates the album record if it does not exist.
export interface SpaceAlbum {
  spaceId: string;
  tenantId: string;
  photoCount: number;
  photos: Photo[];
}

// AlbumParticipantAccess — extends Space.hubSettingInfo.settings.participantAccess
// Stored on the existing participantAccess object, not a separate collection.
export interface AlbumParticipantAccess {
  addingToAlbum: string;   // RoleType minimum — e.g. 'Member'
  creatingGallery: string; // RoleType minimum — e.g. 'Organizer'
}

// GalleryEventConfig — gallery deployed to an event landing page.
// Extends GalleryLandingPageConfig with the gallery ID reference.
export interface GalleryEventConfig extends GalleryLandingPageConfig {
  galleryId: string; // Gallery._id to display
}
