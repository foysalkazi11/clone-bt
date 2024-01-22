import { gql } from "@type";

export const SPACE_BLOG = gql(`
  fragment Blog on SpaceBlog {
    _id
    slug
    title
    body
    description
    author {
      displayName
      image{
        hash
        url
      }
    }
  }
`);

export const CREATE_SPACE_BLOG = gql(`
  mutation CreateBlog(
    $space: String!
    $archive: ID!
    $title: String!
    $body: String
    $description: String
  ) {
    createNewSpaceBlog(
      input: {
        spaceSlug: $space
        title: $title
        body: $body
        description: $description
        archiveId: $archive
      }
    ) {
      ...Blog
    }
  }
`);

export const EDIT_SPACE_BLOG = gql(`
  mutation EditBlog($blog: String!, $archive: String, $data: CreateEditSpaceBlog!) {
    editASpaceBlog(input: { editId: $blog, archiveId: $archive, editableObject: $data }) {
      ...Blog
    }
  }
`);

export const DELETE_SPACE_BLOG = gql(`
  mutation DeleteSpaceBlog($id: ID!) {
    deleteSpaceBlog(spaceBlogId: $id)
  }
`);

export const GET_SPACE_BLOGS = gql(`
   query SpaceBlogs($spaceId: String) {
    getAllSpaceBlogs(spaceId: $spaceId) {
      ...Blog
    }
  }
`);

export const GET_BLOG = gql(`
  query GetASpaceBlogById($spaceBlogId: String!) {
    getASpaceBlogById(spaceBlogId: $spaceBlogId) {
      ...Blog
    }
  }
`);
