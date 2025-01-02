import { gql } from "@type";

export const SPACE_BLOG = gql(`
  fragment Blog on SpaceBlog {
    _id
    slug
    title
    body
    description
    createdAt
    updatedAt
    coverImage
    images
    averageRatings
    ratingsCount
    totalRatings
    myRating
    type
    author {
      _id
      firstName
      lastName
      displayName
    }
    spaceId {
      slug
      spaceType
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
  mutation EditBlog($input: EditSpaceBlog!) {
    editASpaceBlog(input: $input) {
      ...Blog
    }
  }
`);

export const DELETE_SPACE_BLOG = gql(`
  mutation DeleteBlog($input: GetASpaceBlogById!) {
    deleteSpaceBlog(input: $input)
  }
`);

export const GET_SPACE_BLOGS = gql(`
  query Blogs($input: GetAllSpaceBlogInput!) {
    getAllSpaceBlogs(input: $input) {
      blogs {
        ...Blog
      }
      total
    }
  }
`);

export const GET_BLOG = gql(`
  query GetASpaceBlogById($input: GetASpaceBlogById!) {
    getASpaceBlogById(input: $input) {
      ...Blog
    }
  }
`);

export const GET_BLOG_META = gql(`
  query BlogMeta($input: GetASpaceBlogById!) {
    getASpaceBlogById(input: $input) {
      title
    }
  }
`);

// export const GET_BLOG_MUTE_STATUS = gql(`
//  query GetBlogMuteStatus($blogId: String!){
//   getBlogMuteStatus(blogId: $blogId)
// }
// `);
// export const TOGGLE_MUTE_STATUS_FOR_BLOG = gql(`
//  mutation ToggleMuteStatusForABlog($toggleMuteStatusForABlogBlogId2: String!) {
//   toggleMuteStatusForABlog(blogId: $toggleMuteStatusForABlogBlogId2)
// }
// `);

// export const LEAVE_A_SPACE = gql(`
// mutation LeaveASpace($input: LeaveASpaceInput!) {
//   leaveASpace(input: $input)
// }
// `);
