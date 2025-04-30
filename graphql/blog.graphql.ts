import { gql } from "@type";

export const SPACE_BLOG = gql(`
  fragment Blog on SpaceBlog {
    _id
    title
    body
    draftBody
    description
    createdAt
    updatedAt
    coverImage
    customThumbnail
    averageRatings
    ratingsCount
    totalRatings
    myRating
    type
    commentCounts
		viewCounts
    isPublished
    publishDate
    commentCounts
		viewCounts
    publishDate
    author {
      _id
      firstName
      lastName
      displayName
    }
    spaceId {
      name
      name
      slug
      spaceType
    }
  }
`);

export const CREATE_SPACE_BLOG = gql(`
  mutation CreateBlog($input: CreateNewSpaceBlog!) {
    createNewSpaceBlog(input: $input) {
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

export const GET_POPULAR_BLOGS = gql(`
  query GetAllPopularBlogs($input: GetSpaceInput!) {
    getAllPopularBlogs(input: $input) {
      blogs {
        ...Blog
        approveStatus {
          publishedAt
        }
      }
    }
  }
`);

export const GET_FEATURED_BLOG = gql(`
  query GetAllFeaturedBlogs($input: GetSpaceInput!) {
    getAllFeaturedBlogs(input: $input) {
      blogs {
        ...Blog
        approveStatus {
          publishedAt
        }
      }
    }
  }
`);

export const GET_LATEST_BLOG = gql(`
  query GetAllRecentBlogs($input: GetSpaceInput!) {
    getAllRecentBlogs(input: $input) {
      blogs {
        ...Blog
        approveStatus {
          publishedAt
        }
      }
    }
  }
`);

export const GET_SPACES_FOR_BLOG_HUB = gql(`
  query SpaceForBlogHub($input: SpacesWithPublishedBlogsInput!) {
    getSpacesWithPublishedBlogs(input: $input) {
      _id
      name
      slug
      blogsCount
    }
  }
`);

export const GET_ALL_BLOGS_FOR_APPROVAL = gql(`
  query BlogForApproval($input: GetAllSubmittedToHubBlogInput!) {
    getAllSubmittedBlogsToHub(input: $input) {
      blogs {
        ...Blog
        approveStatus {
          currentStatus
        }
        contextId
      }
      total
    }
  }
`);

export const GET_BLOG_FORM = gql(`
  query BlogForm($input: GetASpaceBlogById!) {
    getASpaceBlogById(input: $input) {
      _id
      title
      draftBody
      description
      blogAccess
      accessStatus
      keywords
      customThumbnail
      coverImage
      publishDate
      approveStatus {
        submittedAt
        publishedAt
        currentStatus
        approvedAt
      }
      author {
        _id
        firstName
        lastName
        displayName
      }
    }
  }
`);

export const APPROVE_BLOG = gql(`
  mutation ApproveBlogForHub($input: ApproveBlogForHub!) {
    approveBlogForHub(input: $input)
  }
`);

export const PUBLISH_BLOG = gql(`
  mutation PublishBlogForHub($input: ApproveBlogForHub!) {
    publishBlogForHub(input: $input)
  }
`);

export const BLOG_STATUS = gql(`
  query BlogStatus($input: GetAllSpaceBlogInput!) {
    getBlogStatusInfo(input: $input) {
      draftCount
      publishedCount
      scheduleCount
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
