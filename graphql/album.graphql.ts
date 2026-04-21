import gql from 'graphql-tag';
import { parse } from 'graphql';

// ─── Album Queries ────────────────────────────────────────────────────────────

// TODO: paginate — add limit/offset args when backend supports cursor-based pagination.
export const GET_SPACE_ALBUM = gql(`
  query GetSpaceAlbum($spaceId: ID!) {
    getSpaceAlbum(spaceId: $spaceId) {
      spaceId
      tenantId
      photoCount
      photos {
        _id
        spaceId
        tenantId
        url
        blurhash
        mediaType
        videoLinkUrl
        caption
        uploadedBy
        uploadedAt
        status
      }
    }
  }
`);

// ─── Gallery Queries ──────────────────────────────────────────────────────────

export const GET_SPACE_GALLERIES = parse(`
  query GetSpaceGalleries($spaceId: ID!, $publishedOnly: Boolean) {
    getSpaceGalleries(spaceId: $spaceId, publishedOnly: $publishedOnly) {
      _id
      spaceId
      tenantId
      name
      description
      coverPhotoId
      photoCount
      stripPhotoUrls
      viewCount
      videoAutoplay
      videoLoop
      photos {
        _id
        url
        mediaType
        videoLinkUrl
      }
      isPublished
      createdBy
      createdAt
      updatedAt
    }
  }
`);

export const GET_GALLERY = parse(`
  query GetGallery($galleryId: ID!) {
    getGallery(galleryId: $galleryId) {
      _id
      spaceId
      tenantId
      name
      description
      coverPhotoId
      photoCount
      videoAutoplay
      videoLoop
      photos {
        _id
        spaceId
        tenantId
        url
        blurhash
        mediaType
        videoLinkUrl
        caption
        uploadedBy
        uploadedAt
        status
      }
      isPublished
      deployments {
        _id
        channel
        channelId
        channelLabel
        deployedAt
      }
      createdBy
      createdAt
      updatedAt
    }
  }
`);

// ─── Album Mutations ──────────────────────────────────────────────────────────

// NOTE: S3 upload is handled client-side via uploadImageByPath() — backend receives
// url + blurhash only, it does NOT handle S3.
export const ADD_PHOTOS_TO_ALBUM = gql(`
  mutation AddPhotosToAlbum($spaceId: ID!, $tenantId: ID!, $photos: [PhotoInput!]!) {
    addPhotosToAlbum(spaceId: $spaceId, tenantId: $tenantId, photos: $photos) {
      _id
      spaceId
      tenantId
      url
      blurhash
      caption
      uploadedBy
      uploadedAt
      status
    }
  }
`);

// Soft delete — status set to "deleted", not hard-deleted.
// Works for both album photos and gallery photos (same space_photos collection).
export const DELETE_PHOTO = gql(`
  mutation DeletePhoto($photoId: ID!) {
    deletePhoto(photoId: $photoId)
  }
`);

// ─── Gallery Photo Mutations ──────────────────────────────────────────────────

// Upload photos directly to a gallery — creates Photo records owned by the gallery.
// These photos do NOT appear in the main space album.
export const ADD_PHOTOS_TO_GALLERY = gql(`
  mutation AddPhotosToGallery($galleryId: ID!, $spaceId: ID!, $tenantId: ID!, $photos: [PhotoInput!]!) {
    addPhotosToGallery(galleryId: $galleryId, spaceId: $spaceId, tenantId: $tenantId, photos: $photos) {
      _id
      spaceId
      tenantId
      url
      blurhash
      caption
      uploadedBy
      uploadedAt
      status
    }
  }
`);

// Promote a gallery photo to the main album (3-dot "Add to Album").
// Creates a NEW Photo record in the album with the same URL — original gallery photo unchanged.
export const ADD_GALLERY_PHOTO_TO_ALBUM = gql(`
  mutation AddGalleryPhotoToAlbum($photoId: ID!, $spaceId: ID!, $tenantId: ID!) {
    addGalleryPhotoToAlbum(photoId: $photoId, spaceId: $spaceId, tenantId: $tenantId) {
      _id
      spaceId
      tenantId
      url
      blurhash
      caption
      uploadedBy
      uploadedAt
      status
    }
  }
`);

// Copy a main album photo into a gallery (3-dot "Add to Gallery").
// Creates a NEW Photo record in the gallery with the same URL — original album photo unchanged.
export const ADD_ALBUM_PHOTO_TO_GALLERY = gql(`
  mutation AddAlbumPhotoToGallery($photoId: ID!, $galleryId: ID!) {
    addAlbumPhotoToGallery(photoId: $photoId, galleryId: $galleryId) {
      _id
      spaceId
      tenantId
      url
      blurhash
      caption
      uploadedBy
      uploadedAt
      status
    }
  }
`);

// ─── Gallery CRUD Mutations ───────────────────────────────────────────────────

// Gallery starts empty — photos added separately via addPhotosToGallery.
export const CREATE_GALLERY = gql(`
  mutation CreateGallery(
    $spaceId: ID!
    $tenantId: ID!
    $name: String!
    $description: String
    $coverPhotoId: ID
  ) {
    createGallery(
      spaceId: $spaceId
      tenantId: $tenantId
      name: $name
      description: $description
      coverPhotoId: $coverPhotoId
    ) {
      _id
      spaceId
      tenantId
      name
      description
      coverPhotoId
      photoCount
      photos {
        _id
        spaceId
        tenantId
        url
        blurhash
        mediaType
        videoLinkUrl
        caption
        uploadedBy
        uploadedAt
        status
      }
      isPublished
      createdBy
      createdAt
      updatedAt
    }
  }
`);

// Partial update — name, description, coverPhotoId only.
// Photos are managed via addPhotosToGallery / deletePhoto — NOT via updateGallery.
export const UPDATE_GALLERY = parse(`
  mutation UpdateGallery($galleryId: ID!, $input: UpdateGalleryInput!) {
    updateGallery(galleryId: $galleryId, input: $input) {
      _id
      spaceId
      tenantId
      name
      description
      coverPhotoId
      photoCount
      videoAutoplay
      videoLoop
      photos {
        _id
        spaceId
        tenantId
        url
        blurhash
        mediaType
        videoLinkUrl
        caption
        uploadedBy
        uploadedAt
        status
      }
      isPublished
      createdBy
      createdAt
      updatedAt
    }
  }
`);

export const DELETE_GALLERY = gql(`
  mutation DeleteGallery($galleryId: ID!) {
    deleteGallery(galleryId: $galleryId)
  }
`);

// ─── Photo Metadata Mutations ─────────────────────────────────────────────────

// Partial update — caption, description, tags only. Photos + url managed separately.
export const UPDATE_PHOTO = gql(`
  mutation UpdatePhoto($photoId: ID!, $input: UpdatePhotoInput!) {
    updatePhoto(photoId: $photoId, input: $input) {
      _id
      url
      caption
      description
      tags
      status
    }
  }
`);

// ─── Gallery View Attribution ─────────────────────────────────────────────────

// Public — @aws_api_key (GlobalBigtopaAPIsLambda). sourceType: email | social | external | qr
export const RECORD_GALLERY_VIEW = gql(`
  mutation RecordGalleryView($input: RecordGalleryViewInput!) {
    recordGalleryView(input: $input) {
      galleryId
      sourceType
      viewedAt
    }
  }
`);

export const GET_GALLERY_VIEWS = gql(`
  query GetGalleryViews($galleryId: ID!) {
    getGalleryViews(galleryId: $galleryId) {
      galleryId
      userId
      sourceType
      ref
      viewedAt
    }
  }
`);

// isPublished: true IS the stream pin flag — no separate pin mutation.
export const PUBLISH_GALLERY = gql(`
  mutation PublishGallery($galleryId: ID!, $isPublished: Boolean!) {
    publishGallery(galleryId: $galleryId, isPublished: $isPublished) {
      _id
      name
      isPublished
      updatedAt
    }
  }
`);
