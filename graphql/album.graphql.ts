import { gql } from "@type";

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
        caption
        uploadedBy
        uploadedAt
        status
      }
    }
  }
`);

// ─── Gallery Queries ──────────────────────────────────────────────────────────

export const GET_SPACE_GALLERIES = gql(`
  query GetSpaceGalleries($spaceId: ID!, $publishedOnly: Boolean) {
    getSpaceGalleries(spaceId: $spaceId, publishedOnly: $publishedOnly) {
      _id
      spaceId
      tenantId
      name
      description
      coverPhotoId
      photoIds
      isPublished
      createdBy
      createdAt
      updatedAt
    }
  }
`);

export const GET_GALLERY = gql(`
  query GetGallery($galleryId: ID!) {
    getGallery(galleryId: $galleryId) {
      _id
      spaceId
      tenantId
      name
      description
      coverPhotoId
      photoIds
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

// Soft delete — status set to "deleted", not hard-deleted (photos may be referenced in galleries).
export const DELETE_PHOTO = gql(`
  mutation DeletePhoto($photoId: ID!) {
    deletePhoto(photoId: $photoId)
  }
`);

// ─── Gallery Mutations ────────────────────────────────────────────────────────

export const CREATE_GALLERY = gql(`
  mutation CreateGallery(
    $spaceId: ID!
    $tenantId: ID!
    $name: String!
    $description: String
    $photoIds: [ID!]!
    $coverPhotoId: ID
  ) {
    createGallery(
      spaceId: $spaceId
      tenantId: $tenantId
      name: $name
      description: $description
      photoIds: $photoIds
      coverPhotoId: $coverPhotoId
    ) {
      _id
      spaceId
      tenantId
      name
      description
      coverPhotoId
      photoIds
      isPublished
      createdBy
      createdAt
      updatedAt
    }
  }
`);

// Partial update — only overwrites provided fields, updatedAt: now.
// TODO: add landingPageConfig to selection set when landing page integration is complete.
export const UPDATE_GALLERY = gql(`
  mutation UpdateGallery($galleryId: ID!, $input: UpdateGalleryInput!) {
    updateGallery(galleryId: $galleryId, input: $input) {
      _id
      spaceId
      tenantId
      name
      description
      coverPhotoId
      photoIds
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

// isPublished: true IS the stream pin flag — no separate pin mutation.
// When true, gallery is queryable by getSpaceGalleries(publishedOnly: true).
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
