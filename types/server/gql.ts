/* eslint-disable */
import * as types from "./graphql";
import { TypedDocumentNode as DocumentNode } from "@graphql-typed-document-node/core";

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
  "\n  query GetSpaceAlbum($spaceId: ID!) {\n    getSpaceAlbum(spaceId: $spaceId) {\n      spaceId\n      tenantId\n      photoCount\n      photos {\n        _id\n        spaceId\n        tenantId\n        url\n        blurhash\n        mediaType\n        videoLinkUrl\n        caption\n        uploadedBy\n        uploadedAt\n        status\n      }\n    }\n  }\n": typeof types.GetSpaceAlbumDocument;
  "\n  mutation AddPhotosToAlbum($spaceId: ID!, $tenantId: ID!, $photos: [PhotoInput!]!) {\n    addPhotosToAlbum(spaceId: $spaceId, tenantId: $tenantId, photos: $photos) {\n      _id\n      spaceId\n      tenantId\n      url\n      blurhash\n      caption\n      uploadedBy\n      uploadedAt\n      status\n    }\n  }\n": typeof types.AddPhotosToAlbumDocument;
  "\n  mutation DeletePhoto($photoId: ID!) {\n    deletePhoto(photoId: $photoId)\n  }\n": typeof types.DeletePhotoDocument;
  "\n  mutation AddPhotosToGallery($galleryId: ID!, $spaceId: ID!, $tenantId: ID!, $photos: [PhotoInput!]!) {\n    addPhotosToGallery(galleryId: $galleryId, spaceId: $spaceId, tenantId: $tenantId, photos: $photos) {\n      _id\n      spaceId\n      tenantId\n      url\n      blurhash\n      caption\n      uploadedBy\n      uploadedAt\n      status\n    }\n  }\n": typeof types.AddPhotosToGalleryDocument;
  "\n  mutation AddGalleryPhotoToAlbum($photoId: ID!, $spaceId: ID!, $tenantId: ID!) {\n    addGalleryPhotoToAlbum(photoId: $photoId, spaceId: $spaceId, tenantId: $tenantId) {\n      _id\n      spaceId\n      tenantId\n      url\n      blurhash\n      caption\n      uploadedBy\n      uploadedAt\n      status\n    }\n  }\n": typeof types.AddGalleryPhotoToAlbumDocument;
  "\n  mutation AddAlbumPhotoToGallery($photoId: ID!, $galleryId: ID!) {\n    addAlbumPhotoToGallery(photoId: $photoId, galleryId: $galleryId) {\n      _id\n      spaceId\n      tenantId\n      url\n      blurhash\n      caption\n      uploadedBy\n      uploadedAt\n      status\n    }\n  }\n": typeof types.AddAlbumPhotoToGalleryDocument;
  "\n  mutation CreateGallery(\n    $spaceId: ID!\n    $tenantId: ID!\n    $name: String!\n    $description: String\n    $coverPhotoId: ID\n  ) {\n    createGallery(\n      spaceId: $spaceId\n      tenantId: $tenantId\n      name: $name\n      description: $description\n      coverPhotoId: $coverPhotoId\n    ) {\n      _id\n      spaceId\n      tenantId\n      name\n      description\n      coverPhotoId\n      photoCount\n      photos {\n        _id\n        spaceId\n        tenantId\n        url\n        blurhash\n        mediaType\n        videoLinkUrl\n        caption\n        uploadedBy\n        uploadedAt\n        status\n      }\n      isPublished\n      createdBy\n      createdAt\n      updatedAt\n    }\n  }\n": typeof types.CreateGalleryDocument;
  "\n  mutation DeleteGallery($galleryId: ID!) {\n    deleteGallery(galleryId: $galleryId)\n  }\n": typeof types.DeleteGalleryDocument;
  "\n  mutation UpdatePhoto($photoId: ID!, $input: UpdatePhotoInput!) {\n    updatePhoto(photoId: $photoId, input: $input) {\n      _id\n      url\n      caption\n      description\n      tags\n      status\n    }\n  }\n": typeof types.UpdatePhotoDocument;
  "\n  mutation RecordGalleryView($input: RecordGalleryViewInput!) {\n    recordGalleryView(input: $input) {\n      galleryId\n      sourceType\n      viewedAt\n    }\n  }\n": typeof types.RecordGalleryViewDocument;
  "\n  query GetGalleryViews($galleryId: ID!) {\n    getGalleryViews(galleryId: $galleryId) {\n      galleryId\n      userId\n      sourceType\n      ref\n      viewedAt\n    }\n  }\n": typeof types.GetGalleryViewsDocument;
  "\n  mutation PublishGallery($galleryId: ID!, $isPublished: Boolean!) {\n    publishGallery(galleryId: $galleryId, isPublished: $isPublished) {\n      _id\n      name\n      isPublished\n      updatedAt\n    }\n  }\n": typeof types.PublishGalleryDocument;
  "\n  query Breadcrumb($space: String!, $room: String, $meetup: ID, $bRoom: ID, $chatId: String) {\n    getBreadCrumb(\n      input: { space: $space, room: $room, meetUp: $meetup, bRoom: $bRoom, chatId: $chatId }\n    ) {\n      space {\n        name\n        slug\n        spaceType\n      }\n      room {\n        name\n        slug\n      }\n      meetup {\n        slug\n        name\n      }\n      bRoom {\n        slug\n        name\n      }\n      chatUserName\n    }\n  }\n": typeof types.BreadcrumbDocument;
  "\n  fragment Application on Application {\n    _id\n    slug\n    name\n    description\n    logo\n  }\n  fragment ApplicationSetting on ApplicationSetting {\n    _id\n    appId {\n      ...Application\n    }\n    isTurnedOn\n    installedAt\n  }\n": typeof types.ApplicationFragmentDoc;
  "\n  query InstalledApps($input: ApplicationSettingInput!) {\n    getAllInstalledApps(input: $input) {\n      ...ApplicationSetting\n    }\n  }\n": typeof types.InstalledAppsDocument;
  "\n  query RecommendedApps($input: ApplicationSettingInput!) {\n    getAllRecommendedApps(input: $input) {\n      ...ApplicationSetting\n    }\n  }\n": typeof types.RecommendedAppsDocument;
  "\n  query AppDetails($slug: String!) {\n    getApplicationBySlugForAdmin(slug: $slug) {\n      ...Application\n    }\n  }\n": typeof types.AppDetailsDocument;
  "\n  query AppSettingId($input: GetApplicationSettingIdInput!) {\n    getApplicationSettingId(input: $input)\n  }\n": typeof types.AppSettingIdDocument;
  "\n  mutation UpdateAnApplicationSettingForUser($input: EditApplicationSetting!) {\n    updateAnApplicationSettingForUser(input: $input) {\n      ...ApplicationSetting\n    }\n  }\n": typeof types.UpdateAnApplicationSettingForUserDocument;
  "\n  mutation DeleteAnApplicationForUser($appSettingId: String!) {\n    deleteAnApplicationForUser(appSettingId: $appSettingId)\n  }\n": typeof types.DeleteAnApplicationForUserDocument;
  "\n  fragment Blog on SpaceBlog {\n    _id\n    title\n    body\n    draftBody\n    description\n    createdAt\n    updatedAt\n    coverImage\n    customThumbnail\n    averageRatings\n    ratingsCount\n    totalRatings\n    myRating\n    type\n    commentCounts\n\t\tviewCounts\n    isPublished\n    publishDate\n    commentCounts\n\t\tviewCounts\n    publishDate\n    author {\n      _id\n      firstName\n      lastName\n      displayName\n    }\n    spaceId {\n      name\n      name\n      slug\n      spaceType\n    }\n  }\n": typeof types.BlogFragmentDoc;
  "\n  mutation CreateBlog($input: CreateNewSpaceBlog!) {\n    createNewSpaceBlog(input: $input) {\n      ...Blog\n    }\n  }\n": typeof types.CreateBlogDocument;
  "\n  mutation EditBlog($input: EditSpaceBlog!) {\n    editASpaceBlog(input: $input) {\n      ...Blog\n    }\n  }\n": typeof types.EditBlogDocument;
  "\n  mutation DeleteBlog($input: GetASpaceBlogById!) {\n    deleteSpaceBlog(input: $input)\n  }\n": typeof types.DeleteBlogDocument;
  "\n  query Blogs($input: GetAllSpaceBlogInput!) {\n    getAllSpaceBlogs(input: $input) {\n      blogs {\n        ...Blog\n      }\n      total\n    }\n  }\n": typeof types.BlogsDocument;
  "\n  query GetASpaceBlogById($input: GetASpaceBlogById!) {\n    getASpaceBlogById(input: $input) {\n      ...Blog\n    }\n  }\n": typeof types.GetASpaceBlogByIdDocument;
  "\n  query BlogMeta($input: GetASpaceBlogById!) {\n    getASpaceBlogById(input: $input) {\n      title\n    }\n  }\n": typeof types.BlogMetaDocument;
  "\n  query GetAllPopularBlogs($input: GetSpaceInput!) {\n    getAllPopularBlogs(input: $input) {\n      blogs {\n        ...Blog\n        approveStatus {\n          publishedAt\n        }\n      }\n    }\n  }\n": typeof types.GetAllPopularBlogsDocument;
  "\n  query GetAllFeaturedBlogs($input: GetSpaceInput!) {\n    getAllFeaturedBlogs(input: $input) {\n      blogs {\n        ...Blog\n        approveStatus {\n          publishedAt\n        }\n      }\n    }\n  }\n": typeof types.GetAllFeaturedBlogsDocument;
  "\n  query GetAllRecentBlogs($input: GetSpaceInput!) {\n    getAllRecentBlogs(input: $input) {\n      blogs {\n        ...Blog\n        approveStatus {\n          publishedAt\n        }\n      }\n    }\n  }\n": typeof types.GetAllRecentBlogsDocument;
  "\n  query SpaceForBlogHub($input: SpacesWithPublishedBlogsInput!) {\n    getSpacesWithPublishedBlogs(input: $input) {\n      _id\n      name\n      slug\n      blogsCount\n    }\n  }\n": typeof types.SpaceForBlogHubDocument;
  "\n  query BlogForApproval($input: GetAllSubmittedToHubBlogInput!) {\n    getAllSubmittedBlogsToHub(input: $input) {\n      blogs {\n        ...Blog\n        approveStatus {\n          currentStatus\n        }\n        contextId\n      }\n      total\n    }\n  }\n": typeof types.BlogForApprovalDocument;
  "\n  query BlogForm($input: GetASpaceBlogById!) {\n    getASpaceBlogById(input: $input) {\n      _id\n      title\n      draftBody\n      description\n      blogAccess\n      accessStatus\n      keywords\n      customThumbnail\n      coverImage\n      publishDate\n      approveStatus {\n        submittedAt\n        publishedAt\n        currentStatus\n        approvedAt\n      }\n      author {\n        _id\n        firstName\n        lastName\n        displayName\n      }\n    }\n  }\n": typeof types.BlogFormDocument;
  "\n  mutation ApproveBlogForHub($input: ApproveBlogForHub!) {\n    approveBlogForHub(input: $input)\n  }\n": typeof types.ApproveBlogForHubDocument;
  "\n  mutation PublishBlogForHub($input: ApproveBlogForHub!) {\n    publishBlogForHub(input: $input)\n  }\n": typeof types.PublishBlogForHubDocument;
  "\n  query BlogStatus($input: GetAllSpaceBlogInput!) {\n    getBlogStatusInfo(input: $input) {\n      draftCount\n      publishedCount\n      scheduleCount\n    }\n  }\n": typeof types.BlogStatusDocument;
  "\n  fragment DMEmojiUpdate on Message {\n    emojis {\n      name\n      emoji\n      emojiCode\n      emojiCount\n      image\n      skinTone\n      userList {\n        userId {\n          _id\n          displayName\n          firstName\n          lastName\n        }\n      }\n    }\n  }\n": typeof types.DmEmojiUpdateFragmentDoc;
  "\n  fragment EmojiUpdate on Message {\n    emojis {\n      name\n      emoji\n      emojiCode\n      emojiCount\n      image\n      skinTone\n      userList {\n        userId {\n          _id\n          displayName\n          firstName\n          lastName\n        }\n      }\n    }\n  }\n": typeof types.EmojiUpdateFragmentDoc;
  "\n  query GetSpaceChannels($spaceId: ID!, $tenantId: ID!) {\n    getSpaceChannels(spaceId: $spaceId, tenantId: $tenantId) {\n      _id\n      spaceId\n      tenantId\n      name\n      slug\n      description\n      createdBy\n      createdAt\n      updatedAt\n    }\n  }\n": typeof types.GetSpaceChannelsDocument;
  "\n  mutation CreateChannel($input: CreateChannelInput!) {\n    createChannel(input: $input) {\n      _id\n      spaceId\n      tenantId\n      name\n      slug\n      description\n      createdBy\n      createdAt\n      updatedAt\n    }\n  }\n": typeof types.CreateChannelDocument;
  "\n  mutation UpdateChannel($channelId: ID!, $input: UpdateChannelInput!) {\n    updateChannel(channelId: $channelId, input: $input) {\n      _id\n      name\n      slug\n      description\n      updatedAt\n    }\n  }\n": typeof types.UpdateChannelDocument;
  "\n  mutation DeleteChannel($channelId: ID!) {\n    deleteChannel(channelId: $channelId)\n  }\n": typeof types.DeleteChannelDocument;
  "\n  query GetAllGroupsForATenant {\n  getAllGroupsForATenant {\n    _id\n    description\n    groupName \n    itemCount\n    items\n    liveFilters\n    slug\n    dynamicFilter {\n      dynamicFilterClient\n      dynamicFilterServer\n    }\n  }\n}\n": typeof types.GetAllGroupsForATenantDocument;
  "\n  query GetAllGroupsForASpace($input: GetAllGroupsForASpaceInput!) {\n  getAllGroupsForASpace(input: $input) {\n    _id\n    description\n    groupName\n    items\n    itemCount\n    liveFilters\n    slug\n    dynamicFilter {\n      dynamicFilterClient\n      dynamicFilterServer\n    }\n  }\n}\n": typeof types.GetAllGroupsForASpaceDocument;
  "\n  mutation CreateNewGroup($input: GroupInput!) {\n  createNewGroup(input: $input) {\n    _id\n    description\n    groupName\n    itemCount\n    items\n    liveFilters\n    slug\n    dynamicFilter {\n      dynamicFilterClient\n      dynamicFilterServer\n    }\n  }\n}\n": typeof types.CreateNewGroupDocument;
  "\n  mutation AddOrRemoveItemsOnGroups($input: AddOrRemoveItemsOnAGroupInput!) {\n  addOrRemoveItemsOnGroups(input: $input) {\n    _id\n    groupName\n    itemCount\n    items\n    slug\n  }\n}\n": typeof types.AddOrRemoveItemsOnGroupsDocument;
  "\n mutation UpdateAGroup($input: EditGroup!) {\n  updateAGroup(input: $input) {\n    _id\n    description\n    groupName\n    items\n    itemCount\n    liveFilters\n    slug\n    dynamicFilter {\n      dynamicFilterClient\n      dynamicFilterServer\n    }\n  }\n}\n": typeof types.UpdateAGroupDocument;
  "\n mutation DeleteAGroup($input: GroupItemsInput!) {\n  deleteAGroup(input: $input)\n}\n": typeof types.DeleteAGroupDocument;
  "\n query ViewItemsInAUserGroup($input: ViewGroupItemsInput!) {\n  viewItemsInAUserGroup(input: $input) {\n    users {\n      _id\n      createdAt\n      displayName\n      email\n      firstName\n      image\n      lastName\n      location\n      phoneNumber\n      role\n    }\n    total\n    dynamicFilterServer\n    dynamicFilterClient\n  }\n}\n": typeof types.ViewItemsInAUserGroupDocument;
  "\n  query GroupMembers($input: ViewGroupItemsInput!) {\n    viewItemsInAUserGroup(input: $input) {\n      users {\n        _id\n        createdAt\n        displayName\n        email\n        firstName\n        image\n        lastName\n        location\n        phoneNumber\n        role\n      }\n      total\n    }\n  }\n": typeof types.GroupMembersDocument;
  "\n  query GetAdminId($input: AdminChatReferenceContext!) {\n    getAdminChatReference(input: $input)\n  }\n": typeof types.GetAdminIdDocument;
  "\n  mutation JoinSpaceRequest($input: RequestAccessInput!) {\n    requestSpaceAccess(input: $input)\n  }\n": typeof types.JoinSpaceRequestDocument;
  "\n  mutation AcceptRequestAccess($inviteId: String!) {\n    acceptRequestAccess(inviteId: $inviteId)\n  }\n": typeof types.AcceptRequestAccessDocument;
  "\n  mutation CancelRequestSpaceAccess($inviteId: String!) {\n    cancelRequestSpaceAccess(inviteId: $inviteId)\n  }\n": typeof types.CancelRequestSpaceAccessDocument;
  "\n  query GetAllFavoriteEntities($input: GetSpaceInput!) {\n    getAllFavoriteEntities(input: $input) {\n      entities {\n        _id\n        name\n        slug\n        entityType\n        spaceType\n        image {\n          hash\n          url\n        }\n        memberCount\n        room {\n          slug\n          name\n          _id\n        }\n        space {\n          _id\n          slug\n          name\n          description\n        }\n      }\n      total\n    }\n  }\n": typeof types.GetAllFavoriteEntitiesDocument;
  "\n  mutation ToggleFavourite($input: AddToFavoriteListInput!) {\n    addOrRemoveAnEntityToFavoriteList(input: $input) {\n      entities {\n        _id\n      }\n    }\n  }\n": typeof types.ToggleFavouriteDocument;
  "\n  query GetFavouriteStatus($input: SpaceHubSettingInput!) {\n    checkIfItemAddedToFavoriteList(input: $input)\n  }\n": typeof types.GetFavouriteStatusDocument;
  "\n  fragment UserBasic on UserProfile {\n    _id\n    displayName\n    firstName\n    email\n    lastName\n    role\n  }\n": typeof types.UserBasicFragmentDoc;
  "\n  query GetUserAndGroupData($input: MentionListFilter!) {\n    getUserAndGroupData(input: $input) {\n      _id\n      isGroup\n      name\n      firstName\n      lastName\n    }\n  }\n": typeof types.GetUserAndGroupDataDocument;
  "\n  fragment Content on MediaDataType {\n    _id\n    name\n    url\n    image\n    downloadUrl\n    loading\n    type\n    mediaType\n    previewUrl\n    size\n    thumbnail\n    linkMetaData {\n      canEmbed\n      platform {\n        name\n        favicon\n      }\n    }\n  }\n": typeof types.ContentFragmentDoc;
  "\n  query Contents(\n    $limit: Int!\n    $space: String!\n    $room: String\n    $nextToken: String\n    $sortBy: FileBundleSortEnum\n    $mediaType: MediaTypeEnum\n    $searchTerm: String\n    $fileType: String\n    $userId: String\n    $chatId: String\n    $meetId: String\n  ) {\n    listUserFileBundle(\n      input: {\n        limit: $limit\n        space: $space\n        room: $room\n        chatId: $chatId\n        meetId: $meetId\n        filter: {\n          mediaType: $mediaType\n          searchTerm: $searchTerm\n          fileType: $fileType\n          userId: $userId\n        }\n        sortBy: $sortBy\n        nextToken: $nextToken\n      }\n    ) {\n      mediaData {\n        ...Content\n        type\n        location\n        size\n        customThumbnail\n        linkType\n          blogId\n        spaceInfo {\n          name\n          slug\n          spaceType\n          _id\n        }\n        roomInfo {\n          name\n          slug\n          _id\n        }\n        senderInfo {\n          image\n          displayName\n          firstName\n          lastName\n          _id\n        }\n        previewUrl\n        createdAt\n        modifiedAt\n      }\n      nextToken\n    }\n  }\n": typeof types.ContentsDocument;
  "\n  subscription OnThumbnailUploadConfirmed($id: ID!) {\n    onThumbnailUploadConfirmed(_id: $id) {\n      _id\n      name\n      url\n      image\n      thumbnail\n      downloadUrl\n      loading\n      type\n      mediaType\n    }\n  }\n": typeof types.OnThumbnailUploadConfirmedDocument;
  "\n  query GetContent($mediaId: String!) {\n    getAMediaData(mediaId: $mediaId) {\n      ...Content\n    }\n  }\n": typeof types.GetContentDocument;
  "\n  fragment Chat on ChatInfo {\n    chatUserName\n    chatLogo\n    userList {\n      _id\n      displayName\n      email\n    }\n  }\n  fragment Conversation on ChatData {\n    _id\n    chatId\n    senderId\n    chatInfo {\n      ...Chat\n    }\n    plainContent\n    createdAt\n  }\n": typeof types.ChatFragmentDoc;
  "\n  fragment SubscriptionDirectMessage on Message {\n    _id\n    content\n    createdAt\n    plainContent\n    files {\n      ...Content\n    }\n    links {\n      ...Content\n    }\n    emojis {\n      ...EmojiFragment\n    }\n    senderId\n    senderInfo {\n      _id\n      displayName\n      lastName\n      firstName\n      image\n    }\n    inviteInfo {\n      status\n      inviteType\n    }\n    tenantId\n    parentId\n    totalReplies\n    chatId\n    adminSenderInfo {\n      _id\n      displayName\n      lastName\n      firstName\n      image\n    }\n    meetInfo {\n      ...MeetupFragment\n    }\n    inheritance @client {\n      source\n      link\n      breadcrumb\n    }\n  }\n  fragment DirectMessageFragment on Message {\n    _id\n    content\n    createdAt\n    plainContent\n    files {\n      ...Content\n    }\n    links {\n      ...Content\n    }\n    meetInfo {\n      ...MeetupFragment\n    }\n    replySiblingParentId {\n      senderInfo {\n        displayName\n        lastName\n        firstName\n      }\n    }\n    emojis {\n      ...EmojiFragment\n    }\n    senderId\n    senderInfo {\n      _id\n      displayName\n      lastName\n      firstName\n      image\n    }\n    inviteInfo {\n      status\n      inviteType\n    }\n    tenantId\n    parentId\n    totalReplies\n    chatId\n    chatInfo {\n      ...Chat\n    }\n    adminSenderInfo {\n      _id\n      displayName\n      lastName\n      firstName\n      image\n    }\n    inheritance @client {\n      source\n      link\n      breadcrumb\n    }\n  }\n  fragment DirectMessage on Message {\n    ...DirectMessageFragment\n    replies {\n      ...DirectMessageFragment\n    }\n  }\n": typeof types.SubscriptionDirectMessageFragmentDoc;
  "\n  query DirectConversations($input: ChatUsersQueryInput!) {\n    listChatData(input: $input) {\n      nextToken\n      participants {\n        ...Conversation\n      }\n    }\n  }\n": typeof types.DirectConversationsDocument;
  "\n  subscription OnCreateDirectMessages(\n    $tenantId: String!\n    $receiverId: String!\n  ) {\n    onCreateDirectMessages(tenantId: $tenantId, receiverId: $receiverId) {\n      ...Conversation\n    }\n  }\n": typeof types.OnCreateDirectMessagesDocument;
  "\n  query AdminMessage(\n    $nextToken: String\n    $prevToken: String\n    $order: MessageOrderType\n    $space: String!\n    $room: String\n    $chatId: String\n    $parentId: String\n    $filter: AdminMessageFilter\n  ) {\n    listAdminMessages(\n      input: {\n        adminMessageFilter: $filter\n        spaceMessageInput: {\n          limit: 20\n          order: $order\n          space: $space\n          room: $room\n          nextToken: $nextToken\n          prevToken: $prevToken\n          chatId: $chatId\n          parentId: $parentId\n        }\n      }\n    ) {\n      isFirstPage\n      chatId\n      nextToken\n      prevToken\n      items {\n        ...DirectMessage\n      }\n    }\n  }\n": typeof types.AdminMessageDocument;
  "\n  query DirectMessage(\n    $nextToken: String\n    $prevToken: String\n    $order: MessageOrderType\n    $space: String!\n    $room: String\n    $chatId: String\n    $messageId: String\n    $mediaId: String\n    $parentId: String\n    $blogId: String\n    $isAdminList: Boolean\n  ) {\n    listDirectMessagesForAUser(\n      input: {\n        limit: 20\n        order: $order\n        space: $space\n        nextToken: $nextToken\n        prevToken: $prevToken\n        messageId: $messageId\n        room: $room\n        chatId: $chatId\n        mediaId: $mediaId\n        parentId: $parentId\n        blogId: $blogId\n        isAdminList: $isAdminList\n      }\n    ) {\n      isFirstPage\n      chatId\n      nextToken\n      prevToken\n      items {\n        ...DirectMessage\n      }\n    }\n  }\n": typeof types.DirectMessageDocument;
  "\n  mutation PostDirectMessage($input: MessageInput) {\n    createDirectMessage(input: $input) {\n      ...DirectMessage\n    }\n  }\n": typeof types.PostDirectMessageDocument;
  "\n  subscription OnDirectMessage($tenantId: String!, $chatId: String!) {\n    onUserMessageCreatedByParticipant(tenantId: $tenantId, chatId: $chatId) {\n      ...SubscriptionDirectMessage\n    }\n  }\n": typeof types.OnDirectMessageDocument;
  "\n  query ChatDetails($chatId: String!) {\n    getAChatInfo(chatId: $chatId) {\n      ...Chat\n    }\n  }\n": typeof types.ChatDetailsDocument;
  "\n  query ChatUsers($chatId: String!) {\n    getAChatInfo(chatId: $chatId) {\n      userList {\n        _id\n        firstName\n        lastName\n        email\n        displayName\n      }\n    }\n  }\n": typeof types.ChatUsersDocument;
  "\n  mutation StartChat($input: CreateNewChatInput!) {\n    createNewChat(input: $input)\n  }\n": typeof types.StartChatDocument;
  "\n  query CheckConversationStatus($userIds: [String!]!) {\n    checkExistenceOfAChat(userIds: $userIds)\n  }\n": typeof types.CheckConversationStatusDocument;
  "\n  fragment SimpleEvent on SimpleSpaceEvent {\n    _id\n    name\n    description\n    duration\n    createdBy\n    createdAtDateType\n    createdAtStringType\n    spaceId\n    configJson\n    tickets {\n      _id\n      name\n      price\n      quantity\n      meetups\n      rooms\n    }\n  }\n": typeof types.SimpleEventFragmentDoc;
  "\n  fragment SpaceEvent on SpaceEvent {\n    _id\n    name\n    description\n    duration\n    createdBy\n    createdAtDateType\n    createdAtStringType\n    spaceId\n    slug\n    configJson\n    shopCampaignIds\n    shopDataJson\n    attendeeCount\n    totalDonations\n    tickets {\n      _id\n      name\n      price\n      quantity\n      meetups\n      rooms {\n        _id\n        name\n      }\n    }\n  }\n": typeof types.SpaceEventFragmentDoc;
  "\n  query GetASpaceEvent($spaceEventId: ID!) {\n    getASpaceEvent(spaceEventId: $spaceEventId) {\n      ...SpaceEvent\n    }\n  }\n  \n": typeof types.GetASpaceEventDocument;
  "\n  query GetAllSpaceEventsForASpace($spaceId: ID!) {\n    getAllSpaceEventsForASpace(spaceId: $spaceId) {\n      ...SimpleEvent\n    }\n  }\n  \n": typeof types.GetAllSpaceEventsForASpaceDocument;
  "\n  query GetMySpaceEvents {\n    getMySpaceEvents {\n      ...SimpleEvent\n    }\n  }\n  \n": typeof types.GetMySpaceEventsDocument;
  "\n  query GetAllSpaceEventSuggestions {\n    getAllSpaceEventSuggestions {\n      ...SimpleEvent\n    }\n  }\n  \n": typeof types.GetAllSpaceEventSuggestionsDocument;
  "\n  query GetSpaceEventBySlug($spaceSlug: String!) {\n    getSpaceEventBySlug(spaceSlug: $spaceSlug) {\n      ...SpaceEvent\n    }\n  }\n  \n": typeof types.GetSpaceEventBySlugDocument;
  "\n  query GetASpaceEventGlobal($spaceEventId: ID!) {\n    getASpaceEventGlobal(spaceEventId: $spaceEventId) {\n      ...SpaceEvent\n    }\n  }\n  \n": typeof types.GetASpaceEventGlobalDocument;
  "\n  query GetSpaceEventBySlugGlobal($spaceSlug: String!) {\n    getSpaceEventBySlugGlobal(spaceSlug: $spaceSlug) {\n      ...SpaceEvent\n    }\n  }\n  \n": typeof types.GetSpaceEventBySlugGlobalDocument;
  "\n  fragment SpaceEventCompat on SpaceEvent {\n    _id\n    name\n    description\n    duration\n    createdBy\n    createdAtDateType\n    createdAtStringType\n    spaceId\n    slug\n    configJson\n    tickets {\n      _id\n      name\n      price\n      quantity\n      meetups\n      rooms {\n        _id\n        name\n      }\n    }\n  }\n": typeof types.SpaceEventCompatFragmentDoc;
  "\n  query GetASpaceEventGlobalCompat($spaceEventId: ID!) {\n    getASpaceEventGlobal(spaceEventId: $spaceEventId) {\n      ...SpaceEventCompat\n    }\n  }\n  \n": typeof types.GetASpaceEventGlobalCompatDocument;
  "\n  query GetSpaceEventBySlugGlobalCompat($spaceSlug: String!) {\n    getSpaceEventBySlugGlobal(spaceSlug: $spaceSlug) {\n      ...SpaceEventCompat\n    }\n  }\n  \n": typeof types.GetSpaceEventBySlugGlobalCompatDocument;
  "\n  query GetEventRegistrationsGlobal($eventId: ID!) {\n    getEventRegistrationsGlobal(eventId: $eventId) {\n      _id\n      eventId\n      name\n      email\n      ticketType\n      paymentIntentId\n      formData\n      status\n      registeredDate\n    }\n  }\n": typeof types.GetEventRegistrationsGlobalDocument;
  "\n  query GetEventDonationsGlobal($eventId: ID!) {\n    getEventDonationsGlobal(eventId: $eventId) {\n      _id\n      eventId\n      name\n      amount\n      message\n      paymentIntentId\n      date\n    }\n  }\n": typeof types.GetEventDonationsGlobalDocument;
  "\n  mutation RegisterForEventGlobal($input: EventRegistrationInput!) {\n    registerForEventGlobal(input: $input) {\n      _id\n      eventId\n      name\n      email\n      ticketType\n      paymentIntentId\n      formData\n      status\n      registeredDate\n    }\n  }\n": typeof types.RegisterForEventGlobalDocument;
  "\n  mutation DonateToEventGlobal($input: EventDonationInput!) {\n    donateToEventGlobal(input: $input) {\n      _id\n      eventId\n      name\n      amount\n      message\n      paymentIntentId\n      date\n    }\n  }\n": typeof types.DonateToEventGlobalDocument;
  "\n  mutation EditASpaceEvent($input: EditSpaceEvent!) {\n    editASpaceEvent(input: $input) {\n      ...SimpleEvent\n    }\n  }\n  \n": typeof types.EditASpaceEventDocument;
  "\n  mutation DeleteSpaceEvent($spaceEventId: ID!) {\n    deleteSpaceEvent(spaceEventId: $spaceEventId)\n  }\n": typeof types.DeleteSpaceEventDocument;
  "\n  mutation CreatePaymentIntent($input: CreatePaymentIntentInput!) {\n    createPaymentIntent(input: $input) {\n      clientSecret\n      paymentIntentId\n    }\n  }\n": typeof types.CreatePaymentIntentDocument;
  "\n  mutation ConfirmEventAccessGlobal($input: ConfirmEventAccessInput!) {\n    confirmEventAccessGlobal(input: $input) {\n      granted\n      ticketCode\n      eventId\n      type\n      status\n    }\n  }\n": typeof types.ConfirmEventAccessGlobalDocument;
  "\n  mutation RegisterForEvent($input: EventRegistrationInput!) {\n    registerForEvent(input: $input) {\n      _id\n      eventId\n      name\n      email\n      ticketType\n      paymentIntentId\n      formData\n      status\n      registeredDate\n    }\n  }\n": typeof types.RegisterForEventDocument;
  "\n  mutation DonateToEvent($input: EventDonationInput!) {\n    donateToEvent(input: $input) {\n      _id\n      eventId\n      name\n      amount\n      message\n      paymentIntentId\n      date\n    }\n  }\n": typeof types.DonateToEventDocument;
  "\n  query GetEventRegistrations($eventId: ID!) {\n    getEventRegistrations(eventId: $eventId) {\n      _id\n      eventId\n      name\n      email\n      ticketType\n      paymentIntentId\n      formData\n      status\n      registeredDate\n    }\n  }\n": typeof types.GetEventRegistrationsDocument;
  "\n  query GetEventDonations($eventId: ID!) {\n    getEventDonations(eventId: $eventId) {\n      _id\n      eventId\n      name\n      amount\n      message\n      paymentIntentId\n      date\n    }\n  }\n": typeof types.GetEventDonationsDocument;
  "\n  fragment RSVPFormFields on RSVPForm {\n    _id\n    spaceId\n    createdBy\n    title\n    description\n    targetType\n    targetId\n    targetLabel\n    targetDate\n    visibility\n    access\n    status\n    pinned\n    responseCount\n    createdAt\n    updatedAt\n  }\n": typeof types.RsvpFormFieldsFragmentDoc;
  "\n  fragment RSVPResponseFields on EventRSVP {\n    _id\n    formId\n    userId\n    name\n    status\n    updatedAt\n  }\n": typeof types.RsvpResponseFieldsFragmentDoc;
  "\n  query GetRSVPForms($spaceId: ID!, $status: RSVPFormStatus) {\n    getRSVPForms(spaceId: $spaceId, status: $status) {\n      ...RSVPFormFields\n    }\n  }\n  \n": typeof types.GetRsvpFormsDocument;
  "\n  query GetRSVPForm($formId: ID!) {\n    getRSVPForm(formId: $formId) {\n      ...RSVPFormFields\n    }\n  }\n  \n": typeof types.GetRsvpFormDocument;
  "\n  query GetEventRSVPs($formId: ID!) {\n    getEventRSVPs(formId: $formId) {\n      ...RSVPResponseFields\n    }\n  }\n  \n": typeof types.GetEventRsvPsDocument;
  "\n  mutation CreateRSVPForm($input: CreateRSVPFormInput!) {\n    createRSVPForm(input: $input) {\n      ...RSVPFormFields\n    }\n  }\n  \n": typeof types.CreateRsvpFormDocument;
  "\n  mutation UpdateRSVPForm($input: UpdateRSVPFormInput!) {\n    updateRSVPForm(input: $input) {\n      ...RSVPFormFields\n    }\n  }\n  \n": typeof types.UpdateRsvpFormDocument;
  "\n  mutation DeleteRSVPForm($formId: ID!) {\n    deleteRSVPForm(formId: $formId)\n  }\n": typeof types.DeleteRsvpFormDocument;
  "\n  mutation UpdateEventRSVP($input: EventRSVPInput!) {\n    updateEventRSVP(input: $input) {\n      ...RSVPResponseFields\n    }\n  }\n  \n": typeof types.UpdateEventRsvpDocument;
  "\n  query GetEventActivity($input: EventFeedInput!) {\n    getEventActivity(input: $input) {\n      items {\n        _id\n        type\n        actorName\n        actorId\n        message\n        metadata\n        createdAt\n      }\n      nextCursor\n    }\n  }\n": typeof types.GetEventActivityDocument;
  "\n  query GetHubFeaturedCards($spaceId: ID!, $tenantId: ID!, $userId: ID!) {\n    getHubFeaturedCards(spaceId: $spaceId, tenantId: $tenantId, userId: $userId) {\n      _id\n      spaceId\n      tenantId\n      cardType\n      title\n      subtitle\n      ctaLabel\n      targetId\n      targetUrl\n      isActive\n      displayOrder\n      dismissible\n      createdAt\n      updatedAt\n    }\n  }\n": typeof types.GetHubFeaturedCardsDocument;
  "\n  mutation CreateFeaturedCard($input: CreateFeaturedCardInput!) {\n    createFeaturedCard(input: $input) {\n      _id\n      spaceId\n      tenantId\n      cardType\n      title\n      subtitle\n      ctaLabel\n      targetId\n      targetUrl\n      isActive\n      displayOrder\n      dismissible\n      createdAt\n      updatedAt\n    }\n  }\n": typeof types.CreateFeaturedCardDocument;
  "\n  mutation UpdateFeaturedCard($cardId: ID!, $input: UpdateFeaturedCardInput!) {\n    updateFeaturedCard(cardId: $cardId, input: $input) {\n      _id\n      cardType\n      title\n      subtitle\n      ctaLabel\n      targetId\n      targetUrl\n      isActive\n      displayOrder\n      dismissible\n      updatedAt\n    }\n  }\n": typeof types.UpdateFeaturedCardDocument;
  "\n  mutation DeleteFeaturedCard($cardId: ID!) {\n    deleteFeaturedCard(cardId: $cardId)\n  }\n": typeof types.DeleteFeaturedCardDocument;
  "\n  mutation DismissFeaturedCard($cardId: ID!, $userId: ID!) {\n    dismissFeaturedCard(cardId: $cardId, userId: $userId)\n  }\n": typeof types.DismissFeaturedCardDocument;
  "\n  query GetSpaceHubSettings($spaceId: String!) {\n    getSpaceById(spaceId: $spaceId) {\n      _id\n      hubSettingInfo {\n        settings {\n          defaultCenterPanel\n          hubLayout {\n            rows {\n              id\n              blocks {\n                id\n                type\n                viewMode\n                style\n                span\n              }\n              ratio\n              height\n            }\n          }\n        }\n      }\n    }\n  }\n": typeof types.GetSpaceHubSettingsDocument;
  "\n  mutation SaveHubLayout($spaceId: ID!, $tenantId: ID!, $layout: HubLayoutInput!) {\n    saveHubLayout(spaceId: $spaceId, tenantId: $tenantId, layout: $layout) {\n      _id\n      hubSettingInfo {\n        settings {\n          defaultCenterPanel\n          hubLayout {\n            rows {\n              id\n              blocks {\n                id\n                type\n                viewMode\n                style\n                span\n              }\n              ratio\n              height\n            }\n          }\n        }\n      }\n    }\n  }\n": typeof types.SaveHubLayoutDocument;
  "\n  query GetTenantInviteInfo($input: GetTenantInviteInfoInput!) {\n  getTenantInviteInfo(input: $input) {\n    tenantInvites {\n\t\t\t_id\n\t\t\temail\n\t\t\tfirstName\n\t\t\tlastName\n\t\t\tstatus\n\t\t\tdisplayName\n\t\t\tmessage\n\t\t\trole\n\t\t\tcreatedBy {\n\t\t\t\t_id\n\t\t\t\temail\n\t\t\t\tfirstName\n\t\t\t\tlastName\n\t\t\t\tdisplayName\n\t\t\t\timage\n\t\t\t}\n\t\t\tcreatedAt\n\t\t}\n    total\n  }\n}\n": typeof types.GetTenantInviteInfoDocument;
  "\n  query GetSpaceInviteInfo($input: GetSpaceInviteInput!) {\n  getSpaceInviteInfo(input: $input) {\n    spaceInvites{\n\t\t\t\t_id\n\t\tuserId{\n\t\t\t_id\n\t\t\temail\n\t\t\tdisplayName\n            firstName\n            lastName\n            image\n\t\t}\n\t\ttenantId\n\t\trole\n\t\tstatus\n\t\tmessage\n\t\tjoinDate\n\t\tcreatedBy{\n\t\t\t_id\n\t\t\temail\n\t\t\tfirstName\n\t\t\timage\n\t\t\tdisplayName\n\t\t}\n\t\tcreatedAt\n\t}\n    total\n  }\n}\n": typeof types.GetSpaceInviteInfoDocument;
  "\n  mutation WithdrawInvite($input: WithdrawInviteInput!) {\n    withdrawInvite(input: $input)\n  }": typeof types.WithdrawInviteDocument;
  "\n  mutation AcceptRoomInvite($token: String!) {\n  acceptRoomInvite(token: $token)\n}": typeof types.AcceptRoomInviteDocument;
  "\n  fragment MessageFragmentMeetup on Message {\n      _id\n    space\n    content\n    createdAt\n    mediaId\n    blogId\n    senderId\n    chatId\n    senderInfo {\n      _id\n      displayName\n      firstName\n      lastName\n    }\n  \n    parentId\n    isPinned\n    totalReplies\n   \n    spaceInfo {\n      slug\n      name\n      spaceType\n    }\n    roomInfo {\n      name\n      slug\n    }\n     meetInfo {\n      meetId\n      participants {\n        _id\n        displayName\n        firstName\n        image\n        lastName\n      }\n      description\n      name\n      meetupType\n      meetStatus\n      meetNowEndTime\n      slug\n      createdAt\n      _id\n    }\n    replySiblingParentId {\n      senderInfo {\n        displayName\n        firstName\n      lastName\n      }\n    }\n   \n    mediaInfo {\n      _id\n      name\n    }\n    tenantId\n    receiverId\n  }\n  fragment MessageMeetup on Message {\n    ...MessageFragmentMeetup\n    replies {\n      ...MessageFragmentMeetup\n    }\n  }\n": typeof types.MessageFragmentMeetupFragmentDoc;
  "\n mutation CreateNewMeetForStream($input: MeetForStreamInput!) {\n  createNewMeetForStream(input: $input) {\n    ...MessageMeetup\n   \n  }\n}   \n": typeof types.CreateNewMeetForStreamDocument;
  "\n  subscription OnCreateNewMeetup($space: String, $room: String, $tenantId: String) {\n  onCreateNewMeetup(space: $space, room: $room, tenantId: $tenantId) {\n      ...MessageMeetup\n    }\n  }\n": typeof types.OnCreateNewMeetupDocument;
  "\n  mutation EditAMeetForStream($input: EditMeetStreamInput!) {\n  editAMeetForStream(input: $input){\n  ...MessageMeetup\n  }\n} \n": typeof types.EditAMeetForStreamDocument;
  "\n  mutation RemoveAMeetForStream($meetId: String!) {\n  removeAMeetForStream(meetId: $meetId)\n}\n": typeof types.RemoveAMeetForStreamDocument;
  "\n query GetAScheduleMeetupInviteList($meetId: String!) {\n  getAMeetInfo(meetId: $meetId) {\n    _id\n\t\tmeetId\n\t\tmeetupType\n\t\tscheduleMeetMembers{\n\t\t\tuserId{\n\t\t\t\t_id\n\t\t\t\temail\n\t\t\t\tdescription\n\t\t\t\tfirstName\n\t\t\t\tlastName\n\t\t\t\timage\n\t\t\t\tdisplayName\n\t\t\t\trole\n\t\t\t}\n\t\t\temail\n\t\t\tmeetingJoinStatus\n\t\t\tmessageSeen\n\t\t\tcreatedAt\n\t\t}\n    scheduleMemberAcceptanceChart {\n      MAYBE\n      NO\n      WAITING\n      YES\n      invited\n    }\n     shelfVersions {\n       _id\n      archiveInfo {\n        _id\n      archiveName\n      archiveType\n        defaultMediaAccess\n        description\n        viewOnly\n        source\n        sourceFrom\n      }\n      settings {\n        archiveAccess\n      }\n    }\n  }\n}\n": typeof types.GetAScheduleMeetupInviteListDocument;
  "\n query GetAScheduleMeetupDetailsView($meetId: String!) {\n  getAMeetInfo(meetId: $meetId) {\n    _id\n\t\tmeetId\n\t\tmeetupType\n    name\n    description\n     createdBy {\n      _id\n      displayName\n      image\n      firstName\n      lastName\n    }\n      scheduleMessageSetting {\n      date\n      time\n      duration\n      recurring\n      weekdays\n      durationUnit\n      endDate\n    }\n\t\tscheduleMeetMembers{\n\t\t\tuserId{\n\t\t\t\t_id\n\t\t\t\temail\n\t\t\t\tdescription\n\t\t\t\tfirstName\n\t\t\t\tlastName\n\t\t\t\timage\n\t\t\t\tdisplayName\n\t\t\t\trole\n\t\t\t}\n\t\t\temail\n\t\t\tmeetingJoinStatus\n\t\t\tmessageSeen\n\t\t\tcreatedAt\n\t\t}\n    scheduleMemberAcceptanceChart {\n      invited\n    }\n    meetStatus\n    isJoinable\n  }\n}\n": typeof types.GetAScheduleMeetupDetailsViewDocument;
  "\n mutation CreateMeetInvite($input: CreateMeetInviteInput!) {\n  createMeetInvite(input: $input) {\n\t\t_id\n\t\tslug\n\t\tmeetId\n\t\tscheduleMeetMembers {\n\t\t\tuserId{\n\t\t\t\t_id\n\t\t\t\temail\n\t\t\t\tdescription\n\t\t\t\tfirstName\n\t\t\t\tlastName\n\t\t\t\timage\n\t\t\t\tdisplayName\n\t\t\t\trole\n\t\t\t}\n\t\t\temail\n\t\t\tmeetingJoinStatus\n\t\t\tmessageSeen\n\t\t\tcreatedAt\n  }\n\t\tscheduleMemberAcceptanceChart {\n\t\t\tinvited\n\t\t\tYES\n\t\t\tNO\n\t\t\tMAYBE\n\t\t}\n\t}\n}\n": typeof types.CreateMeetInviteDocument;
  "\nquery GetAMeetInfoGlobal($input: MeetInfoGlobalInput!) {\n  getAMeetInfoGlobal(input: $input) {\n    description\n    name\n    scheduleMeetMembers {\n      meetingJoinStatus\n      userId {\n        _id\n        email\n      }\n    }\n     scheduleMessageSetting {\n      date\n      time\n      duration\n      durationUnit\n    }\n  }\n}\n": typeof types.GetAMeetInfoGlobalDocument;
  "\nmutation UpdateUserMeetingJoinStatus($input: MeetInfoGlobalInput!) {\n  updateUserMeetingJoinStatus(input: $input) {\n    scheduleMeetMembers {\n      meetingJoinStatus\n    }\n  }\n}\n": typeof types.UpdateUserMeetingJoinStatusDocument;
  "\nmutation UpdateFirstNameLastNameOfMeetGuest($input: UpdateFirstNameLastNameOfMeetGuest!) {\n  updateFirstNameLastNameOfMeetGuest(input: $input) {\n    _id\n  }\n}\n": typeof types.UpdateFirstNameLastNameOfMeetGuestDocument;
  "\nquery GetAMeetInfoByCode($code: String!) {\n  getAMeetInfoByCode(code: $code) {\n    url\n    meetId\n    description\n    _id\n    name\n  }\n}\n": typeof types.GetAMeetInfoByCodeDocument;
  "\nquery GetMeetUpList($input: GetMeetUpsInput!) {\n  getMeetUpList(input: $input) {\n    _id\n      meetId\n     startedTime\n      participants {\n        _id\n        displayName\n        firstName\n        image\n        lastName\n      }\n      description\n      name\n      meetupType\n      meetStatus\n      meetNowEndTime\n      slug\n      createdAt\n      messageId\n      isJoinable\n  }\n}\n": typeof types.GetMeetUpListDocument;
  "\nmutation SendMessagesToMeetParticipants($input: CreateMeetInviteInput!) {\n  sendMessagesToMeetParticipants(input: $input)\n}\n": typeof types.SendMessagesToMeetParticipantsDocument;
  "\n  query GetChatIdForAdminMessage($input: GetChatIdForAdminMessageInput!) {\n    getChatIdForAdminMessage(input: $input) {\n      chatId\n      inviteId\n    }\n  }\n  ": typeof types.GetChatIdForAdminMessageDocument;
  "\n  mutation AddNewParticipantsToDirectMeet($input: AddNewParticipantsToDirectMeet!) {\n  addNewParticipantsToDirectMeet(input: $input)\n}\n": typeof types.AddNewParticipantsToDirectMeetDocument;
  "\nmutation AddNewParticipantsToMeet($input: AddNewParticipantsToMeet!) {\n  addNewParticipantsToMeet(input: $input)\n}\n": typeof types.AddNewParticipantsToMeetDocument;
  "\nmutation SendMeetAdminMessage($input: SendAdminMessageInput!) {\n  sendMeetAdminMessage(input: $input)\n}\n": typeof types.SendMeetAdminMessageDocument;
  "\nmutation RemoveMembersFromScheduleMeetup($input: MeetRemoveScheduleMember!) {\n  removeMembersFromScheduleMeetup(input: $input) {\n    _id\n\t\tslug\n\t\tmeetId\n\t\tscheduleMeetMembers {\n\t\t\tuserId{\n\t\t\t\t_id\n\t\t\t\temail\n\t\t\t\tdescription\n\t\t\t\tfirstName\n\t\t\t\tlastName\n\t\t\t\timage\n\t\t\t\tdisplayName\n\t\t\t\trole\n\t\t\t}\n\t\t\temail\n\t\t\tmeetingJoinStatus\n\t\t\tmessageSeen\n\t\t\tcreatedAt\n  }\n\t\tscheduleMemberAcceptanceChart {\n\t\t\tinvited\n\t\t\tYES\n\t\t\tNO\n\t\t\tMAYBE\n\t\t}\n  }\n}\n": typeof types.RemoveMembersFromScheduleMeetupDocument;
  "\nquery GetMeetAccessStatus($meetId: String) {\n  getMeetAccessStatus(meetId: $meetId)\n}\n": typeof types.GetMeetAccessStatusDocument;
  "\nquery GetAMeetInfoByShortIdGlobal($shortId: String!) {\n  getAMeetInfoByShortIdGlobal(shortId: $shortId) {\n    meetId\n    roomId\n    spaceId\n  }\n}\n": typeof types.GetAMeetInfoByShortIdGlobalDocument;
  "\n  fragment Mention on MentionedMessages {\n    _id\n    content\n    senderInfo {\n      _id\n      displayName\n      image\n    }\n    space\n    spaceInfo {\n      name\n    }\n    targetUserId\n    createdAt\n  }\n": typeof types.MentionFragmentDoc;
  "\n  query Mentions($input: MentionsQueryInput!) {\n    listMentions(input: $input) {\n      items {\n        ...Mention\n      }\n    }\n  }\n": typeof types.MentionsDocument;
  "\n  query GetUserMentionList($input: MentionListFilter!) {\n    getUserMentionList(input: $input) {\n      _id\n      displayName\n      firstName\n      lastName\n      email\n      image\n      isInMeet\n      disabled\n    }\n  }\n": typeof types.GetUserMentionListDocument;
  "\n  subscription OnMention($space: String!, $targetUserId: String!) {\n    onCreateMessageMentioned(space: $space, targetUserId: $targetUserId) {\n      ...Mention\n    }\n  }\n": typeof types.OnMentionDocument;
  "\n  mutation CreateStripeConnectAccount($refreshUrl: String!, $returnUrl: String!) {\n    createStripeConnectAccount(refreshUrl: $refreshUrl, returnUrl: $returnUrl) {\n      accountId\n      onboardingUrl\n    }\n  }\n": typeof types.CreateStripeConnectAccountDocument;
  "\n  mutation GetStripeConnectOnboardingLink($refreshUrl: String!, $returnUrl: String!) {\n    getStripeConnectOnboardingLink(refreshUrl: $refreshUrl, returnUrl: $returnUrl)\n  }\n": typeof types.GetStripeConnectOnboardingLinkDocument;
  "\n  mutation GetStripeConnectStatus {\n    getStripeConnectStatus {\n      accountId\n      chargesEnabled\n      payoutsEnabled\n      detailsSubmitted\n      onboardingComplete\n    }\n  }\n": typeof types.GetStripeConnectStatusDocument;
  "\n query GetSpaceMuteStatus($input: LeaveASpaceInput!) {\n  getSpaceMuteStatus(input: $input)\n}\n": typeof types.GetSpaceMuteStatusDocument;
  "\n mutation MuteASpace($input: LeaveASpaceInput!) {\n  muteASpace(input: $input)\n}\n": typeof types.MuteASpaceDocument;
  "\nmutation LeaveASpace($input: LeaveASpaceInput!) {\n  leaveASpace(input: $input)\n}\n": typeof types.LeaveASpaceDocument;
  "\nquery GetMuteStatus {\n  getMuteStatus {\n    mutedRoomList\n    mutedSpaceList\n    unMutedBlogList\n    unMutedMediaList\n    muteUserList\n     mutedRoomsWithSpace {\n      room\n      space\n    }\n  }\n}\n": typeof types.GetMuteStatusDocument;
  "\n query GetMediaMuteStatus($mediaId: String!) {\n  getMediaMuteStatus(mediaId: $mediaId)\n}\n": typeof types.GetMediaMuteStatusDocument;
  "\n mutation ToggleMuteStatusForAMedia($toggleMuteStatusForAMediaMediaId2: String!) {\n  toggleMuteStatusForAMedia(mediaId: $toggleMuteStatusForAMediaMediaId2)\n}\n": typeof types.ToggleMuteStatusForAMediaDocument;
  "\n query GetBlogMuteStatus($blogId: String!){\n  getBlogMuteStatus(blogId: $blogId)\n}\n": typeof types.GetBlogMuteStatusDocument;
  "\n mutation ToggleMuteStatusForABlog($toggleMuteStatusForABlogBlogId2: String!) {\n  toggleMuteStatusForABlog(blogId: $toggleMuteStatusForABlogBlogId2)\n}\n": typeof types.ToggleMuteStatusForABlogDocument;
  "\nquery GetUserMuteStatus($userId: String!) {\n  getUserMuteStatus(userId: $userId)\n}\n": typeof types.GetUserMuteStatusDocument;
  "\nquery GetUserMuteAndFavoriteStatus($userId: String!) {\n  getUserMuteAndFavoriteStatus(userId: $userId) {\n    isFavorite\n    isMuted\n  }\n}\n": typeof types.GetUserMuteAndFavoriteStatusDocument;
  "\nmutation MuteAUser($userId: String!) {\n  muteAUser(userId: $userId)\n}\n": typeof types.MuteAUserDocument;
  "\nmutation AddAUserToFavorite($userId: String!) {\n  addAUserToFavorite(userId: $userId)\n}\n": typeof types.AddAUserToFavoriteDocument;
  "\n  fragment Notification on Notification {\n    tenant\n    space\n    userId\n    type\n    meetups\n    rooms\n    participants\n    saved\n    mentions\n    messages\n    apps\n    contents\n    blogs\n  }\n": typeof types.NotificationFragmentDoc;
  "\n  query Notifications($input: NotificationInput!) {\n    listNotification(input: $input) {\n      ...Notification\n    }\n  }\n": typeof types.NotificationsDocument;
  "\n  subscription OnNotification($space: String!, $type: NotificationType!, $userId: String) {\n    onCreateMessageNotification(space: $space, type: $type, userId: $userId) {\n      ...Notification\n    }\n  }\n": typeof types.OnNotificationDocument;
  "\n  query Status {\n    getUsersStatus(input: { limit: 100 }) {\n      users\n    }\n  }\n": typeof types.StatusDocument;
  "\n  mutation SetUserStatus($status: Boolean!) {\n    updateUserStatus(input: { online: $status }) {\n      userId\n    }\n  }\n": typeof types.SetUserStatusDocument;
  "\n  subscription OnUserActivity($tenantId: String!) {\n    onUpdateUserStatus(tenantId: $tenantId) {\n      userId\n      online\n      isInMeet\n    }\n  }\n": typeof types.OnUserActivityDocument;
  "\n  fragment NotificationBellItemFields on NotificationBellItem {\n    _id\n    type\n    subtype\n    title\n    message\n    timestamp\n    createdAt\n    priority\n    read_status\n    metadata\n    icon\n    link\n    tag\n    badge\n    is_archived\n    isJoinable\n    createdBy {\n      userId\n      displayName\n      image\n    }\n    userList {\n      userId\n      read_status\n      readAt\n    }\n  }\n": typeof types.NotificationBellItemFieldsFragmentDoc;
  "\n  query ListNotificationBell($input: NotificationBellListInput) {\n    listNotificationBell(input: $input) {\n      nextToken\n      unreadCount\n      items {\n        ...NotificationBellItemFields\n      }\n    }\n  }\n": typeof types.ListNotificationBellDocument;
  "\n  mutation MarkNotificationBellAsRead($input: MarkNotificationBellAsReadInput!) {\n    markNotificationBellAsRead(input: $input) {\n      success\n      modifiedCount\n    }\n  }\n": typeof types.MarkNotificationBellAsReadDocument;
  "\n  mutation MarkSingleNotificationAsRead($input: MarkSingleNotificationInput!) {\n    markSingleNotificationAsRead(input: $input) {\n      success\n      modifiedCount\n    }\n  }\n": typeof types.MarkSingleNotificationAsReadDocument;
  "\n  mutation MarkAllNotificationsAsRead {\n    markAllNotificationsAsRead {\n      success\n      modifiedCount\n    }\n  }\n": typeof types.MarkAllNotificationsAsReadDocument;
  "\n  subscription OnMeetJoinableStatusChanged($tenantId: String!) {\n    onMeetJoinableStatusChanged(tenantId: $tenantId) {\n      tenantId\n      meetId\n      isJoinable\n    }\n  }\n": typeof types.OnMeetJoinableStatusChangedDocument;
  "\n  query GetAllMembers(\n    $spaceId: String!\n    $page: Float!\n    $roomId: String\n    $searchTerm: String\n    $sortBy: FileBundleSortEnum\n    $chatId: String\n    $meetId: String\n    $status: OnlineStatusEnum\n  ) {\n    getAllMembersOfASpace(\n      input: {\n        spaceId: $spaceId\n        page: $page\n        roomId: $roomId\n        limit: 10\n        filter: { searchTerm: $searchTerm, onlineStatus: $status }\n        sortBy: $sortBy\n        chatId: $chatId\n        meetId: $meetId\n      }\n    ) {\n      users {\n        member: userId {\n          _id\n          image\n          firstName\n          lastName\n          email\n          displayName\n          phoneNumber\n          location\n          timeZone\n          createdAt\n          isInMeet\n          \n        }\n        roleType\n        postCount\n        isSupervisor\n      }\n      total\n    }\n  }\n": typeof types.GetAllMembersDocument;
  "\n  query Members($input: GetAllMembersOfASpaceInput!) {\n    getAllUsers:getAllMembersOfASpace(input: $input) {\n      users {\n        member: userId {\n          _id\n          image\n          firstName\n          lastName\n          email\n          displayName\n           location\n        timeZone\n          phoneNumber\n          createdAt\n          role\n        }\n      }\n      total\n    }\n  }\n": typeof types.MembersDocument;
  "\n  query UserMessages(\n    $space: String!\n    $room: String\n    $user: String\n    $nextToken: String\n  ) {\n    listSingleUserMessages(\n      input: {\n        limit: 50\n        space: $space\n        room: $room\n        userId: $user\n        nextToken: $nextToken\n      }\n    ) {\n      nextToken\n      prevToken\n      items {\n        ...Message\n      }\n    }\n  }\n": typeof types.UserMessagesDocument;
  "\n  query Requests($input: GetInviteInfoInput!) {\n    getInviteInfo(input: $input) {\n      invites {\n        id: _id\n        createdAt\n        userId {\n          firstName\n          lastName\n          displayName\n          _id\n        }\n        role\n        inviteType\n        status\n        seen\n        spaceId {\n          _id\n          name\n          slug\n          spaceType\n        }\n        roomId {\n          _id\n          name\n          slug\n        }\n        meetId {\n          _id\n          name\n        }\n        mediaVersion {\n          _id\n          mediaInfo {\n            _id\n            name\n          }\n        }\n        shelfVersion {\n          _id\n          archiveInfo {\n            archiveName\n            _id\n          }\n        }\n      }\n      total\n    }\n  }\n": typeof types.RequestsDocument;
  "\n  fragment Room on SpaceRoomPopulated {\n    _id\n    name\n    slug\n    description\n    spaceId {\n      slug\n      spaceType\n    }\n    discoveryImage\n    roomImage {\n      hash\n      url\n    }\n    participantCount\n    accessStatus\n    hubSettingInfo {\n      settings {\n        spaceAccess\n      }\n    }\n  }\n": typeof types.RoomFragmentDoc;
  "\n  query GetAllRooms($input: GetAllSpaceRoomInput!) {\n    getAllSpaceRooms(input: $input) {\n      ...Room\n    }\n  }\n": typeof types.GetAllRoomsDocument;
  "\n  query GetSpaceRoomById($input: GetSpaceRoomByIdInput!) {\n    getSpaceRoomById(input: $input) {\n      ...Room\n    }\n  }\n": typeof types.GetSpaceRoomByIdDocument;
  "\n mutation EditASpaceRoom($input: EditSpaceRoom!) {\n  editASpaceRoom(input: $input) {\n      ...Room\n    }\n  }\n": typeof types.EditASpaceRoomDocument;
  "\n query GetARoomParticipants($input: GetSpaceRoomByIdInput!) {\n  getSpaceRoomById(input: $input) {\n    members {\n      userId {\n        displayName\n        email\n        firstName\n        image\n        lastName\n        location\n        phoneNumber\n        role\n        timeZone\n      }\n      email\n      roleType\n      timeZone\n    }\n  }\n}\n": typeof types.GetARoomParticipantsDocument;
  "\n  mutation CreateRoom($data: CreateNewSpaceRoom!) {\n    createNewSpaceRoom(input: $data) {\n      ...Room\n    }\n  }\n": typeof types.CreateRoomDocument;
  "\n  mutation DeleteSpaceRoom($input: GetSpaceRoomByIdInput!) {\n    deleteSpaceRoom(input: $input)\n  }\n": typeof types.DeleteSpaceRoomDocument;
  "\n  mutation TogglePinMessage($messageId: String!) {\n  togglePinMessage(messageId: $messageId)\n}\n": typeof types.TogglePinMessageDocument;
  "\n  query SavedMessages($input: PinQueryInput!) {\n    listPinMessages(input: $input) {\n      items {\n        _id\n        content\n        senderInfo {\n          _id\n          displayName\n          image\n        }\n      }\n      nextToken\n    }\n  }\n": typeof types.SavedMessagesDocument;
  "\n  fragment ShelfDetail on SimpleSpaceArchive {\n    _id\n    archiveName\n    description\n    files\n    createdBy\n    archiveType\n    viewOnly\n    defaultMediaAccess\n    meetId {\n      name\n    }\n    roomId {\n      name\n    }\n    spaceId {\n      name\n    }\n  }\n\n  fragment Shelf on ShelfVersion {\n    _id\n    accessStatus\n    hasAccess\n    settings {\n      archiveAccess\n    }\n    groupIds {\n      _id\n      groupName\n      slug\n    }\n    archiveInfo {\n      ...ShelfDetail\n    }\n    isSourceVersion\n    mediaCount\n    \n  }\n": typeof types.ShelfDetailFragmentDoc;
  "\n  fragment MediaContent on MediaDataType {\n    _id\n    name\n    description\n    url\n    type\n    image\n    mediaType\n    hash\n    thumbnail\n    downloadUrl\n    location\n    size\n    customThumbnail\n    linkType\n    blogId\n    averageRatings\n    myRating\n    ratingsCount\n    totalRatings\n    tags\n    audioMetaData {\n      duration\n    }\n    videoMetaData {\n      duration\n    }\n    linkMetaData {\n      canEmbed\n      platform {\n        name\n        favicon\n      }\n    }\n    platform {\n      favicon\n      name\n    }\n    pricing {\n      cost\n      currency\n      discount\n    }\n    spaceInfo {\n      name\n      slug\n      spaceType\n      _id\n    }\n    roomInfo {\n      slug\n      name\n      _id\n    }\n    senderInfo {\n      image\n      displayName\n      firstName\n      lastName\n      _id\n    }\n    previewUrl\n    createdAt\n    modifiedAt\n  }\n  fragment MediaWithVersion on MediaVersion {\n    _id\n    access\n    accessStatus\n    groupIds {\n      _id\n      groupName\n      slug\n    }\n    commentStatus\n    mediaInfo {\n      ...MediaContent\n    }\n  }\n": typeof types.MediaContentFragmentDoc;
  "\n  mutation CreateArchive($data: CreateNewSpaceArchive!) {\n    createNewSpaceArchive(input: $data) {\n      ...Shelf\n    }\n  }\n": typeof types.CreateArchiveDocument;
  "\n  mutation EditShelf($input: EditSpaceArchive!) {\n    editSpaceArchive(input: $input) {\n      ...Shelf\n    }\n  }\n": typeof types.EditShelfDocument;
  "\n  mutation DeleteShelf($input: DeleteSpaceArchiveInput!) {\n    deleteSpaceArchive(input: $input)\n  }\n": typeof types.DeleteShelfDocument;
  "\n  query GetArchives($input: GetAllSpaceBlogInput!) {\n    getAllSpaceArchives(input: $input) {\n      ...Shelf\n    }\n  }\n": typeof types.GetArchivesDocument;
  "\n  query GetAllSpaceArchivesGlobal($input: GetAllSpaceBlogInput!) {\n  getAllSpaceArchivesGlobal(input: $input) {\n      ...Shelf\n    }\n  }\n": typeof types.GetAllSpaceArchivesGlobalDocument;
  "\n  query GetArchive($archiveId: ID!) {\n    getASpaceArchiveById(spaceArchiveId: $archiveId) {\n      ...Shelf\n    }\n  }\n": typeof types.GetArchiveDocument;
  "\n   query HubShelfContent(\n    $limit: Float!\n    $page: Float\n    $nextToken: String\n    $sortBy: FileBundleSortEnum\n    $mediaType: MediaTypeEnum\n    $searchTerm: String\n    $fileType: String\n    $userId: String\n    $tags: [String!]\n    $archiveIds: [String!]\n    $roomSlug: String\n    $spaceId: String\n    $date: DateFilterObject\n  ) {\n    getAllMediaDataByArchiveIdsForHub(\n      input: {\n        limit: $limit\n        page: $page\n        filter: {\n          mediaType: $mediaType\n          searchTerm: $searchTerm\n          fileType: $fileType\n          userId: $userId\n          tags: $tags\n          date: $date\n        }\n        archiveIds: $archiveIds\n        sortBy: $sortBy\n        nextToken: $nextToken\n        roomSlug: $roomSlug\n        spaceId: $spaceId\n      }\n    ) {\n      mediaData {\n        ...MediaWithVersion\n        shelfVersion {\n          _id\n        }\n      }\n      nextToken\n      total\n    }\n  }\n": typeof types.HubShelfContentDocument;
  "\n   query HubShelfContentGlobal(\n    $limit: Float!\n    $page: Float\n    $nextToken: String\n    $sortBy: FileBundleSortEnum\n    $mediaType: MediaTypeEnum\n    $searchTerm: String\n    $fileType: String\n    $userId: String\n    $tags: [String!]\n    $archiveIds: [String!]\n    $tenantId:String\n    $roomSlug: String\n    $spaceId: String\n    $date: DateFilterObject\n  ) {\n    getAllMediaDataByArchiveIdsForHubGlobal(\n      input: {\n        limit: $limit\n         page: $page\n        filter: {\n          mediaType: $mediaType\n          searchTerm: $searchTerm\n          fileType: $fileType\n          userId: $userId\n          tags: $tags\n          date: $date\n        }\n        archiveIds: $archiveIds\n        sortBy: $sortBy\n        nextToken: $nextToken\n        tenantId:  $tenantId\n        roomSlug: $roomSlug\n        spaceId: $spaceId\n      }\n    ) {\n      mediaData {\n        ...MediaWithVersion\n        shelfVersion {\n          _id\n        }\n      }\n      nextToken\n      total\n    }\n  }\n": typeof types.HubShelfContentGlobalDocument;
  "\n  query ShelfContent(\n    $limit: Float!\n    $archiveId: String!\n    $nextToken: String\n    $sortBy: FileBundleSortEnum\n    $mediaType: MediaTypeEnum\n    $searchTerm: String\n    $fileType: String\n    $userId: String\n    $tags: [String!]\n  ) {\n    getAllMediaDataByArchiveId(\n      input: {\n        archiveId: $archiveId\n        limit: $limit\n        filter: {\n          mediaType: $mediaType\n          searchTerm: $searchTerm\n          fileType: $fileType\n          userId: $userId\n          tags: $tags\n        }\n        sortBy: $sortBy\n        nextToken: $nextToken\n      }\n    ) {\n      mediaData {\n        ...MediaWithVersion\n      }\n      nextToken\n      total\n    }\n  }\n": typeof types.ShelfContentDocument;
  "\n  mutation AddOrRemoveContentsToASpaceArchive(\n    $input: AddOrRemoveBlogsToASpaceArchiveInput!\n  ) {\n    addOrRemoveContentsToASpaceArchive(input: $input)\n  }\n": typeof types.AddOrRemoveContentsToASpaceArchiveDocument;
  "\n  mutation CreateNewMediaData($input: NewMediaDataInput!) {\n    createNewMediaData(input: $input) {\n      mediaData {\n        ...MediaWithVersion\n      }\n    }\n  }\n": typeof types.CreateNewMediaDataDocument;
  "\n  mutation EditAMediaData($input: EditMediaFileInput!) {\n    editAMediaData(input: $input) {\n      ...MediaWithVersion\n    }\n  }\n": typeof types.EditAMediaDataDocument;
  "\n  mutation EditMultipleMediaData($input: [EditMediaFileInput!]!) {\n  editMultipleMediaData(input: $input) {\n    ...MediaWithVersion\n  }\n}\n": typeof types.EditMultipleMediaDataDocument;
  "\n  mutation DeleteMedia($input: RemoveAVersionFromShelfInput!) {\n    removeAVersionFromShelf(input: $input)\n  }\n": typeof types.DeleteMediaDocument;
  "\n mutation RemoveMultipleVersionsFromShelf($input: RemoveMultipleVersionsFromShelfInput!) {\n  removeMultipleVersionsFromShelf(input: $input)\n}\n": typeof types.RemoveMultipleVersionsFromShelfDocument;
  "\n query LinkPreview($link: String) {\n  linkPreview(link: $link) {\n    _id\n\t\tlink\n\t\ttitle: name\n\t\tdescription\n\t\timage\n\t\tplatform{\n\t\t\tname\n\t\t\tfavicon\n\t\t}\n    url\n    canEmbed\n    linkType\n  }\n}\n": typeof types.LinkPreviewDocument;
  "\n  query MediaVersion($mediaVersionId: String) {\n    getAMediaVersionData(mediaVersionId: $mediaVersionId) {\n      ...MediaWithVersion\n    }\n  }\n": typeof types.MediaVersionDocument;
  "\n  query MediaVersionGlobal($mediaVersionId: String) {\n    getAMediaVersionDataGlobal(mediaVersionId: $mediaVersionId) {\n      ...MediaWithVersion\n    }\n  }\n": typeof types.MediaVersionGlobalDocument;
  "\n  query GetAMediaData($mediaId: String!) {\n    getAMediaData(mediaId: $mediaId) {\n      ...MediaContent\n      _id\n      createdAt\n      modifiedAt\n      averageRatings\n      myRating\n      ratingsCount\n      totalRatings\n      senderInfo {\n        _id\n        displayName\n        firstName\n        lastName\n        image\n      }\n\n      access\n      description\n      name\n      url\n      type\n      image\n      mediaType\n      linkType\n      blogId\n      hash\n      thumbnail\n      location\n      size\n      customThumbnail\n      tags\n      groupIds {\n        _id\n        groupName\n        slug\n      }\n      pricing {\n        cost\n        currency\n        discount\n      }\n    }\n  }\n": typeof types.GetAMediaDataDocument;
  "\n  mutation AddMediaRating($input: AddMediaRatingInput!) {\n    addMediaRating(input: $input) {\n      totalRatings\n      ratingsCount\n      myRating\n      averageRatings\n    }\n  }\n": typeof types.AddMediaRatingDocument;
  "\n  query ShareShelfSuggestions(\n    $getAllSpaceArchivesForCreatingVersionInput2: GetAllSpaceBlogInput!\n  ) {\n    getAllSpaceArchivesForCreatingVersion(\n      input: $getAllSpaceArchivesForCreatingVersionInput2\n    ) {\n      _id\n      archiveName\n      source\n      alreadyExists\n      archiveType\n      sourceFrom\n      archiveSettingInfo{\n\t\t\tarchiveAccess\n\t\t}\n    }\n  }\n": typeof types.ShareShelfSuggestionsDocument;
  "\n  mutation CreateNewShelfVersion($input: CreateNewShelfVersionInput!) {\n    createNewShelfVersion(input: $input) {\n      ...Shelf\n    }\n  }\n": typeof types.CreateNewShelfVersionDocument;
  "\n  query MediaTagByArchive($spaceArchiveId: ID!) {\n    getAllMediaTagsForAArchive(spaceArchiveId: $spaceArchiveId)\n  }\n": typeof types.MediaTagByArchiveDocument;
  "\n  query MediaTags($input: GetAllSpaceBlogInput!) {\n    getAllMediaTags(input: $input)\n  }\n": typeof types.MediaTagsDocument;
  "\n  query MediaTagsGlobal($input: GetAllSpaceBlogInput!) {\n    getAllMediaTagsGlobal(input: $input)\n  }\n": typeof types.MediaTagsGlobalDocument;
  "\n  query GetAllMembersOfAContent($input: GetAllMembersOfAContent!) {\n    getAllMembersOfAContent(input: $input) {\n      _id\n      displayName\n      firstName\n      lastName\n      email\n    }\n  }\n": typeof types.GetAllMembersOfAContentDocument;
  "\n  query CheckExistenceOfAMediaInShelves(\n    $checkExistenceOfAMediaInShelvesInput2: CheckExistenceOfAMediaInShelfInput!\n  ) {\n    checkExistenceOfAMediaInShelves(\n      input: $checkExistenceOfAMediaInShelvesInput2\n    ) {\n      isExists\n      name\n      _id: shelfId\n    }\n  }\n": typeof types.CheckExistenceOfAMediaInShelvesDocument;
  "\n  query ShelfThumbnails($input: PointerMediaInput!) {\n    getAllMediaWithPointer(input: $input) {\n      medias {\n        _id\n        mediaInfo {\n          name\n          image\n          customThumbnail\n        thumbnail\n        _id\n        }\n        shelfVersion {\n          _id\n        }\n      }\n      nextToken\n      prevToken\n    }\n  }\n": typeof types.ShelfThumbnailsDocument;
  "\n  mutation CreateProduct($input: CreateProductInput!) {\n    createProduct(input: $input) {\n      _id\n      tenantId\n      name\n      description\n      images\n      basePrice\n      fulfillmentType\n      status\n      variants {\n        id\n        label\n        sku\n        price\n        inventory\n        printifyVariantId\n        isAvailable\n      }\n      category\n      tags\n      totalInventory\n      printifyProductId\n      printifyShopId\n      assignedSpaces\n      pickupAvailable\n      shippingRate\n      createdAt\n      updatedAt\n    }\n  }\n": typeof types.CreateProductDocument;
  "\n  mutation UpdateProduct($id: String!, $input: UpdateProductInput!) {\n    updateProduct(id: $id, input: $input) {\n      _id\n      name\n      description\n      images\n      basePrice\n      fulfillmentType\n      status\n      variants {\n        id\n        label\n        sku\n        price\n        inventory\n        printifyVariantId\n        isAvailable\n      }\n      category\n      tags\n      totalInventory\n      assignedSpaces\n      pickupAvailable\n      shippingRate\n      updatedAt\n    }\n  }\n": typeof types.UpdateProductDocument;
  "\n  mutation ArchiveProduct($id: String!) {\n    archiveProduct(id: $id) {\n      _id\n      status\n      updatedAt\n    }\n  }\n": typeof types.ArchiveProductDocument;
  "\n  mutation DeleteProduct($id: String!) {\n    deleteProduct(id: $id) {\n      _id\n    }\n  }\n": typeof types.DeleteProductDocument;
  "\n  mutation AssignProductToSpaces($productId: String!, $spaceIds: [String!]!) {\n    assignProductToSpaces(productId: $productId, spaceIds: $spaceIds) {\n      _id\n      assignedSpaces\n      updatedAt\n    }\n  }\n": typeof types.AssignProductToSpacesDocument;
  "\n  mutation CreateCampaign($input: CreateCampaignInput!) {\n    createCampaign(input: $input) {\n      _id\n      tenantId\n      spaceId\n      name\n      description\n      productIds\n      discounts {\n        scope\n        productId\n        type\n        value\n      }\n      startDate\n      endDate\n      isActive\n      isPublished\n      createdAt\n      updatedAt\n    }\n  }\n": typeof types.CreateCampaignDocument;
  "\n  mutation UpdateCampaign($id: String!, $input: UpdateCampaignInput!) {\n    updateCampaign(id: $id, input: $input) {\n      _id\n      name\n      description\n      productIds\n      discounts {\n        scope\n        productId\n        type\n        value\n      }\n      startDate\n      endDate\n      isActive\n      isPublished\n      updatedAt\n    }\n  }\n": typeof types.UpdateCampaignDocument;
  "\n  mutation DeleteCampaign($id: String!) {\n    deleteCampaign(id: $id) {\n      _id\n    }\n  }\n": typeof types.DeleteCampaignDocument;
  "\n  mutation PublishCampaign($id: String!, $channel: String!, $channelId: String) {\n    publishCampaign(id: $id, channel: $channel, channelId: $channelId) {\n      _id\n      isPublished\n      deployments {\n        _id\n        channel\n        channelId\n        channelLabel\n        deployedAt\n      }\n      updatedAt\n    }\n  }\n": typeof types.PublishCampaignDocument;
  "\n  mutation CreateOrder($input: CreateOrderInput!) {\n    createOrder(input: $input) {\n      clientSecret\n      paymentIntentId\n      orderId\n    }\n  }\n": typeof types.CreateOrderDocument;
  "\n  mutation UpdateOrderStatus($orderId: String!, $status: String!) {\n    updateOrderStatus(orderId: $orderId, status: $status) {\n      _id\n      status\n      confirmedAt\n      fulfillmentStatus\n    }\n  }\n": typeof types.UpdateOrderStatusDocument;
  "\n  mutation ConfirmOrderGlobal($paymentIntentId: String!) {\n    confirmOrderGlobal(paymentIntentId: $paymentIntentId) {\n      orderId\n      status\n      fulfillmentStatus\n      items {\n        type\n        productName\n        variantLabel\n        fulfillmentType\n        quantity\n        unitPrice\n        subtotal\n      }\n    }\n  }\n": typeof types.ConfirmOrderGlobalDocument;
  "\n  query GetHubOrders($tenantId: String!, $status: String, $fulfillmentStatus: String) {\n    getHubOrders(tenantId: $tenantId, status: $status, fulfillmentStatus: $fulfillmentStatus) {\n      _id\n      paymentIntentId\n      tenantId\n      spaceId\n      spaceEventId\n      items {\n        id\n        type\n        productName\n        variantLabel\n        fulfillmentType\n        quantity\n        unitPrice\n        subtotal\n      }\n      subtotal\n      attendeeInfo {\n        name\n        email\n      }\n      status\n      fulfillmentStatus\n      createdAt\n      confirmedAt\n      printifyOrderId\n    }\n  }\n": typeof types.GetHubOrdersDocument;
  "\n  query GetOrderDetail($orderId: String!) {\n    getOrderDetail(orderId: $orderId) {\n      _id\n      paymentIntentId\n      tenantId\n      spaceId\n      spaceEventId\n      items {\n        id\n        type\n        ticketTierId\n        ticketTierName\n        productId\n        productName\n        variantId\n        variantLabel\n        fulfillmentType\n        printifyProductId\n        printifyVariantId\n        quantity\n        unitPrice\n        subtotal\n      }\n      subtotal\n      platformFee\n      shippingAddress {\n        name\n        line1\n        line2\n        city\n        state\n        zip\n        country\n      }\n      attendeeInfo {\n        name\n        email\n      }\n      status\n      fulfillmentStatus\n      createdAt\n      confirmedAt\n      printifyOrderId\n    }\n  }\n": typeof types.GetOrderDetailDocument;
  "\n  mutation ConnectPrintify($tenantId: String!, $apiKey: String!, $shopId: String!) {\n    connectPrintify(tenantId: $tenantId, apiKey: $apiKey, shopId: $shopId)\n  }\n": typeof types.ConnectPrintifyDocument;
  "\n  mutation ImportPrintifyProducts($tenantId: String!, $spaceId: String, $printifyProductIds: [String!]!) {\n    importPrintifyProducts(tenantId: $tenantId, spaceId: $spaceId, printifyProductIds: $printifyProductIds) {\n      _id\n      name\n      fulfillmentType\n      status\n      images\n      basePrice\n      variants {\n        id\n        label\n        price\n        isAvailable\n      }\n    }\n  }\n": typeof types.ImportPrintifyProductsDocument;
  "\n  mutation TriggerPrintifyOrder($orderId: String!) {\n    triggerPrintifyOrder(orderId: $orderId)\n  }\n": typeof types.TriggerPrintifyOrderDocument;
  "\n  query GetPrintifyShops($tenantId: String!) {\n    getPrintifyShops(tenantId: $tenantId) {\n      id\n      title\n    }\n  }\n": typeof types.GetPrintifyShopsDocument;
  "\n  query GetPrintifyCatalog($tenantId: String!, $shopId: String!, $page: Int, $limit: Int) {\n    getPrintifyCatalog(tenantId: $tenantId, shopId: $shopId, page: $page, limit: $limit) {\n      printifyProductId\n      title\n      description\n      images\n      variants {\n        printifyVariantId\n        title\n        price\n      }\n    }\n  }\n": typeof types.GetPrintifyCatalogDocument;
  "\n  mutation RecordCampaignView($input: RecordCampaignViewInput!) {\n    recordCampaignView(input: $input) {\n      campaignId\n      sourceType\n      createdAt\n    }\n  }\n": typeof types.RecordCampaignViewDocument;
  "\n  query GetCampaignViews($campaignId: String!) {\n    getCampaignViews(campaignId: $campaignId) {\n      campaignId\n      userId\n      sourceType\n      sourceId\n      ref\n      createdAt\n    }\n  }\n": typeof types.GetCampaignViewsDocument;
  "\n  fragment Space on Space {\n    _id\n    name\n    description\n    slug\n    banner: discoveryImage\n    image: spaceImage {\n      hash\n      url\n    }\n    spaceType\n    bannerOverlayEnabled\n    bannerOverlayOpacity\n    bannerOverlayDirection\n    bannerTitleVisible\n  }\n": typeof types.SpaceFragmentDoc;
  "\n  fragment SpaceDiscovery on Space {\n    _id\n    name\n    description\n    slug\n    image: spaceImage {\n      hash\n      url\n    }\n    hubSettingInfo {\n      settings {\n        spaceAccess\n      }\n    }\n    spaceType\n    members {\n      email\n    }\n  }\n": typeof types.SpaceDiscoveryFragmentDoc;
  "\n  query Space($spaceId: String!) {\n    getSpaceById(spaceId: $spaceId) {\n      ...Space\n      description\n      accessStatus\n      hubSettingInfo {\n        settings {\n          spaceAccess\n          defaultCenterPanel\n          profileVisibility {\n            directMessage\n            directMeet\n            location\n            isTurnedOn\n            latestPostAndContent\n          }\n          participantAccess {\n            creatingRoom\n            invitingParticipants\n            publishingPosts\n            libraryCollection\n          }\n        }\n      }\n      meetupSolutions {\n        broadCast\n        meet\n        meetings\n        webinars\n      }\n      albumEnabled\n    }\n  }\n": typeof types.SpaceDocument;
  "\n  query GetASpaceGlobal($input: GetASpaceByIdGlobalInput!) {\n  getASpaceGlobal(input: $input) {\n      ...Space\n      description\n      accessStatus\n      hubSettingInfo {\n        settings {\n          spaceAccess\n          defaultCenterPanel\n          profileVisibility {\n            directMessage\n            directMeet\n            location\n            isTurnedOn\n            latestPostAndContent\n          }\n          participantAccess {\n            creatingRoom\n            invitingParticipants\n            publishingPosts\n            libraryCollection\n          }\n        }\n      }\n      meetupSolutions {\n        broadCast\n        meet\n        meetings\n        webinars\n      }\n      albumEnabled\n    }\n  }\n": typeof types.GetASpaceGlobalDocument;
  "\n  query GlobalSpaces($input: GetSpaceInput!) {\n    getAllSpacesGlobal(input: $input) {\n      spaces {\n        ...SpaceDiscovery\n      }\n      total\n    }\n  }\n": typeof types.GlobalSpacesDocument;
  "\n  query GlobalUserSpaces($input: GetSpaceInput!) {\n    getAllSpaces(input: $input) {\n      spaces {\n        ...SpaceDiscovery\n      }\n      total\n    }\n  }\n": typeof types.GlobalUserSpacesDocument;
  "\n  query GetAllRecentSpaces($input: GetSpaceInput!) {\n    getAllRecentEntities(input: $input) {\n      total\n      spaces: entities {\n        _id\n        name\n        slug\n        entityType\n        spaceType\n        image {\n          hash\n          url\n        }\n        memberCount\n        room {\n        slug\n        name\n        _id\n      }\n      space {\n        _id\n        slug\n        name\n        description\n      }\n      }\n    }\n  }\n": typeof types.GetAllRecentSpacesDocument;
  "\n  mutation UpdateLastSpaceAccess($spaceId: String!) {\n  updateLastSpaceAccess(spaceId: $spaceId)\n}\n": typeof types.UpdateLastSpaceAccessDocument;
  "\n  query MySpaces {\n    getMySpaces {\n      ...Space\n      roomCount\n      participantCount\n    }\n  }\n": typeof types.MySpacesDocument;
  "\n  query MySpaceCount {\n    getMySpacesCount\n  }\n": typeof types.MySpaceCountDocument;
  "\n  mutation CreateSpace($data: CreateNewSpace!) {\n    createNewSpace(input: $data){\n      ...Space\n    }\n  }\n": typeof types.CreateSpaceDocument;
  "\n  mutation EditSpace($data: EditSpace!) {\n    editASpace(input: $data) {\n      ...Space\n    }\n  }\n": typeof types.EditSpaceDocument;
  "\n  mutation RemoveSpace($spaceId: String!) {\n    removeASpace(spaceId: $spaceId)\n  }\n": typeof types.RemoveSpaceDocument;
  "\n  mutation JoinSpace($spaceId: String!) {\n    joinASpace(spaceId: $spaceId)\n  }\n": typeof types.JoinSpaceDocument;
  "\n  query GetSpaceEmbed($spaceId: String!) {\n    getSpaceById(spaceId: $spaceId) {\n      _id\n      name\n    }\n  }\n": typeof types.GetSpaceEmbedDocument;
  "\n  query GetAllSpacesForAdmin($input: GetSpaceInput!) {\n    getAllSpacesForAdmin(input: $input) {\n      spaces {\n        _id\n        name\n        slug\n        spaceType\n        createdAt\n        participantCount\n        visitationCount\n        isFeatured\n      }\n      total\n    }\n  }\n": typeof types.GetAllSpacesForAdminDocument;
  "\nquery GetASpaceHubSetting($input: SpaceHubSettingInput!) {\n  getASpaceHubSetting(input: $input) {\n    _id\n    settings {\n      embeddedCode\n      link\n      participantAccess {\n        creatingMeetups\n        creatingRoom\n        invitingParticipants\n        libraryCollection\n        publishingPosts\n        app\n      }\n      profileVisibility {\n        directMeet\n        directMessage\n        isTurnedOn\n        latestPostAndContent\n        location\n      }\n      spaceAccess\n      enablingAddingMembers\n    }\n  }\n}\n": typeof types.GetASpaceHubSettingDocument;
  "\nmutation EditAHubSetting($input: EditAHubSettingInput!) {\n  editAHubSetting(input: $input) {\n    _id\n    settings {\n      embeddedCode\n      link\n      participantAccess {\n        creatingMeetups\n        creatingRoom\n        invitingParticipants\n        libraryCollection\n        publishingPosts\n        app\n      }\n      profileVisibility {\n        directMeet\n        directMessage\n        isTurnedOn\n        latestPostAndContent\n        location\n      }\n      spaceAccess\n      enablingAddingMembers\n    }\n  }\n}\n": typeof types.EditAHubSettingDocument;
  "\n  fragment SpaceList on Space {\n    _id\n    name\n    slug\n    spaceType\n  }\n": typeof types.SpaceListFragmentDoc;
  "\n  query MySpaceList {\n    getMySpaces {\n      ...SpaceList\n      roomCount\n    }\n  }\n": typeof types.MySpaceListDocument;
  "\n  query RecommendedSpaceList($input: GetSpaceInput!) {\n    getAllSpaces(input: $input) {\n      spaces {\n        ...SpaceList\n        accessStatus\n        description\n        hubSettingInfo {\n          settings {\n            spaceAccess\n          }\n        }\n      }\n    }\n  }\n": typeof types.RecommendedSpaceListDocument;
  "\n  query GetSharedSpaces($input: GetSpaceInput!) {\n  getSharedSpaces(input: $input) {\n    total\n    spaces {\n      _id\n        name\n        description\n        slug\n        spaceType\n      spaceImage {\n        hash\n        url\n      }\n    }\n  }\n}\n": typeof types.GetSharedSpacesDocument;
  "\n  fragment StorySummary on Story {\n    _id\n    storyId: id\n    name\n    storyType\n    vision\n    story\n    owner {\n      _id\n      firstName\n      lastName\n      displayName\n    }\n    parentId {\n      _id\n      name\n    }\n    createdAt\n  }\n": typeof types.StorySummaryFragmentDoc;
  "\n  fragment Story on Story {\n    _id\n    storyId: id\n    name\n    owner {\n      _id\n      firstName\n      lastName\n      displayName\n    }\n    createdBy {\n      _id\n      firstName\n      lastName\n      displayName\n    }\n    parentId {\n      _id\n    }\n    storyType\n    spaceId {\n      slug\n      name\n    }\n    updatedAt\n    createdAt\n    access\n  }\n": typeof types.StoryFragmentDoc;
  "\n  query GetStories(\n    $limit: Int\n    $page: Int\n    $space: String\n    $storyType: StoryTypeEnum\n    $room: String\n  ) {\n    getAllStories(\n      input: {\n        limit: $limit\n        page: $page\n        space: $space\n        storyType: $storyType\n        room: $room\n      }\n    ) {\n      stories {\n        ...StorySummary\n      }\n      total\n    }\n  }\n": typeof types.GetStoriesDocument;
  "\n  query StoryOptions($getAllStoriesInput2: getAllProjectInput!) {\n    getAllStories(input: $getAllStoriesInput2) {\n      stories {\n         _id\n        name\n      }\n    }\n  }\n": typeof types.StoryOptionsDocument;
  "\n  mutation CreateStory($input: CreateNewStoryInput!) {\n    createNewStory(input: $input) {\n      ...StorySummary\n    }\n  }\n": typeof types.CreateStoryDocument;
  "\n  mutation DeleteAStory($storyId: String!) {\n    deleteAStory(storyId: $storyId)\n  }\n": typeof types.DeleteAStoryDocument;
  "\n  fragment ThemeStory on Story {\n    ...Story\n    vision\n    goal\n    mission\n  }\n": typeof types.ThemeStoryFragmentDoc;
  "\n  query Theme($storyId: String) {\n    getAStory(storyId: $storyId) {\n      ...ThemeStory\n    }\n  }\n": typeof types.ThemeDocument;
  "\n  mutation EditTheme($input: EditStoryInput!) {\n    editAStory(input: $input) {\n      ...ThemeStory\n    }\n  }\n": typeof types.EditThemeDocument;
  "\n  fragment MegadoStory on Story {\n    ...Story\n    story\n    criteria  \n  }\n": typeof types.MegadoStoryFragmentDoc;
  "\n  query Megado($storyId: String) {\n    getAStory(storyId: $storyId) {\n      ...MegadoStory\n    }\n  }\n": typeof types.MegadoDocument;
  "\n  mutation EditMegado($input: EditStoryInput!) {\n    editAStory(input: $input) {\n      ...MegadoStory\n    }\n  }\n": typeof types.EditMegadoDocument;
  "\n  fragment ProjectStory on Story {\n    ...Story\n    story\n    criteria  \n    projectType\n    effortMethod\n  }\n": typeof types.ProjectStoryFragmentDoc;
  "\n  query Project($storyId: String) {\n    getAStory(storyId: $storyId) {\n      ...ProjectStory\n    }\n  }\n": typeof types.ProjectDocument;
  "\n  mutation EditProject($input: EditStoryInput!) {\n    editAStory(input: $input) {\n      ...ProjectStory\n    }\n  }\n": typeof types.EditProjectDocument;
  "\n  fragment TodoStory on Story {\n    ...Story\n    story\n    criteria\n    effortEstimate\n    progress {\n      done\n      percentage\n      total\n    }\n  }\n": typeof types.TodoStoryFragmentDoc;
  "\n  query Todo($storyId: String) {\n    getAStory(storyId: $storyId) {\n      ...TodoStory\n    }\n  }\n": typeof types.TodoDocument;
  "\n  mutation EditTodo($input: EditStoryInput!) {\n    editAStory(input: $input) {\n      ...TodoStory\n    }\n  }\n": typeof types.EditTodoDocument;
  "\n  query ProjectState($projectId: ID!) {\n    getAllProjectState(projectId: $projectId) {\n      _id\n      stateName\n      order\n    }\n  }\n": typeof types.ProjectStateDocument;
  "\n  mutation EditAProjectState($input: EditProjectState!) {\n    editAProjectState(input: $input) {\n      _id\n      stateName\n      order\n    }\n  }\n": typeof types.EditAProjectStateDocument;
  "\n  fragment Sprint on Sprint {\n    _id\n    name\n    startDate\n    endDate\n    isActive\n    sprintGoal\n    endTime\n    startTime\n    duration\n  }\n": typeof types.SprintFragmentDoc;
  "\n  query Sprints($input: getAllSprintsInput!) {\n    getAllSprintForAProject(input: $input) {\n      sprints {\n        ...Sprint\n      }\n    }\n  }\n": typeof types.SprintsDocument;
  "\n  mutation CreateSprint($input: CreateNewSprintInput!) {\n    createNewSprint(input: $input) {\n      ...Sprint\n    }\n  }\n": typeof types.CreateSprintDocument;
  "\n  mutation EditSprint($input: EditSprint!) {\n    editASprint(input: $input) {\n      ...Sprint\n    }\n  }\n": typeof types.EditSprintDocument;
  "\n  fragment Task on Task {\n    _id\n    taskId\n    name\n    type\n    priority\n    order\n    projectStateId\n    assignee {\n      _id\n      displayName\n      firstName\n      lastName\n    }\n    sprintId {\n      _id\n      projectId {\n        _id\n        name\n      }\n    }\n    dueDate\n  }\n": typeof types.TaskFragmentDoc;
  "\n  fragment TaskDetail on Task {\n    ...Task\n    description\n    access\n    labels\n    space {\n      _id\n    }\n    storyId {\n      _id\n    }\n    reporter {\n      _id\n      displayName\n      firstName\n      lastName\n    }\n    createdAt\n    updatedAt\n  }\n": typeof types.TaskDetailFragmentDoc;
  "\n  query AllTasks($input: GetAllTasksForMyProjectsInput!) {\n    getAllTasksForMyProjects(input: $input) {\n      ...Task\n    }\n  }\n": typeof types.AllTasksDocument;
  "\n  query Tasks($sprintId: ID) {\n    getAllTasksForASprint(sprintId: $sprintId) {\n      ...Task\n    }\n  }\n": typeof types.TasksDocument;
  "\n  query ActiveTasks($projectId: ID!) {\n    getAllTasksForAnActiveSprint(projectId: $projectId) {\n      ...Task\n    }\n  }\n": typeof types.ActiveTasksDocument;
  "\n  query Task($taskId: ID!) {\n    getATask(taskId: $taskId) {\n      ...TaskDetail\n    }\n  }\n": typeof types.TaskDocument;
  "\n  mutation CreateTask($input: CreateNewTaskInput!) {\n    createNewTask(input: $input) {\n      ...Task\n    }\n  }\n": typeof types.CreateTaskDocument;
  "\n  mutation EditATask($input: EditATask!) {\n    editATask(input: $input) {\n      ...Task\n    }\n  }\n": typeof types.EditATaskDocument;
  "\n  mutation DeleteTask($taskId: ID!) {\n    removeATask(taskId: $taskId)\n  }\n": typeof types.DeleteTaskDocument;
  "\n  fragment RelatedTask on RelatedTaskData {\n    _id\n    storyId\n    relation\n    status\n    taskType\n    title\n  }\n": typeof types.RelatedTaskFragmentDoc;
  "\n  query RelatedTasks($sourceId: ID!) {\n    getAllRelatedEntities(sourceId: $sourceId) {\n      ...RelatedTask\n    }\n  }\n": typeof types.RelatedTasksDocument;
  "\n  mutation CreateNewTaskRelation($input: CreateTaskRelationshipInput!) {\n    createNewTaskRelation(input: $input) {\n      ...RelatedTask\n    }\n  }\n": typeof types.CreateNewTaskRelationDocument;
  "\n  query GetAllEntities($input: GetAllEntitiesInput!) {\n    getAllEntities(input: $input) {\n      storyId\n      status\n      taskType\n      title\n      _id\n    }\n  }\n": typeof types.GetAllEntitiesDocument;
  "\n  mutation CreateTenant($input: CreateNewTenantInput!) {\n    createNewTenant(input: $input) {\n      ownerInfo {\n        _id\n        displayName\n        email\n        image\n        role\n      }\n    }\n  }\n": typeof types.CreateTenantDocument;
  "\n  mutation CreateNewTenantUser($input: CreateNewTenantUserInput!) {\n  createNewTenantUser(input: $input)\n}\n": typeof types.CreateNewTenantUserDocument;
  "\n  query TenantGlobalInfo($tenantId: String!) {\n    getATenantByTenantIdGlobal(tenantId: $tenantId) {\n      _id\n      tenantId\n      tenantName\n      description\n    }\n  }\n": typeof types.TenantGlobalInfoDocument;
  "\n  query TenantMetaInfo($tenantId: String!) {\n  getATenantByTenantIdGlobal(tenantId: $tenantId) {\n    tenantName\n    description\n    logo\n  }\n}\n": typeof types.TenantMetaInfoDocument;
  "\n query GetEntitiesMetaInfoGlobal($input: GetEntitiesMetaInfoGlobalInput!) {\n  getEntitiesMetaInfoGlobal(input: $input) {\n      tenantInfo {\n      tenantName\n      description\n        primaryColor\n        logo\n        hubCover\n        banner\n      }\n    spaceInfo {\n      name\n      description\n      discoveryImage\n    }\n     roomInfo {\n      _id\n      slug\n      name\n      discoveryImage\n      description\n    }\n    meetInfo {\n      meetId\n      name\n      description\n      meetupType\n    }\n  }\n}\n": typeof types.GetEntitiesMetaInfoGlobalDocument;
  "\n  query GetATenantByTenantId($tenantId: String!) {\n    getATenantByTenantId(tenantId: $tenantId) {\n      tenantName\n      tenantId\n      description\n      logo\n      primaryColor\n      secondaryColor\n      replyToEmail\n      banner\n      hubCover\n      stripeAccountId\n      stripeAccountStatus\n      stripeChargesEnabled\n      stripePayoutsEnabled\n      stripeDetailsSubmitted\n      stripeOnboardingComplete\n    }\n  }\n": typeof types.GetATenantByTenantIdDocument;
  "\n  query TenantSummary($tenantId: String!) {\n    getATenantByTenantId(tenantId: $tenantId) {\n      tenantName\n    }\n  }\n": typeof types.TenantSummaryDocument;
  "\n  mutation EditATenant($input: EditTenant!) {\n    editATenant(input: $input) {\n      _id\n    }\n  }\n": typeof types.EditATenantDocument;
  "\n  query ListUserTenantInfo($email: String!) {\n  listUserTenantInfo(email: $email) {\n    _id\n    banner\n    description\n    lastVisit\n    logo\n    tenantId\n    tenantName\n    tenantPackage\n    totalMembers\n    userRole\n  }\n}\n": typeof types.ListUserTenantInfoDocument;
  "\nquery FilterUser($input: UserFilterInput!) {\n  filterUser(input: $input) {\n    users {\n      _id\n      createdAt\n      displayName\n      email\n      firstName\n      image\n      lastName\n      location\n      phoneNumber\n      role\n      isSupervisor\n    }\n    total\n    dynamicFilterServer\n    dynamicFilterClient\n  }\n}\n": typeof types.FilterUserDocument;
  "\nmutation AcceptTenantInvite($token: String!) {\n  acceptTenantInvite(token: $token)\n}\n": typeof types.AcceptTenantInviteDocument;
  "\nmutation AcceptSpaceInvite($token: String!) {\n  acceptSpaceInvite(token: $token)\n}\n": typeof types.AcceptSpaceInviteDocument;
  "\nquery getUsersForSpaceInviteList($input: UsersForSpaceInviteListInput!) {\n  getUsersForSpaceInviteList(input: $input) {\n    _id\n    displayName\n    email\n    firstName\n    image\n    lastName\n    role\n  }\n}\n": typeof types.GetUsersForSpaceInviteListDocument;
  "\nquery GetSupervisorsForSpaceInviteList($input: UsersForSpaceInviteListInput!) {\n  getSupervisorsForSpaceInviteList(input: $input) {\n    _id\n    displayName\n    email\n    firstName\n    image\n    lastName\n    role\n    isAlreadyIncluded\n  }\n}\n": typeof types.GetSupervisorsForSpaceInviteListDocument;
  "\nmutation RemoveSupervisors($input: RemoveSupervisors!) {\n  removeSupervisors(input: $input) {\n    total\n    users {\n      _id\n      displayName\n      email\n      firstName\n      image\n      isSupervisor\n      lastName\n      phoneNumber\n      role\n    }\n  }\n}\n": typeof types.RemoveSupervisorsDocument;
  "\n  query TenantEditTheme($tenantId: String!) {\n    getATenantByTenantIdGlobal(tenantId: $tenantId) {\n      _id\n    }\n  }\n": typeof types.TenantEditThemeDocument;
  "\n  mutation DisconnectStripeConnect {\n    disconnectStripeConnect {\n      success\n    }\n  }\n": typeof types.DisconnectStripeConnectDocument;
  "\n  query SpaceTree {\n    getSpaceTree {\n      _id\n      name\n      slug\n      spaceType\n      membersCount\n      hubSettingInfo {\n        settings {\n          spaceAccess\n        }\n      }\n      children {\n        _id\n        name\n        slug\n        membersCount\n        hubSettingInfo {\n          _id\n          settings{\n            spaceAccess\n          }\n        }\n      }\n    }\n  }\n": typeof types.SpaceTreeDocument;
  "\n  query SpaceMessage(\n    $space: String!\n    $user: String\n    $nextToken: String\n    $prevToken: String\n    $order: MessageOrderType\n    $messageId: String\n    $room: String\n    $receiver: String\n    $mediaId: String\n    $parentId: String\n    $blogId: String\n    $meetId: String\n    $getPastMeetUp: Boolean\n    $meetFilter: MeetFilterInput\n    $hubMessageFilterType: HubMessageFilterTypeEnum\n    $channelId: ID\n  ) {\n    listMessagesForSpace(\n      input: {\n        limit: 20\n        order: $order\n        space: $space\n        userId: $user\n        nextToken: $nextToken\n        prevToken: $prevToken\n        messageId: $messageId\n        room: $room\n        receiverId: $receiver\n        mediaId: $mediaId\n        parentId: $parentId\n        blogId: $blogId\n        meetId: $meetId\n        getPastMeetUp: $getPastMeetUp\n        meetFilter: $meetFilter\n        hubMessageFilterType: $hubMessageFilterType\n        channelId: $channelId\n      }\n    ) {\n      nextToken\n      prevToken\n      isFirstPage\n      blogInfo {\n        _id\n        averageRatings\n        myRating\n        ratingsCount\n        totalRatings\n        type\n        title\n        description\n      }\n      mediaInfo {\n        _id\n        averageRatings\n        myRating\n        ratingsCount\n        totalRatings\n        type\n        mediaType\n        name\n        \n        description\n        image\n        thumbnail\n        customThumbnail\n        linkType\n        previewUrl\n      }\n\n      items {\n        ...Message\n      }\n    }\n  }\n": typeof types.SpaceMessageDocument;
  "\n  query SpaceMessageGlobal(\n    $tenantId: String!\n    $space: String!\n    $user: String\n    $nextToken: String\n    $prevToken: String\n    $order: MessageOrderType\n    $messageId: String\n    $room: String\n    $receiver: String\n    $mediaId: String\n    $parentId: String\n    $blogId: String\n    $meetId: String\n    $getPastMeetUp: Boolean\n    $meetFilter: MeetFilterInput\n    $hubMessageFilterType: HubMessageFilterTypeEnum\n  ) {\n    listMessagesForSpaceGlobal(\n      input: {\n        limit: 20\n        order: $order\n        space: $space\n        tenantId: $tenantId\n        userId: $user\n        nextToken: $nextToken\n        prevToken: $prevToken\n        messageId: $messageId\n        room: $room\n        receiverId: $receiver\n        mediaId: $mediaId\n        parentId: $parentId\n        blogId: $blogId\n        meetId: $meetId\n        getPastMeetUp: $getPastMeetUp\n        meetFilter: $meetFilter\n        hubMessageFilterType: $hubMessageFilterType\n      }\n    ) {\n      nextToken\n      prevToken\n      isFirstPage\n      blogInfo {\n        _id\n        averageRatings\n        myRating\n        ratingsCount\n        totalRatings\n        type\n        title\n        description\n      }\n      mediaInfo {\n        _id\n        averageRatings\n        myRating\n        ratingsCount\n        totalRatings\n        type\n        mediaType\n        name\n        \n        description\n        image\n        thumbnail\n        customThumbnail\n        linkType\n        previewUrl\n      }\n\n      items {\n        ...Message\n      }\n    }\n  }\n": typeof types.SpaceMessageGlobalDocument;
  "\n  subscription OnSpaceMessage($space: String, $tenantId: String!) {\n    onCreateMessageBySpaceId(space: $space, tenantId: $tenantId) {\n      ...SubscriptionMessage\n    }\n  }\n": typeof types.OnSpaceMessageDocument;
  "\n  subscription OnHubMessage($chatId: String!, $tenantId: String!) {\n    onCreateHomeMessage(chatId: $chatId, tenantId: $tenantId) {\n      ...SubscriptionMessage\n    }\n  }\n": typeof types.OnHubMessageDocument;
  "\n  subscription OnRoomMessage($space: String!, $room: String!) {\n    onCreateMessageByRoom(space: $space, room: $room) {\n      ...SubscriptionMessage\n    }\n  }\n": typeof types.OnRoomMessageDocument;
  "\n query GetMessageIdFromMediaId($mediaId: String!) {\n  getMessageIdFromMediaId(mediaId: $mediaId)\n}\n": typeof types.GetMessageIdFromMediaIdDocument;
  "\n  mutation CreatePost($input: MessageInput) {\n    createMessage(input: $input) {\n      ...Message\n    }\n  }\n": typeof types.CreatePostDocument;
  "\n  mutation EditPost($input: EditMessageInput!) {\n    editAMessage(input: $input) {\n      ...Message\n    }\n  }\n": typeof types.EditPostDocument;
  "\n  mutation DeleteAMessage($messageId: String!) {\n    deleteAMessage(messageId: $messageId)\n  }\n": typeof types.DeleteAMessageDocument;
  "\n  mutation ToggleReaction($input: AddEmojiInput!) {\n    toggleReaction: addEmojis(input: $input)\n  }\n": typeof types.ToggleReactionDocument;
  "\n  query SearchMessage(\n    $space: String!\n    $user: String\n    $nextToken: String\n    $prevToken: String\n    $order: MessageOrderType\n    $messageId: String\n    $room: String\n    $receiver: String\n    $searchTerm: String\n    $fileType: String\n    $userId: String\n    $mediaType: MediaTypeEnum\n  ) {\n    listMessagesForSpace(\n      input: {\n        limit: 20\n        order: $order\n        space: $space\n        userId: $user\n        nextToken: $nextToken\n        prevToken: $prevToken\n        messageId: $messageId\n        room: $room\n        receiverId: $receiver\n        filter: {\n          searchTerm: $searchTerm\n          fileType: $fileType\n          userId: $userId\n          mediaType: $mediaType\n        }\n      }\n    ) {\n      items {\n        _id\n        content\n        createdAt\n        senderInfo {\n          _id\n          firstName\n          lastName\n          displayName\n          image\n        }\n      }\n    }\n  }\n": typeof types.SearchMessageDocument;
  "\n  fragment SubscriptionMessage on Message {\n    _id\n    space\n    content\n    plainContent\n    createdAt\n    mediaId\n    blogId\n    senderId\n    chatId\n    isPrivate\n    messageAsAdmin\n    privateMessageReceivers {\n      _id\n    }\n    senderInfo {\n      _id\n      displayName\n      firstName\n      lastName\n      isInMeet\n      image\n    }\n    receiverId\n    files {\n      ...Content\n    }\n    parentId\n    isPinned\n    totalReplies\n    links {\n      ...Content\n    }\n    spaceInfo {\n      slug\n      name\n      spaceType\n    }\n    roomInfo {\n      name\n      slug\n    }\n    meetInfo {\n      ...MeetupFragment\n    }\n    emojis {\n      ...EmojiFragment\n    }\n    channelId\n    tenantId\n    inheritance @client {\n      source\n      link\n      breadcrumb\n    }\n  }\n  fragment MessageFragment on Message {\n    _id\n    space\n    content\n    plainContent\n    createdAt\n    mediaId\n    blogId\n    senderId\n    chatId\n    isPrivate\n    messageAsAdmin\n    privateMessageReceivers{\n      _id\n    }\n    senderInfo {\n      _id\n      displayName\n      firstName\n      lastName\n      isInMeet\n      image\n    }\n    receiverId\n    receiverInfo {\n      _id\n      displayName\n      lastName\n      firstName\n    }\n    files {\n      ...Content\n    }\n    parentId\n    isPinned\n    totalReplies\n    links {\n      ...Content\n    }\n    spaceInfo {\n      slug\n      name\n      spaceType\n    }\n    roomInfo {\n      name\n      slug\n    }\n    meetInfo {\n     ...MeetupFragment\n    }\n    replySiblingParentId {\n      senderInfo {\n        displayName\n        firstName\n        lastName\n        isInMeet\n      }\n    }\n    emojis {\n      ...EmojiFragment\n    }\n    blogInfo {\n      _id\n      title\n    }\n    archiveInfo {\n      _id\n      archiveName\n    }\n    mediaInfo {\n      _id\n      name\n    }\n    chatInfo {\n      _id\n      chatUserName\n    }\n    channelId\n    tenantId\n    inheritance @client {\n      source\n      link\n      breadcrumb\n    }\n  }\n  fragment Message on Message {\n    ...MessageFragment\n    replies {\n      ...MessageFragment\n    }\n  }\n": typeof types.SubscriptionMessageFragmentDoc;
  "\n  fragment EmojiFragment on Emoji {\n    name\n    emoji\n    emojiCode\n    emojiCount\n    image\n    skinTone\n    userList {\n      userId {\n        _id\n        displayName\n        firstName\n        lastName\n      }\n    }\n  }\n": typeof types.EmojiFragmentFragmentDoc;
  "\n  fragment MeetupFragment on BasicMeetup {\n     meetId\n     startedTime\n      participants {\n        _id\n        displayName\n        firstName\n        image\n        lastName\n      }\n      description\n      name\n      meetupType\n      meetStatus\n      meetNowEndTime\n      slug\n      createdAt\n      _id\n      scheduleMeetMembers {\n          meetingJoinStatus\n        }\n        scheduleMessageSetting {\n          date\n          duration\n          time\n          durationUnit\n        }\n      isJoinable\n  }\n": typeof types.MeetupFragmentFragmentDoc;
  "\n  query User($userId: String) {\n    getUserInfo(userId: $userId) {\n      _id\n      displayName\n      email\n      firstName\n      image\n      lastName\n      role\n      location\n      description\n      timeZone\n      postCount\n      phoneNumber\n      title\n      isInMeet\n    }\n  }\n": typeof types.UserDocument;
  "\n  query IdentifyUser($input: CheckUserExistenceInput!) {\n    checkUserExistence(input: $input)\n  }\n": typeof types.IdentifyUserDocument;
  "\n  mutation UpdateUser($input: EditUser!) {\n    updateUser(input: $input)\n  }\n": typeof types.UpdateUserDocument;
  "\n  mutation CreateInvite($input: [NewInviteInput!]!) {\n    createNewInvite(input: $input)\n  }\n": typeof types.CreateInviteDocument;
  "\n mutation CreateSupervisorInvite($input: [NewInviteInput!]!) {\n  createSupervisorInvite(input: $input)\n}\n": typeof types.CreateSupervisorInviteDocument;
  "\n  mutation CreateTenantUser($input: CreateUserInput!) {\n    createNewUser(input: $input)\n  }\n": typeof types.CreateTenantUserDocument;
  "\n  query SpaceRole($spaceId: String!) {\n    getMySpaceRole(spaceId: $spaceId)\n  }\n": typeof types.SpaceRoleDocument;
  "\nmutation RemoveUsers($input: RemoveUsersInput!) {\n  removeUsers(input: $input)\n}\n": typeof types.RemoveUsersDocument;
  "\n  query UserName($userId: String) {\n    getUserInfo(userId: $userId) {\n      firstName\n      lastName\n    }\n  }\n": typeof types.UserNameDocument;
  "\n  fragment ThreadFlow on ThreadSetting {\n    email\n    feedFlow\n    notification\n  }\n\n  fragment SoundSettings on soundSetting {\n    sound {\n      _id\n      soundName\n      url\n      soundType\n    }\n    isTurnedOn\n    soundPercentage\n  }\n\n  fragment SettingAccess on SettingsAccessControlType {\n    access\n    dashboard\n    market\n    monetize\n    participant\n    profile\n    root\n    blogs\n    spaces\n  }\n  fragment SpaceAccess on SpacesAccessControlType {\n    mySpace\n    root\n    spaceHub\n    recommendedSpaces\n  }\n  fragment LibraryAccess on  LibraryAccessControlType {\n     apps\n     canSendAdminMessage\n     isDirectAdmin\n        directMessages\n        meetups {\n          call\n          meet\n          meetNow\n          meeting\n          permalink\n          root\n        }\n        participants\n        rooms\n        shelves {\n          media\n          root\n          shelves\n        }\n        shareScreen\n        whisper\n        stream {\n          comments\n          content\n          mentions\n          messages\n          root\n          savedItems\n        }\n        toolBox {\n          board\n          notes\n          posts\n          root\n          tasks\n    }\n}\n \n": typeof types.ThreadFlowFragmentDoc;
  '\n  query UserProfile {\n    getControlSetting(spaceId: "home") {\n      soundControlSettings {\n        direct_message {\n          sound {\n            url\n          }\n          isTurnedOn\n          soundPercentage\n        }\n        direct_meet {\n          sound {\n            url\n          }\n          isTurnedOn\n          soundPercentage\n        }\n        meet_now {\n          sound {\n            url\n          }\n          isTurnedOn\n          soundPercentage\n        }\n        meetings {\n          sound {\n            url\n          }\n          isTurnedOn\n          soundPercentage\n        }\n      }\n      quietHours {\n        from\n        to\n      }\n    }\n  }\n': typeof types.UserProfileDocument;
  '\n  query UserNotificationSetting {\n    getControlSetting(spaceId: "home") {\n      notificationControlSetting{\n        activityUpdates\n        systemAlerts\n        remainders\n        promotional\n      }\n      streamControlSetting {\n        streams {\n          ...ThreadFlow\n        }\n        comments {\n          ...ThreadFlow\n        }\n        meetups {\n          ...ThreadFlow\n        }\n      }\n      soundControlSettings {\n        direct_message {\n          ...SoundSettings\n        }\n        direct_meet {\n          ...SoundSettings\n        }\n        meet_now {\n          ...SoundSettings\n        }\n        meetings {\n          ...SoundSettings\n        }\n      }\n      quietHours{\n        from\n        to\n      }\n    }\n  }\n': typeof types.UserNotificationSettingDocument;
  "\n  query Ringtones {\n    getAllNotificationsSounds {\n      _id\n      soundName\n      url\n      soundType\n    }\n  }\n": typeof types.RingtonesDocument;
  "\n  mutation SetStreamFlow($input: EditAStreamControlSetting!) {\n    editAStreamControlSetting(input: $input) {\n      __typename\n    }\n  }\n": typeof types.SetStreamFlowDocument;
  "\n  mutation SetSoundSettings($input: EditASoundControlSetting) {\n    editASoundControlSetting(input: $input) {\n      __typename\n    }\n  }\n": typeof types.SetSoundSettingsDocument;
  "\n  query GetAllUsers($input: GetAllMembersOfASpaceInput!) {\n    getAllMembersOfASpace(input: $input) {\n      users {\n        member: userId {\n          _id\n          displayName\n          firstName\n          lastName\n        }\n      }\n    }\n  }\n": typeof types.GetAllUsersDocument;
  "\nquery GetAllRecentAndFavoriteUsers($limit: Int) {\n  getAllRecentAndFavoriteUsers(limit: $limit) {\n    favoriteUsers {\n      _id\n      displayName\n      email\n      firstName\n      image\n      isInMeet\n      lastName\n    }\n    recentUsers {\n      _id\n      displayName\n      email\n      firstName\n      image\n      isInMeet\n      lastName\n    }\n  }\n}\n": typeof types.GetAllRecentAndFavoriteUsersDocument;
  "\nquery ListRecentContacts($input: RecentContactsInput!) {\n  listRecentContacts(input: $input) {\n    nextToken\n    items {\n      messageType\n      createdAt\n      senderInfo {\n        _id\n        displayName\n        firstName\n        lastName\n        image\n      }\n      spaceInfo {\n        _id\n        slug\n      }\n      chatInfo {\n        _id\n      }\n      meetInfo {\n        _id\n        meetId\n        meetupType\n      }\n      roomInfo {\n        _id\n        slug\n      }\n      space\n    }\n  }\n}\n": typeof types.ListRecentContactsDocument;
  "query GetMyAccessInfoGlobal($input: GetMyAccessInfoInput!) {\n  getMyAccessInfoGlobal(input: $input) {\n    entityAccess {\n      library {\n        ...LibraryAccess\n      }\n      settings {\n        ...SettingAccess\n      }\n      spaces {\n        ...SpaceAccess\n      }\n    }\n    tenantAccess {\n      hubAccess {\n        library {\n          ...LibraryAccess\n        }\n        settings {\n          ...SettingAccess\n        }\n        spaces {\n          ...SpaceAccess\n        }\n      }\n      tenantSites\n    }\n  }\n}": typeof types.GetMyAccessInfoGlobalDocument;
  "query GetARoleAccessInfoGlobal($input: GetARoleAccessInput!) {\n  getARoleAccessInfoGlobal(input: $input) {\n    entityAccess {\n      library {\n        ...LibraryAccess\n      }\n      settings {\n        ...SettingAccess\n      }\n      spaces {\n        ...SpaceAccess\n      }\n    }\n    tenantAccess {\n      hubAccess {\n        library {\n          ...LibraryAccess\n        }\n        settings {\n          ...SettingAccess\n        }\n        spaces {\n          ...SpaceAccess\n        }\n      }\n      tenantSites\n    }\n  }\n}": typeof types.GetARoleAccessInfoGlobalDocument;
  "mutation UpdateRoleAccessInfo($input: UpdateRoleAccessInput!) {\n  updateRoleAccessInfo(input: $input) {\n    entityAccess {\n      library {\n        ...LibraryAccess\n      }\n      settings {\n        ...SettingAccess\n      }\n      spaces {\n        ...SpaceAccess\n      }\n    }\n    tenantAccess {\n      hubAccess {\n        library {\n          ...LibraryAccess\n        }\n        settings {\n          ...SettingAccess\n        }\n        spaces {\n          ...SpaceAccess\n        }\n      }\n      tenantSites\n    }\n  }\n}": typeof types.UpdateRoleAccessInfoDocument;
  "query GetRoleList($input: GetMyAccessInfoInput!) {\n  getRoleList(input: $input)\n}": typeof types.GetRoleListDocument;
  "query GetAllSupervisors($input: GetAllSupervisor!) {\n  getAllSupervisors(input: $input) {\n    total\n    users {\n      _id\n      displayName\n      email\n      firstName\n      image\n      isSupervisor\n      lastName\n      phoneNumber\n      role\n    }\n  }\n}": typeof types.GetAllSupervisorsDocument;
  "query GetAdminRoleSettings($input: GetAdminRoleSettings!) {\n  getAdminRoleSettings(input: $input) {\n    alias\n    profilePicture\n  }\n}": typeof types.GetAdminRoleSettingsDocument;
  "mutation UpdateAdminSettings($input: UpdateAdminSettings!) {\n  updateAdminSettings(input: $input) {\n    alias\n    profilePicture\n  }\n}": typeof types.UpdateAdminSettingsDocument;
};
const documents: Documents = {
  "\n  query GetSpaceAlbum($spaceId: ID!) {\n    getSpaceAlbum(spaceId: $spaceId) {\n      spaceId\n      tenantId\n      photoCount\n      photos {\n        _id\n        spaceId\n        tenantId\n        url\n        blurhash\n        mediaType\n        videoLinkUrl\n        caption\n        uploadedBy\n        uploadedAt\n        status\n      }\n    }\n  }\n":
    types.GetSpaceAlbumDocument,
  "\n  mutation AddPhotosToAlbum($spaceId: ID!, $tenantId: ID!, $photos: [PhotoInput!]!) {\n    addPhotosToAlbum(spaceId: $spaceId, tenantId: $tenantId, photos: $photos) {\n      _id\n      spaceId\n      tenantId\n      url\n      blurhash\n      caption\n      uploadedBy\n      uploadedAt\n      status\n    }\n  }\n":
    types.AddPhotosToAlbumDocument,
  "\n  mutation DeletePhoto($photoId: ID!) {\n    deletePhoto(photoId: $photoId)\n  }\n":
    types.DeletePhotoDocument,
  "\n  mutation AddPhotosToGallery($galleryId: ID!, $spaceId: ID!, $tenantId: ID!, $photos: [PhotoInput!]!) {\n    addPhotosToGallery(galleryId: $galleryId, spaceId: $spaceId, tenantId: $tenantId, photos: $photos) {\n      _id\n      spaceId\n      tenantId\n      url\n      blurhash\n      caption\n      uploadedBy\n      uploadedAt\n      status\n    }\n  }\n":
    types.AddPhotosToGalleryDocument,
  "\n  mutation AddGalleryPhotoToAlbum($photoId: ID!, $spaceId: ID!, $tenantId: ID!) {\n    addGalleryPhotoToAlbum(photoId: $photoId, spaceId: $spaceId, tenantId: $tenantId) {\n      _id\n      spaceId\n      tenantId\n      url\n      blurhash\n      caption\n      uploadedBy\n      uploadedAt\n      status\n    }\n  }\n":
    types.AddGalleryPhotoToAlbumDocument,
  "\n  mutation AddAlbumPhotoToGallery($photoId: ID!, $galleryId: ID!) {\n    addAlbumPhotoToGallery(photoId: $photoId, galleryId: $galleryId) {\n      _id\n      spaceId\n      tenantId\n      url\n      blurhash\n      caption\n      uploadedBy\n      uploadedAt\n      status\n    }\n  }\n":
    types.AddAlbumPhotoToGalleryDocument,
  "\n  mutation CreateGallery(\n    $spaceId: ID!\n    $tenantId: ID!\n    $name: String!\n    $description: String\n    $coverPhotoId: ID\n  ) {\n    createGallery(\n      spaceId: $spaceId\n      tenantId: $tenantId\n      name: $name\n      description: $description\n      coverPhotoId: $coverPhotoId\n    ) {\n      _id\n      spaceId\n      tenantId\n      name\n      description\n      coverPhotoId\n      photoCount\n      photos {\n        _id\n        spaceId\n        tenantId\n        url\n        blurhash\n        mediaType\n        videoLinkUrl\n        caption\n        uploadedBy\n        uploadedAt\n        status\n      }\n      isPublished\n      createdBy\n      createdAt\n      updatedAt\n    }\n  }\n":
    types.CreateGalleryDocument,
  "\n  mutation DeleteGallery($galleryId: ID!) {\n    deleteGallery(galleryId: $galleryId)\n  }\n":
    types.DeleteGalleryDocument,
  "\n  mutation UpdatePhoto($photoId: ID!, $input: UpdatePhotoInput!) {\n    updatePhoto(photoId: $photoId, input: $input) {\n      _id\n      url\n      caption\n      description\n      tags\n      status\n    }\n  }\n":
    types.UpdatePhotoDocument,
  "\n  mutation RecordGalleryView($input: RecordGalleryViewInput!) {\n    recordGalleryView(input: $input) {\n      galleryId\n      sourceType\n      viewedAt\n    }\n  }\n":
    types.RecordGalleryViewDocument,
  "\n  query GetGalleryViews($galleryId: ID!) {\n    getGalleryViews(galleryId: $galleryId) {\n      galleryId\n      userId\n      sourceType\n      ref\n      viewedAt\n    }\n  }\n":
    types.GetGalleryViewsDocument,
  "\n  mutation PublishGallery($galleryId: ID!, $isPublished: Boolean!) {\n    publishGallery(galleryId: $galleryId, isPublished: $isPublished) {\n      _id\n      name\n      isPublished\n      updatedAt\n    }\n  }\n":
    types.PublishGalleryDocument,
  "\n  query Breadcrumb($space: String!, $room: String, $meetup: ID, $bRoom: ID, $chatId: String) {\n    getBreadCrumb(\n      input: { space: $space, room: $room, meetUp: $meetup, bRoom: $bRoom, chatId: $chatId }\n    ) {\n      space {\n        name\n        slug\n        spaceType\n      }\n      room {\n        name\n        slug\n      }\n      meetup {\n        slug\n        name\n      }\n      bRoom {\n        slug\n        name\n      }\n      chatUserName\n    }\n  }\n":
    types.BreadcrumbDocument,
  "\n  fragment Application on Application {\n    _id\n    slug\n    name\n    description\n    logo\n  }\n  fragment ApplicationSetting on ApplicationSetting {\n    _id\n    appId {\n      ...Application\n    }\n    isTurnedOn\n    installedAt\n  }\n":
    types.ApplicationFragmentDoc,
  "\n  query InstalledApps($input: ApplicationSettingInput!) {\n    getAllInstalledApps(input: $input) {\n      ...ApplicationSetting\n    }\n  }\n":
    types.InstalledAppsDocument,
  "\n  query RecommendedApps($input: ApplicationSettingInput!) {\n    getAllRecommendedApps(input: $input) {\n      ...ApplicationSetting\n    }\n  }\n":
    types.RecommendedAppsDocument,
  "\n  query AppDetails($slug: String!) {\n    getApplicationBySlugForAdmin(slug: $slug) {\n      ...Application\n    }\n  }\n":
    types.AppDetailsDocument,
  "\n  query AppSettingId($input: GetApplicationSettingIdInput!) {\n    getApplicationSettingId(input: $input)\n  }\n":
    types.AppSettingIdDocument,
  "\n  mutation UpdateAnApplicationSettingForUser($input: EditApplicationSetting!) {\n    updateAnApplicationSettingForUser(input: $input) {\n      ...ApplicationSetting\n    }\n  }\n":
    types.UpdateAnApplicationSettingForUserDocument,
  "\n  mutation DeleteAnApplicationForUser($appSettingId: String!) {\n    deleteAnApplicationForUser(appSettingId: $appSettingId)\n  }\n":
    types.DeleteAnApplicationForUserDocument,
  "\n  fragment Blog on SpaceBlog {\n    _id\n    title\n    body\n    draftBody\n    description\n    createdAt\n    updatedAt\n    coverImage\n    customThumbnail\n    averageRatings\n    ratingsCount\n    totalRatings\n    myRating\n    type\n    commentCounts\n\t\tviewCounts\n    isPublished\n    publishDate\n    commentCounts\n\t\tviewCounts\n    publishDate\n    author {\n      _id\n      firstName\n      lastName\n      displayName\n    }\n    spaceId {\n      name\n      name\n      slug\n      spaceType\n    }\n  }\n":
    types.BlogFragmentDoc,
  "\n  mutation CreateBlog($input: CreateNewSpaceBlog!) {\n    createNewSpaceBlog(input: $input) {\n      ...Blog\n    }\n  }\n":
    types.CreateBlogDocument,
  "\n  mutation EditBlog($input: EditSpaceBlog!) {\n    editASpaceBlog(input: $input) {\n      ...Blog\n    }\n  }\n":
    types.EditBlogDocument,
  "\n  mutation DeleteBlog($input: GetASpaceBlogById!) {\n    deleteSpaceBlog(input: $input)\n  }\n":
    types.DeleteBlogDocument,
  "\n  query Blogs($input: GetAllSpaceBlogInput!) {\n    getAllSpaceBlogs(input: $input) {\n      blogs {\n        ...Blog\n      }\n      total\n    }\n  }\n":
    types.BlogsDocument,
  "\n  query GetASpaceBlogById($input: GetASpaceBlogById!) {\n    getASpaceBlogById(input: $input) {\n      ...Blog\n    }\n  }\n":
    types.GetASpaceBlogByIdDocument,
  "\n  query BlogMeta($input: GetASpaceBlogById!) {\n    getASpaceBlogById(input: $input) {\n      title\n    }\n  }\n":
    types.BlogMetaDocument,
  "\n  query GetAllPopularBlogs($input: GetSpaceInput!) {\n    getAllPopularBlogs(input: $input) {\n      blogs {\n        ...Blog\n        approveStatus {\n          publishedAt\n        }\n      }\n    }\n  }\n":
    types.GetAllPopularBlogsDocument,
  "\n  query GetAllFeaturedBlogs($input: GetSpaceInput!) {\n    getAllFeaturedBlogs(input: $input) {\n      blogs {\n        ...Blog\n        approveStatus {\n          publishedAt\n        }\n      }\n    }\n  }\n":
    types.GetAllFeaturedBlogsDocument,
  "\n  query GetAllRecentBlogs($input: GetSpaceInput!) {\n    getAllRecentBlogs(input: $input) {\n      blogs {\n        ...Blog\n        approveStatus {\n          publishedAt\n        }\n      }\n    }\n  }\n":
    types.GetAllRecentBlogsDocument,
  "\n  query SpaceForBlogHub($input: SpacesWithPublishedBlogsInput!) {\n    getSpacesWithPublishedBlogs(input: $input) {\n      _id\n      name\n      slug\n      blogsCount\n    }\n  }\n":
    types.SpaceForBlogHubDocument,
  "\n  query BlogForApproval($input: GetAllSubmittedToHubBlogInput!) {\n    getAllSubmittedBlogsToHub(input: $input) {\n      blogs {\n        ...Blog\n        approveStatus {\n          currentStatus\n        }\n        contextId\n      }\n      total\n    }\n  }\n":
    types.BlogForApprovalDocument,
  "\n  query BlogForm($input: GetASpaceBlogById!) {\n    getASpaceBlogById(input: $input) {\n      _id\n      title\n      draftBody\n      description\n      blogAccess\n      accessStatus\n      keywords\n      customThumbnail\n      coverImage\n      publishDate\n      approveStatus {\n        submittedAt\n        publishedAt\n        currentStatus\n        approvedAt\n      }\n      author {\n        _id\n        firstName\n        lastName\n        displayName\n      }\n    }\n  }\n":
    types.BlogFormDocument,
  "\n  mutation ApproveBlogForHub($input: ApproveBlogForHub!) {\n    approveBlogForHub(input: $input)\n  }\n":
    types.ApproveBlogForHubDocument,
  "\n  mutation PublishBlogForHub($input: ApproveBlogForHub!) {\n    publishBlogForHub(input: $input)\n  }\n":
    types.PublishBlogForHubDocument,
  "\n  query BlogStatus($input: GetAllSpaceBlogInput!) {\n    getBlogStatusInfo(input: $input) {\n      draftCount\n      publishedCount\n      scheduleCount\n    }\n  }\n":
    types.BlogStatusDocument,
  "\n  fragment DMEmojiUpdate on Message {\n    emojis {\n      name\n      emoji\n      emojiCode\n      emojiCount\n      image\n      skinTone\n      userList {\n        userId {\n          _id\n          displayName\n          firstName\n          lastName\n        }\n      }\n    }\n  }\n":
    types.DmEmojiUpdateFragmentDoc,
  "\n  fragment EmojiUpdate on Message {\n    emojis {\n      name\n      emoji\n      emojiCode\n      emojiCount\n      image\n      skinTone\n      userList {\n        userId {\n          _id\n          displayName\n          firstName\n          lastName\n        }\n      }\n    }\n  }\n":
    types.EmojiUpdateFragmentDoc,
  "\n  query GetSpaceChannels($spaceId: ID!, $tenantId: ID!) {\n    getSpaceChannels(spaceId: $spaceId, tenantId: $tenantId) {\n      _id\n      spaceId\n      tenantId\n      name\n      slug\n      description\n      createdBy\n      createdAt\n      updatedAt\n    }\n  }\n":
    types.GetSpaceChannelsDocument,
  "\n  mutation CreateChannel($input: CreateChannelInput!) {\n    createChannel(input: $input) {\n      _id\n      spaceId\n      tenantId\n      name\n      slug\n      description\n      createdBy\n      createdAt\n      updatedAt\n    }\n  }\n":
    types.CreateChannelDocument,
  "\n  mutation UpdateChannel($channelId: ID!, $input: UpdateChannelInput!) {\n    updateChannel(channelId: $channelId, input: $input) {\n      _id\n      name\n      slug\n      description\n      updatedAt\n    }\n  }\n":
    types.UpdateChannelDocument,
  "\n  mutation DeleteChannel($channelId: ID!) {\n    deleteChannel(channelId: $channelId)\n  }\n":
    types.DeleteChannelDocument,
  "\n  query GetAllGroupsForATenant {\n  getAllGroupsForATenant {\n    _id\n    description\n    groupName \n    itemCount\n    items\n    liveFilters\n    slug\n    dynamicFilter {\n      dynamicFilterClient\n      dynamicFilterServer\n    }\n  }\n}\n":
    types.GetAllGroupsForATenantDocument,
  "\n  query GetAllGroupsForASpace($input: GetAllGroupsForASpaceInput!) {\n  getAllGroupsForASpace(input: $input) {\n    _id\n    description\n    groupName\n    items\n    itemCount\n    liveFilters\n    slug\n    dynamicFilter {\n      dynamicFilterClient\n      dynamicFilterServer\n    }\n  }\n}\n":
    types.GetAllGroupsForASpaceDocument,
  "\n  mutation CreateNewGroup($input: GroupInput!) {\n  createNewGroup(input: $input) {\n    _id\n    description\n    groupName\n    itemCount\n    items\n    liveFilters\n    slug\n    dynamicFilter {\n      dynamicFilterClient\n      dynamicFilterServer\n    }\n  }\n}\n":
    types.CreateNewGroupDocument,
  "\n  mutation AddOrRemoveItemsOnGroups($input: AddOrRemoveItemsOnAGroupInput!) {\n  addOrRemoveItemsOnGroups(input: $input) {\n    _id\n    groupName\n    itemCount\n    items\n    slug\n  }\n}\n":
    types.AddOrRemoveItemsOnGroupsDocument,
  "\n mutation UpdateAGroup($input: EditGroup!) {\n  updateAGroup(input: $input) {\n    _id\n    description\n    groupName\n    items\n    itemCount\n    liveFilters\n    slug\n    dynamicFilter {\n      dynamicFilterClient\n      dynamicFilterServer\n    }\n  }\n}\n":
    types.UpdateAGroupDocument,
  "\n mutation DeleteAGroup($input: GroupItemsInput!) {\n  deleteAGroup(input: $input)\n}\n":
    types.DeleteAGroupDocument,
  "\n query ViewItemsInAUserGroup($input: ViewGroupItemsInput!) {\n  viewItemsInAUserGroup(input: $input) {\n    users {\n      _id\n      createdAt\n      displayName\n      email\n      firstName\n      image\n      lastName\n      location\n      phoneNumber\n      role\n    }\n    total\n    dynamicFilterServer\n    dynamicFilterClient\n  }\n}\n":
    types.ViewItemsInAUserGroupDocument,
  "\n  query GroupMembers($input: ViewGroupItemsInput!) {\n    viewItemsInAUserGroup(input: $input) {\n      users {\n        _id\n        createdAt\n        displayName\n        email\n        firstName\n        image\n        lastName\n        location\n        phoneNumber\n        role\n      }\n      total\n    }\n  }\n":
    types.GroupMembersDocument,
  "\n  query GetAdminId($input: AdminChatReferenceContext!) {\n    getAdminChatReference(input: $input)\n  }\n":
    types.GetAdminIdDocument,
  "\n  mutation JoinSpaceRequest($input: RequestAccessInput!) {\n    requestSpaceAccess(input: $input)\n  }\n":
    types.JoinSpaceRequestDocument,
  "\n  mutation AcceptRequestAccess($inviteId: String!) {\n    acceptRequestAccess(inviteId: $inviteId)\n  }\n":
    types.AcceptRequestAccessDocument,
  "\n  mutation CancelRequestSpaceAccess($inviteId: String!) {\n    cancelRequestSpaceAccess(inviteId: $inviteId)\n  }\n":
    types.CancelRequestSpaceAccessDocument,
  "\n  query GetAllFavoriteEntities($input: GetSpaceInput!) {\n    getAllFavoriteEntities(input: $input) {\n      entities {\n        _id\n        name\n        slug\n        entityType\n        spaceType\n        image {\n          hash\n          url\n        }\n        memberCount\n        room {\n          slug\n          name\n          _id\n        }\n        space {\n          _id\n          slug\n          name\n          description\n        }\n      }\n      total\n    }\n  }\n":
    types.GetAllFavoriteEntitiesDocument,
  "\n  mutation ToggleFavourite($input: AddToFavoriteListInput!) {\n    addOrRemoveAnEntityToFavoriteList(input: $input) {\n      entities {\n        _id\n      }\n    }\n  }\n":
    types.ToggleFavouriteDocument,
  "\n  query GetFavouriteStatus($input: SpaceHubSettingInput!) {\n    checkIfItemAddedToFavoriteList(input: $input)\n  }\n":
    types.GetFavouriteStatusDocument,
  "\n  fragment UserBasic on UserProfile {\n    _id\n    displayName\n    firstName\n    email\n    lastName\n    role\n  }\n":
    types.UserBasicFragmentDoc,
  "\n  query GetUserAndGroupData($input: MentionListFilter!) {\n    getUserAndGroupData(input: $input) {\n      _id\n      isGroup\n      name\n      firstName\n      lastName\n    }\n  }\n":
    types.GetUserAndGroupDataDocument,
  "\n  fragment Content on MediaDataType {\n    _id\n    name\n    url\n    image\n    downloadUrl\n    loading\n    type\n    mediaType\n    previewUrl\n    size\n    thumbnail\n    linkMetaData {\n      canEmbed\n      platform {\n        name\n        favicon\n      }\n    }\n  }\n":
    types.ContentFragmentDoc,
  "\n  query Contents(\n    $limit: Int!\n    $space: String!\n    $room: String\n    $nextToken: String\n    $sortBy: FileBundleSortEnum\n    $mediaType: MediaTypeEnum\n    $searchTerm: String\n    $fileType: String\n    $userId: String\n    $chatId: String\n    $meetId: String\n  ) {\n    listUserFileBundle(\n      input: {\n        limit: $limit\n        space: $space\n        room: $room\n        chatId: $chatId\n        meetId: $meetId\n        filter: {\n          mediaType: $mediaType\n          searchTerm: $searchTerm\n          fileType: $fileType\n          userId: $userId\n        }\n        sortBy: $sortBy\n        nextToken: $nextToken\n      }\n    ) {\n      mediaData {\n        ...Content\n        type\n        location\n        size\n        customThumbnail\n        linkType\n          blogId\n        spaceInfo {\n          name\n          slug\n          spaceType\n          _id\n        }\n        roomInfo {\n          name\n          slug\n          _id\n        }\n        senderInfo {\n          image\n          displayName\n          firstName\n          lastName\n          _id\n        }\n        previewUrl\n        createdAt\n        modifiedAt\n      }\n      nextToken\n    }\n  }\n":
    types.ContentsDocument,
  "\n  subscription OnThumbnailUploadConfirmed($id: ID!) {\n    onThumbnailUploadConfirmed(_id: $id) {\n      _id\n      name\n      url\n      image\n      thumbnail\n      downloadUrl\n      loading\n      type\n      mediaType\n    }\n  }\n":
    types.OnThumbnailUploadConfirmedDocument,
  "\n  query GetContent($mediaId: String!) {\n    getAMediaData(mediaId: $mediaId) {\n      ...Content\n    }\n  }\n":
    types.GetContentDocument,
  "\n  fragment Chat on ChatInfo {\n    chatUserName\n    chatLogo\n    userList {\n      _id\n      displayName\n      email\n    }\n  }\n  fragment Conversation on ChatData {\n    _id\n    chatId\n    senderId\n    chatInfo {\n      ...Chat\n    }\n    plainContent\n    createdAt\n  }\n":
    types.ChatFragmentDoc,
  "\n  fragment SubscriptionDirectMessage on Message {\n    _id\n    content\n    createdAt\n    plainContent\n    files {\n      ...Content\n    }\n    links {\n      ...Content\n    }\n    emojis {\n      ...EmojiFragment\n    }\n    senderId\n    senderInfo {\n      _id\n      displayName\n      lastName\n      firstName\n      image\n    }\n    inviteInfo {\n      status\n      inviteType\n    }\n    tenantId\n    parentId\n    totalReplies\n    chatId\n    adminSenderInfo {\n      _id\n      displayName\n      lastName\n      firstName\n      image\n    }\n    meetInfo {\n      ...MeetupFragment\n    }\n    inheritance @client {\n      source\n      link\n      breadcrumb\n    }\n  }\n  fragment DirectMessageFragment on Message {\n    _id\n    content\n    createdAt\n    plainContent\n    files {\n      ...Content\n    }\n    links {\n      ...Content\n    }\n    meetInfo {\n      ...MeetupFragment\n    }\n    replySiblingParentId {\n      senderInfo {\n        displayName\n        lastName\n        firstName\n      }\n    }\n    emojis {\n      ...EmojiFragment\n    }\n    senderId\n    senderInfo {\n      _id\n      displayName\n      lastName\n      firstName\n      image\n    }\n    inviteInfo {\n      status\n      inviteType\n    }\n    tenantId\n    parentId\n    totalReplies\n    chatId\n    chatInfo {\n      ...Chat\n    }\n    adminSenderInfo {\n      _id\n      displayName\n      lastName\n      firstName\n      image\n    }\n    inheritance @client {\n      source\n      link\n      breadcrumb\n    }\n  }\n  fragment DirectMessage on Message {\n    ...DirectMessageFragment\n    replies {\n      ...DirectMessageFragment\n    }\n  }\n":
    types.SubscriptionDirectMessageFragmentDoc,
  "\n  query DirectConversations($input: ChatUsersQueryInput!) {\n    listChatData(input: $input) {\n      nextToken\n      participants {\n        ...Conversation\n      }\n    }\n  }\n":
    types.DirectConversationsDocument,
  "\n  subscription OnCreateDirectMessages(\n    $tenantId: String!\n    $receiverId: String!\n  ) {\n    onCreateDirectMessages(tenantId: $tenantId, receiverId: $receiverId) {\n      ...Conversation\n    }\n  }\n":
    types.OnCreateDirectMessagesDocument,
  "\n  query AdminMessage(\n    $nextToken: String\n    $prevToken: String\n    $order: MessageOrderType\n    $space: String!\n    $room: String\n    $chatId: String\n    $parentId: String\n    $filter: AdminMessageFilter\n  ) {\n    listAdminMessages(\n      input: {\n        adminMessageFilter: $filter\n        spaceMessageInput: {\n          limit: 20\n          order: $order\n          space: $space\n          room: $room\n          nextToken: $nextToken\n          prevToken: $prevToken\n          chatId: $chatId\n          parentId: $parentId\n        }\n      }\n    ) {\n      isFirstPage\n      chatId\n      nextToken\n      prevToken\n      items {\n        ...DirectMessage\n      }\n    }\n  }\n":
    types.AdminMessageDocument,
  "\n  query DirectMessage(\n    $nextToken: String\n    $prevToken: String\n    $order: MessageOrderType\n    $space: String!\n    $room: String\n    $chatId: String\n    $messageId: String\n    $mediaId: String\n    $parentId: String\n    $blogId: String\n    $isAdminList: Boolean\n  ) {\n    listDirectMessagesForAUser(\n      input: {\n        limit: 20\n        order: $order\n        space: $space\n        nextToken: $nextToken\n        prevToken: $prevToken\n        messageId: $messageId\n        room: $room\n        chatId: $chatId\n        mediaId: $mediaId\n        parentId: $parentId\n        blogId: $blogId\n        isAdminList: $isAdminList\n      }\n    ) {\n      isFirstPage\n      chatId\n      nextToken\n      prevToken\n      items {\n        ...DirectMessage\n      }\n    }\n  }\n":
    types.DirectMessageDocument,
  "\n  mutation PostDirectMessage($input: MessageInput) {\n    createDirectMessage(input: $input) {\n      ...DirectMessage\n    }\n  }\n":
    types.PostDirectMessageDocument,
  "\n  subscription OnDirectMessage($tenantId: String!, $chatId: String!) {\n    onUserMessageCreatedByParticipant(tenantId: $tenantId, chatId: $chatId) {\n      ...SubscriptionDirectMessage\n    }\n  }\n":
    types.OnDirectMessageDocument,
  "\n  query ChatDetails($chatId: String!) {\n    getAChatInfo(chatId: $chatId) {\n      ...Chat\n    }\n  }\n":
    types.ChatDetailsDocument,
  "\n  query ChatUsers($chatId: String!) {\n    getAChatInfo(chatId: $chatId) {\n      userList {\n        _id\n        firstName\n        lastName\n        email\n        displayName\n      }\n    }\n  }\n":
    types.ChatUsersDocument,
  "\n  mutation StartChat($input: CreateNewChatInput!) {\n    createNewChat(input: $input)\n  }\n":
    types.StartChatDocument,
  "\n  query CheckConversationStatus($userIds: [String!]!) {\n    checkExistenceOfAChat(userIds: $userIds)\n  }\n":
    types.CheckConversationStatusDocument,
  "\n  fragment SimpleEvent on SimpleSpaceEvent {\n    _id\n    name\n    description\n    duration\n    createdBy\n    createdAtDateType\n    createdAtStringType\n    spaceId\n    configJson\n    tickets {\n      _id\n      name\n      price\n      quantity\n      meetups\n      rooms\n    }\n  }\n":
    types.SimpleEventFragmentDoc,
  "\n  fragment SpaceEvent on SpaceEvent {\n    _id\n    name\n    description\n    duration\n    createdBy\n    createdAtDateType\n    createdAtStringType\n    spaceId\n    slug\n    configJson\n    shopCampaignIds\n    shopDataJson\n    attendeeCount\n    totalDonations\n    tickets {\n      _id\n      name\n      price\n      quantity\n      meetups\n      rooms {\n        _id\n        name\n      }\n    }\n  }\n":
    types.SpaceEventFragmentDoc,
  "\n  query GetASpaceEvent($spaceEventId: ID!) {\n    getASpaceEvent(spaceEventId: $spaceEventId) {\n      ...SpaceEvent\n    }\n  }\n  \n":
    types.GetASpaceEventDocument,
  "\n  query GetAllSpaceEventsForASpace($spaceId: ID!) {\n    getAllSpaceEventsForASpace(spaceId: $spaceId) {\n      ...SimpleEvent\n    }\n  }\n  \n":
    types.GetAllSpaceEventsForASpaceDocument,
  "\n  query GetMySpaceEvents {\n    getMySpaceEvents {\n      ...SimpleEvent\n    }\n  }\n  \n":
    types.GetMySpaceEventsDocument,
  "\n  query GetAllSpaceEventSuggestions {\n    getAllSpaceEventSuggestions {\n      ...SimpleEvent\n    }\n  }\n  \n":
    types.GetAllSpaceEventSuggestionsDocument,
  "\n  query GetSpaceEventBySlug($spaceSlug: String!) {\n    getSpaceEventBySlug(spaceSlug: $spaceSlug) {\n      ...SpaceEvent\n    }\n  }\n  \n":
    types.GetSpaceEventBySlugDocument,
  "\n  query GetASpaceEventGlobal($spaceEventId: ID!) {\n    getASpaceEventGlobal(spaceEventId: $spaceEventId) {\n      ...SpaceEvent\n    }\n  }\n  \n":
    types.GetASpaceEventGlobalDocument,
  "\n  query GetSpaceEventBySlugGlobal($spaceSlug: String!) {\n    getSpaceEventBySlugGlobal(spaceSlug: $spaceSlug) {\n      ...SpaceEvent\n    }\n  }\n  \n":
    types.GetSpaceEventBySlugGlobalDocument,
  "\n  fragment SpaceEventCompat on SpaceEvent {\n    _id\n    name\n    description\n    duration\n    createdBy\n    createdAtDateType\n    createdAtStringType\n    spaceId\n    slug\n    configJson\n    tickets {\n      _id\n      name\n      price\n      quantity\n      meetups\n      rooms {\n        _id\n        name\n      }\n    }\n  }\n":
    types.SpaceEventCompatFragmentDoc,
  "\n  query GetASpaceEventGlobalCompat($spaceEventId: ID!) {\n    getASpaceEventGlobal(spaceEventId: $spaceEventId) {\n      ...SpaceEventCompat\n    }\n  }\n  \n":
    types.GetASpaceEventGlobalCompatDocument,
  "\n  query GetSpaceEventBySlugGlobalCompat($spaceSlug: String!) {\n    getSpaceEventBySlugGlobal(spaceSlug: $spaceSlug) {\n      ...SpaceEventCompat\n    }\n  }\n  \n":
    types.GetSpaceEventBySlugGlobalCompatDocument,
  "\n  query GetEventRegistrationsGlobal($eventId: ID!) {\n    getEventRegistrationsGlobal(eventId: $eventId) {\n      _id\n      eventId\n      name\n      email\n      ticketType\n      paymentIntentId\n      formData\n      status\n      registeredDate\n    }\n  }\n":
    types.GetEventRegistrationsGlobalDocument,
  "\n  query GetEventDonationsGlobal($eventId: ID!) {\n    getEventDonationsGlobal(eventId: $eventId) {\n      _id\n      eventId\n      name\n      amount\n      message\n      paymentIntentId\n      date\n    }\n  }\n":
    types.GetEventDonationsGlobalDocument,
  "\n  mutation RegisterForEventGlobal($input: EventRegistrationInput!) {\n    registerForEventGlobal(input: $input) {\n      _id\n      eventId\n      name\n      email\n      ticketType\n      paymentIntentId\n      formData\n      status\n      registeredDate\n    }\n  }\n":
    types.RegisterForEventGlobalDocument,
  "\n  mutation DonateToEventGlobal($input: EventDonationInput!) {\n    donateToEventGlobal(input: $input) {\n      _id\n      eventId\n      name\n      amount\n      message\n      paymentIntentId\n      date\n    }\n  }\n":
    types.DonateToEventGlobalDocument,
  "\n  mutation EditASpaceEvent($input: EditSpaceEvent!) {\n    editASpaceEvent(input: $input) {\n      ...SimpleEvent\n    }\n  }\n  \n":
    types.EditASpaceEventDocument,
  "\n  mutation DeleteSpaceEvent($spaceEventId: ID!) {\n    deleteSpaceEvent(spaceEventId: $spaceEventId)\n  }\n":
    types.DeleteSpaceEventDocument,
  "\n  mutation CreatePaymentIntent($input: CreatePaymentIntentInput!) {\n    createPaymentIntent(input: $input) {\n      clientSecret\n      paymentIntentId\n    }\n  }\n":
    types.CreatePaymentIntentDocument,
  "\n  mutation ConfirmEventAccessGlobal($input: ConfirmEventAccessInput!) {\n    confirmEventAccessGlobal(input: $input) {\n      granted\n      ticketCode\n      eventId\n      type\n      status\n    }\n  }\n":
    types.ConfirmEventAccessGlobalDocument,
  "\n  mutation RegisterForEvent($input: EventRegistrationInput!) {\n    registerForEvent(input: $input) {\n      _id\n      eventId\n      name\n      email\n      ticketType\n      paymentIntentId\n      formData\n      status\n      registeredDate\n    }\n  }\n":
    types.RegisterForEventDocument,
  "\n  mutation DonateToEvent($input: EventDonationInput!) {\n    donateToEvent(input: $input) {\n      _id\n      eventId\n      name\n      amount\n      message\n      paymentIntentId\n      date\n    }\n  }\n":
    types.DonateToEventDocument,
  "\n  query GetEventRegistrations($eventId: ID!) {\n    getEventRegistrations(eventId: $eventId) {\n      _id\n      eventId\n      name\n      email\n      ticketType\n      paymentIntentId\n      formData\n      status\n      registeredDate\n    }\n  }\n":
    types.GetEventRegistrationsDocument,
  "\n  query GetEventDonations($eventId: ID!) {\n    getEventDonations(eventId: $eventId) {\n      _id\n      eventId\n      name\n      amount\n      message\n      paymentIntentId\n      date\n    }\n  }\n":
    types.GetEventDonationsDocument,
  "\n  fragment RSVPFormFields on RSVPForm {\n    _id\n    spaceId\n    createdBy\n    title\n    description\n    targetType\n    targetId\n    targetLabel\n    targetDate\n    visibility\n    access\n    status\n    pinned\n    responseCount\n    createdAt\n    updatedAt\n  }\n":
    types.RsvpFormFieldsFragmentDoc,
  "\n  fragment RSVPResponseFields on EventRSVP {\n    _id\n    formId\n    userId\n    name\n    status\n    updatedAt\n  }\n":
    types.RsvpResponseFieldsFragmentDoc,
  "\n  query GetRSVPForms($spaceId: ID!, $status: RSVPFormStatus) {\n    getRSVPForms(spaceId: $spaceId, status: $status) {\n      ...RSVPFormFields\n    }\n  }\n  \n":
    types.GetRsvpFormsDocument,
  "\n  query GetRSVPForm($formId: ID!) {\n    getRSVPForm(formId: $formId) {\n      ...RSVPFormFields\n    }\n  }\n  \n":
    types.GetRsvpFormDocument,
  "\n  query GetEventRSVPs($formId: ID!) {\n    getEventRSVPs(formId: $formId) {\n      ...RSVPResponseFields\n    }\n  }\n  \n":
    types.GetEventRsvPsDocument,
  "\n  mutation CreateRSVPForm($input: CreateRSVPFormInput!) {\n    createRSVPForm(input: $input) {\n      ...RSVPFormFields\n    }\n  }\n  \n":
    types.CreateRsvpFormDocument,
  "\n  mutation UpdateRSVPForm($input: UpdateRSVPFormInput!) {\n    updateRSVPForm(input: $input) {\n      ...RSVPFormFields\n    }\n  }\n  \n":
    types.UpdateRsvpFormDocument,
  "\n  mutation DeleteRSVPForm($formId: ID!) {\n    deleteRSVPForm(formId: $formId)\n  }\n":
    types.DeleteRsvpFormDocument,
  "\n  mutation UpdateEventRSVP($input: EventRSVPInput!) {\n    updateEventRSVP(input: $input) {\n      ...RSVPResponseFields\n    }\n  }\n  \n":
    types.UpdateEventRsvpDocument,
  "\n  query GetEventActivity($input: EventFeedInput!) {\n    getEventActivity(input: $input) {\n      items {\n        _id\n        type\n        actorName\n        actorId\n        message\n        metadata\n        createdAt\n      }\n      nextCursor\n    }\n  }\n":
    types.GetEventActivityDocument,
  "\n  query GetHubFeaturedCards($spaceId: ID!, $tenantId: ID!, $userId: ID!) {\n    getHubFeaturedCards(spaceId: $spaceId, tenantId: $tenantId, userId: $userId) {\n      _id\n      spaceId\n      tenantId\n      cardType\n      title\n      subtitle\n      ctaLabel\n      targetId\n      targetUrl\n      isActive\n      displayOrder\n      dismissible\n      createdAt\n      updatedAt\n    }\n  }\n":
    types.GetHubFeaturedCardsDocument,
  "\n  mutation CreateFeaturedCard($input: CreateFeaturedCardInput!) {\n    createFeaturedCard(input: $input) {\n      _id\n      spaceId\n      tenantId\n      cardType\n      title\n      subtitle\n      ctaLabel\n      targetId\n      targetUrl\n      isActive\n      displayOrder\n      dismissible\n      createdAt\n      updatedAt\n    }\n  }\n":
    types.CreateFeaturedCardDocument,
  "\n  mutation UpdateFeaturedCard($cardId: ID!, $input: UpdateFeaturedCardInput!) {\n    updateFeaturedCard(cardId: $cardId, input: $input) {\n      _id\n      cardType\n      title\n      subtitle\n      ctaLabel\n      targetId\n      targetUrl\n      isActive\n      displayOrder\n      dismissible\n      updatedAt\n    }\n  }\n":
    types.UpdateFeaturedCardDocument,
  "\n  mutation DeleteFeaturedCard($cardId: ID!) {\n    deleteFeaturedCard(cardId: $cardId)\n  }\n":
    types.DeleteFeaturedCardDocument,
  "\n  mutation DismissFeaturedCard($cardId: ID!, $userId: ID!) {\n    dismissFeaturedCard(cardId: $cardId, userId: $userId)\n  }\n":
    types.DismissFeaturedCardDocument,
  "\n  query GetSpaceHubSettings($spaceId: String!) {\n    getSpaceById(spaceId: $spaceId) {\n      _id\n      hubSettingInfo {\n        settings {\n          defaultCenterPanel\n          hubLayout {\n            rows {\n              id\n              blocks {\n                id\n                type\n                viewMode\n                style\n                span\n              }\n              ratio\n              height\n            }\n          }\n        }\n      }\n    }\n  }\n":
    types.GetSpaceHubSettingsDocument,
  "\n  mutation SaveHubLayout($spaceId: ID!, $tenantId: ID!, $layout: HubLayoutInput!) {\n    saveHubLayout(spaceId: $spaceId, tenantId: $tenantId, layout: $layout) {\n      _id\n      hubSettingInfo {\n        settings {\n          defaultCenterPanel\n          hubLayout {\n            rows {\n              id\n              blocks {\n                id\n                type\n                viewMode\n                style\n                span\n              }\n              ratio\n              height\n            }\n          }\n        }\n      }\n    }\n  }\n":
    types.SaveHubLayoutDocument,
  "\n  query GetTenantInviteInfo($input: GetTenantInviteInfoInput!) {\n  getTenantInviteInfo(input: $input) {\n    tenantInvites {\n\t\t\t_id\n\t\t\temail\n\t\t\tfirstName\n\t\t\tlastName\n\t\t\tstatus\n\t\t\tdisplayName\n\t\t\tmessage\n\t\t\trole\n\t\t\tcreatedBy {\n\t\t\t\t_id\n\t\t\t\temail\n\t\t\t\tfirstName\n\t\t\t\tlastName\n\t\t\t\tdisplayName\n\t\t\t\timage\n\t\t\t}\n\t\t\tcreatedAt\n\t\t}\n    total\n  }\n}\n":
    types.GetTenantInviteInfoDocument,
  "\n  query GetSpaceInviteInfo($input: GetSpaceInviteInput!) {\n  getSpaceInviteInfo(input: $input) {\n    spaceInvites{\n\t\t\t\t_id\n\t\tuserId{\n\t\t\t_id\n\t\t\temail\n\t\t\tdisplayName\n            firstName\n            lastName\n            image\n\t\t}\n\t\ttenantId\n\t\trole\n\t\tstatus\n\t\tmessage\n\t\tjoinDate\n\t\tcreatedBy{\n\t\t\t_id\n\t\t\temail\n\t\t\tfirstName\n\t\t\timage\n\t\t\tdisplayName\n\t\t}\n\t\tcreatedAt\n\t}\n    total\n  }\n}\n":
    types.GetSpaceInviteInfoDocument,
  "\n  mutation WithdrawInvite($input: WithdrawInviteInput!) {\n    withdrawInvite(input: $input)\n  }":
    types.WithdrawInviteDocument,
  "\n  mutation AcceptRoomInvite($token: String!) {\n  acceptRoomInvite(token: $token)\n}":
    types.AcceptRoomInviteDocument,
  "\n  fragment MessageFragmentMeetup on Message {\n      _id\n    space\n    content\n    createdAt\n    mediaId\n    blogId\n    senderId\n    chatId\n    senderInfo {\n      _id\n      displayName\n      firstName\n      lastName\n    }\n  \n    parentId\n    isPinned\n    totalReplies\n   \n    spaceInfo {\n      slug\n      name\n      spaceType\n    }\n    roomInfo {\n      name\n      slug\n    }\n     meetInfo {\n      meetId\n      participants {\n        _id\n        displayName\n        firstName\n        image\n        lastName\n      }\n      description\n      name\n      meetupType\n      meetStatus\n      meetNowEndTime\n      slug\n      createdAt\n      _id\n    }\n    replySiblingParentId {\n      senderInfo {\n        displayName\n        firstName\n      lastName\n      }\n    }\n   \n    mediaInfo {\n      _id\n      name\n    }\n    tenantId\n    receiverId\n  }\n  fragment MessageMeetup on Message {\n    ...MessageFragmentMeetup\n    replies {\n      ...MessageFragmentMeetup\n    }\n  }\n":
    types.MessageFragmentMeetupFragmentDoc,
  "\n mutation CreateNewMeetForStream($input: MeetForStreamInput!) {\n  createNewMeetForStream(input: $input) {\n    ...MessageMeetup\n   \n  }\n}   \n":
    types.CreateNewMeetForStreamDocument,
  "\n  subscription OnCreateNewMeetup($space: String, $room: String, $tenantId: String) {\n  onCreateNewMeetup(space: $space, room: $room, tenantId: $tenantId) {\n      ...MessageMeetup\n    }\n  }\n":
    types.OnCreateNewMeetupDocument,
  "\n  mutation EditAMeetForStream($input: EditMeetStreamInput!) {\n  editAMeetForStream(input: $input){\n  ...MessageMeetup\n  }\n} \n":
    types.EditAMeetForStreamDocument,
  "\n  mutation RemoveAMeetForStream($meetId: String!) {\n  removeAMeetForStream(meetId: $meetId)\n}\n":
    types.RemoveAMeetForStreamDocument,
  "\n query GetAScheduleMeetupInviteList($meetId: String!) {\n  getAMeetInfo(meetId: $meetId) {\n    _id\n\t\tmeetId\n\t\tmeetupType\n\t\tscheduleMeetMembers{\n\t\t\tuserId{\n\t\t\t\t_id\n\t\t\t\temail\n\t\t\t\tdescription\n\t\t\t\tfirstName\n\t\t\t\tlastName\n\t\t\t\timage\n\t\t\t\tdisplayName\n\t\t\t\trole\n\t\t\t}\n\t\t\temail\n\t\t\tmeetingJoinStatus\n\t\t\tmessageSeen\n\t\t\tcreatedAt\n\t\t}\n    scheduleMemberAcceptanceChart {\n      MAYBE\n      NO\n      WAITING\n      YES\n      invited\n    }\n     shelfVersions {\n       _id\n      archiveInfo {\n        _id\n      archiveName\n      archiveType\n        defaultMediaAccess\n        description\n        viewOnly\n        source\n        sourceFrom\n      }\n      settings {\n        archiveAccess\n      }\n    }\n  }\n}\n":
    types.GetAScheduleMeetupInviteListDocument,
  "\n query GetAScheduleMeetupDetailsView($meetId: String!) {\n  getAMeetInfo(meetId: $meetId) {\n    _id\n\t\tmeetId\n\t\tmeetupType\n    name\n    description\n     createdBy {\n      _id\n      displayName\n      image\n      firstName\n      lastName\n    }\n      scheduleMessageSetting {\n      date\n      time\n      duration\n      recurring\n      weekdays\n      durationUnit\n      endDate\n    }\n\t\tscheduleMeetMembers{\n\t\t\tuserId{\n\t\t\t\t_id\n\t\t\t\temail\n\t\t\t\tdescription\n\t\t\t\tfirstName\n\t\t\t\tlastName\n\t\t\t\timage\n\t\t\t\tdisplayName\n\t\t\t\trole\n\t\t\t}\n\t\t\temail\n\t\t\tmeetingJoinStatus\n\t\t\tmessageSeen\n\t\t\tcreatedAt\n\t\t}\n    scheduleMemberAcceptanceChart {\n      invited\n    }\n    meetStatus\n    isJoinable\n  }\n}\n":
    types.GetAScheduleMeetupDetailsViewDocument,
  "\n mutation CreateMeetInvite($input: CreateMeetInviteInput!) {\n  createMeetInvite(input: $input) {\n\t\t_id\n\t\tslug\n\t\tmeetId\n\t\tscheduleMeetMembers {\n\t\t\tuserId{\n\t\t\t\t_id\n\t\t\t\temail\n\t\t\t\tdescription\n\t\t\t\tfirstName\n\t\t\t\tlastName\n\t\t\t\timage\n\t\t\t\tdisplayName\n\t\t\t\trole\n\t\t\t}\n\t\t\temail\n\t\t\tmeetingJoinStatus\n\t\t\tmessageSeen\n\t\t\tcreatedAt\n  }\n\t\tscheduleMemberAcceptanceChart {\n\t\t\tinvited\n\t\t\tYES\n\t\t\tNO\n\t\t\tMAYBE\n\t\t}\n\t}\n}\n":
    types.CreateMeetInviteDocument,
  "\nquery GetAMeetInfoGlobal($input: MeetInfoGlobalInput!) {\n  getAMeetInfoGlobal(input: $input) {\n    description\n    name\n    scheduleMeetMembers {\n      meetingJoinStatus\n      userId {\n        _id\n        email\n      }\n    }\n     scheduleMessageSetting {\n      date\n      time\n      duration\n      durationUnit\n    }\n  }\n}\n":
    types.GetAMeetInfoGlobalDocument,
  "\nmutation UpdateUserMeetingJoinStatus($input: MeetInfoGlobalInput!) {\n  updateUserMeetingJoinStatus(input: $input) {\n    scheduleMeetMembers {\n      meetingJoinStatus\n    }\n  }\n}\n":
    types.UpdateUserMeetingJoinStatusDocument,
  "\nmutation UpdateFirstNameLastNameOfMeetGuest($input: UpdateFirstNameLastNameOfMeetGuest!) {\n  updateFirstNameLastNameOfMeetGuest(input: $input) {\n    _id\n  }\n}\n":
    types.UpdateFirstNameLastNameOfMeetGuestDocument,
  "\nquery GetAMeetInfoByCode($code: String!) {\n  getAMeetInfoByCode(code: $code) {\n    url\n    meetId\n    description\n    _id\n    name\n  }\n}\n":
    types.GetAMeetInfoByCodeDocument,
  "\nquery GetMeetUpList($input: GetMeetUpsInput!) {\n  getMeetUpList(input: $input) {\n    _id\n      meetId\n     startedTime\n      participants {\n        _id\n        displayName\n        firstName\n        image\n        lastName\n      }\n      description\n      name\n      meetupType\n      meetStatus\n      meetNowEndTime\n      slug\n      createdAt\n      messageId\n      isJoinable\n  }\n}\n":
    types.GetMeetUpListDocument,
  "\nmutation SendMessagesToMeetParticipants($input: CreateMeetInviteInput!) {\n  sendMessagesToMeetParticipants(input: $input)\n}\n":
    types.SendMessagesToMeetParticipantsDocument,
  "\n  query GetChatIdForAdminMessage($input: GetChatIdForAdminMessageInput!) {\n    getChatIdForAdminMessage(input: $input) {\n      chatId\n      inviteId\n    }\n  }\n  ":
    types.GetChatIdForAdminMessageDocument,
  "\n  mutation AddNewParticipantsToDirectMeet($input: AddNewParticipantsToDirectMeet!) {\n  addNewParticipantsToDirectMeet(input: $input)\n}\n":
    types.AddNewParticipantsToDirectMeetDocument,
  "\nmutation AddNewParticipantsToMeet($input: AddNewParticipantsToMeet!) {\n  addNewParticipantsToMeet(input: $input)\n}\n":
    types.AddNewParticipantsToMeetDocument,
  "\nmutation SendMeetAdminMessage($input: SendAdminMessageInput!) {\n  sendMeetAdminMessage(input: $input)\n}\n":
    types.SendMeetAdminMessageDocument,
  "\nmutation RemoveMembersFromScheduleMeetup($input: MeetRemoveScheduleMember!) {\n  removeMembersFromScheduleMeetup(input: $input) {\n    _id\n\t\tslug\n\t\tmeetId\n\t\tscheduleMeetMembers {\n\t\t\tuserId{\n\t\t\t\t_id\n\t\t\t\temail\n\t\t\t\tdescription\n\t\t\t\tfirstName\n\t\t\t\tlastName\n\t\t\t\timage\n\t\t\t\tdisplayName\n\t\t\t\trole\n\t\t\t}\n\t\t\temail\n\t\t\tmeetingJoinStatus\n\t\t\tmessageSeen\n\t\t\tcreatedAt\n  }\n\t\tscheduleMemberAcceptanceChart {\n\t\t\tinvited\n\t\t\tYES\n\t\t\tNO\n\t\t\tMAYBE\n\t\t}\n  }\n}\n":
    types.RemoveMembersFromScheduleMeetupDocument,
  "\nquery GetMeetAccessStatus($meetId: String) {\n  getMeetAccessStatus(meetId: $meetId)\n}\n":
    types.GetMeetAccessStatusDocument,
  "\nquery GetAMeetInfoByShortIdGlobal($shortId: String!) {\n  getAMeetInfoByShortIdGlobal(shortId: $shortId) {\n    meetId\n    roomId\n    spaceId\n  }\n}\n":
    types.GetAMeetInfoByShortIdGlobalDocument,
  "\n  fragment Mention on MentionedMessages {\n    _id\n    content\n    senderInfo {\n      _id\n      displayName\n      image\n    }\n    space\n    spaceInfo {\n      name\n    }\n    targetUserId\n    createdAt\n  }\n":
    types.MentionFragmentDoc,
  "\n  query Mentions($input: MentionsQueryInput!) {\n    listMentions(input: $input) {\n      items {\n        ...Mention\n      }\n    }\n  }\n":
    types.MentionsDocument,
  "\n  query GetUserMentionList($input: MentionListFilter!) {\n    getUserMentionList(input: $input) {\n      _id\n      displayName\n      firstName\n      lastName\n      email\n      image\n      isInMeet\n      disabled\n    }\n  }\n":
    types.GetUserMentionListDocument,
  "\n  subscription OnMention($space: String!, $targetUserId: String!) {\n    onCreateMessageMentioned(space: $space, targetUserId: $targetUserId) {\n      ...Mention\n    }\n  }\n":
    types.OnMentionDocument,
  "\n  mutation CreateStripeConnectAccount($refreshUrl: String!, $returnUrl: String!) {\n    createStripeConnectAccount(refreshUrl: $refreshUrl, returnUrl: $returnUrl) {\n      accountId\n      onboardingUrl\n    }\n  }\n":
    types.CreateStripeConnectAccountDocument,
  "\n  mutation GetStripeConnectOnboardingLink($refreshUrl: String!, $returnUrl: String!) {\n    getStripeConnectOnboardingLink(refreshUrl: $refreshUrl, returnUrl: $returnUrl)\n  }\n":
    types.GetStripeConnectOnboardingLinkDocument,
  "\n  mutation GetStripeConnectStatus {\n    getStripeConnectStatus {\n      accountId\n      chargesEnabled\n      payoutsEnabled\n      detailsSubmitted\n      onboardingComplete\n    }\n  }\n":
    types.GetStripeConnectStatusDocument,
  "\n query GetSpaceMuteStatus($input: LeaveASpaceInput!) {\n  getSpaceMuteStatus(input: $input)\n}\n":
    types.GetSpaceMuteStatusDocument,
  "\n mutation MuteASpace($input: LeaveASpaceInput!) {\n  muteASpace(input: $input)\n}\n":
    types.MuteASpaceDocument,
  "\nmutation LeaveASpace($input: LeaveASpaceInput!) {\n  leaveASpace(input: $input)\n}\n":
    types.LeaveASpaceDocument,
  "\nquery GetMuteStatus {\n  getMuteStatus {\n    mutedRoomList\n    mutedSpaceList\n    unMutedBlogList\n    unMutedMediaList\n    muteUserList\n     mutedRoomsWithSpace {\n      room\n      space\n    }\n  }\n}\n":
    types.GetMuteStatusDocument,
  "\n query GetMediaMuteStatus($mediaId: String!) {\n  getMediaMuteStatus(mediaId: $mediaId)\n}\n":
    types.GetMediaMuteStatusDocument,
  "\n mutation ToggleMuteStatusForAMedia($toggleMuteStatusForAMediaMediaId2: String!) {\n  toggleMuteStatusForAMedia(mediaId: $toggleMuteStatusForAMediaMediaId2)\n}\n":
    types.ToggleMuteStatusForAMediaDocument,
  "\n query GetBlogMuteStatus($blogId: String!){\n  getBlogMuteStatus(blogId: $blogId)\n}\n":
    types.GetBlogMuteStatusDocument,
  "\n mutation ToggleMuteStatusForABlog($toggleMuteStatusForABlogBlogId2: String!) {\n  toggleMuteStatusForABlog(blogId: $toggleMuteStatusForABlogBlogId2)\n}\n":
    types.ToggleMuteStatusForABlogDocument,
  "\nquery GetUserMuteStatus($userId: String!) {\n  getUserMuteStatus(userId: $userId)\n}\n":
    types.GetUserMuteStatusDocument,
  "\nquery GetUserMuteAndFavoriteStatus($userId: String!) {\n  getUserMuteAndFavoriteStatus(userId: $userId) {\n    isFavorite\n    isMuted\n  }\n}\n":
    types.GetUserMuteAndFavoriteStatusDocument,
  "\nmutation MuteAUser($userId: String!) {\n  muteAUser(userId: $userId)\n}\n":
    types.MuteAUserDocument,
  "\nmutation AddAUserToFavorite($userId: String!) {\n  addAUserToFavorite(userId: $userId)\n}\n":
    types.AddAUserToFavoriteDocument,
  "\n  fragment Notification on Notification {\n    tenant\n    space\n    userId\n    type\n    meetups\n    rooms\n    participants\n    saved\n    mentions\n    messages\n    apps\n    contents\n    blogs\n  }\n":
    types.NotificationFragmentDoc,
  "\n  query Notifications($input: NotificationInput!) {\n    listNotification(input: $input) {\n      ...Notification\n    }\n  }\n":
    types.NotificationsDocument,
  "\n  subscription OnNotification($space: String!, $type: NotificationType!, $userId: String) {\n    onCreateMessageNotification(space: $space, type: $type, userId: $userId) {\n      ...Notification\n    }\n  }\n":
    types.OnNotificationDocument,
  "\n  query Status {\n    getUsersStatus(input: { limit: 100 }) {\n      users\n    }\n  }\n":
    types.StatusDocument,
  "\n  mutation SetUserStatus($status: Boolean!) {\n    updateUserStatus(input: { online: $status }) {\n      userId\n    }\n  }\n":
    types.SetUserStatusDocument,
  "\n  subscription OnUserActivity($tenantId: String!) {\n    onUpdateUserStatus(tenantId: $tenantId) {\n      userId\n      online\n      isInMeet\n    }\n  }\n":
    types.OnUserActivityDocument,
  "\n  fragment NotificationBellItemFields on NotificationBellItem {\n    _id\n    type\n    subtype\n    title\n    message\n    timestamp\n    createdAt\n    priority\n    read_status\n    metadata\n    icon\n    link\n    tag\n    badge\n    is_archived\n    isJoinable\n    createdBy {\n      userId\n      displayName\n      image\n    }\n    userList {\n      userId\n      read_status\n      readAt\n    }\n  }\n":
    types.NotificationBellItemFieldsFragmentDoc,
  "\n  query ListNotificationBell($input: NotificationBellListInput) {\n    listNotificationBell(input: $input) {\n      nextToken\n      unreadCount\n      items {\n        ...NotificationBellItemFields\n      }\n    }\n  }\n":
    types.ListNotificationBellDocument,
  "\n  mutation MarkNotificationBellAsRead($input: MarkNotificationBellAsReadInput!) {\n    markNotificationBellAsRead(input: $input) {\n      success\n      modifiedCount\n    }\n  }\n":
    types.MarkNotificationBellAsReadDocument,
  "\n  mutation MarkSingleNotificationAsRead($input: MarkSingleNotificationInput!) {\n    markSingleNotificationAsRead(input: $input) {\n      success\n      modifiedCount\n    }\n  }\n":
    types.MarkSingleNotificationAsReadDocument,
  "\n  mutation MarkAllNotificationsAsRead {\n    markAllNotificationsAsRead {\n      success\n      modifiedCount\n    }\n  }\n":
    types.MarkAllNotificationsAsReadDocument,
  "\n  subscription OnMeetJoinableStatusChanged($tenantId: String!) {\n    onMeetJoinableStatusChanged(tenantId: $tenantId) {\n      tenantId\n      meetId\n      isJoinable\n    }\n  }\n":
    types.OnMeetJoinableStatusChangedDocument,
  "\n  query GetAllMembers(\n    $spaceId: String!\n    $page: Float!\n    $roomId: String\n    $searchTerm: String\n    $sortBy: FileBundleSortEnum\n    $chatId: String\n    $meetId: String\n    $status: OnlineStatusEnum\n  ) {\n    getAllMembersOfASpace(\n      input: {\n        spaceId: $spaceId\n        page: $page\n        roomId: $roomId\n        limit: 10\n        filter: { searchTerm: $searchTerm, onlineStatus: $status }\n        sortBy: $sortBy\n        chatId: $chatId\n        meetId: $meetId\n      }\n    ) {\n      users {\n        member: userId {\n          _id\n          image\n          firstName\n          lastName\n          email\n          displayName\n          phoneNumber\n          location\n          timeZone\n          createdAt\n          isInMeet\n          \n        }\n        roleType\n        postCount\n        isSupervisor\n      }\n      total\n    }\n  }\n":
    types.GetAllMembersDocument,
  "\n  query Members($input: GetAllMembersOfASpaceInput!) {\n    getAllUsers:getAllMembersOfASpace(input: $input) {\n      users {\n        member: userId {\n          _id\n          image\n          firstName\n          lastName\n          email\n          displayName\n           location\n        timeZone\n          phoneNumber\n          createdAt\n          role\n        }\n      }\n      total\n    }\n  }\n":
    types.MembersDocument,
  "\n  query UserMessages(\n    $space: String!\n    $room: String\n    $user: String\n    $nextToken: String\n  ) {\n    listSingleUserMessages(\n      input: {\n        limit: 50\n        space: $space\n        room: $room\n        userId: $user\n        nextToken: $nextToken\n      }\n    ) {\n      nextToken\n      prevToken\n      items {\n        ...Message\n      }\n    }\n  }\n":
    types.UserMessagesDocument,
  "\n  query Requests($input: GetInviteInfoInput!) {\n    getInviteInfo(input: $input) {\n      invites {\n        id: _id\n        createdAt\n        userId {\n          firstName\n          lastName\n          displayName\n          _id\n        }\n        role\n        inviteType\n        status\n        seen\n        spaceId {\n          _id\n          name\n          slug\n          spaceType\n        }\n        roomId {\n          _id\n          name\n          slug\n        }\n        meetId {\n          _id\n          name\n        }\n        mediaVersion {\n          _id\n          mediaInfo {\n            _id\n            name\n          }\n        }\n        shelfVersion {\n          _id\n          archiveInfo {\n            archiveName\n            _id\n          }\n        }\n      }\n      total\n    }\n  }\n":
    types.RequestsDocument,
  "\n  fragment Room on SpaceRoomPopulated {\n    _id\n    name\n    slug\n    description\n    spaceId {\n      slug\n      spaceType\n    }\n    discoveryImage\n    roomImage {\n      hash\n      url\n    }\n    participantCount\n    accessStatus\n    hubSettingInfo {\n      settings {\n        spaceAccess\n      }\n    }\n  }\n":
    types.RoomFragmentDoc,
  "\n  query GetAllRooms($input: GetAllSpaceRoomInput!) {\n    getAllSpaceRooms(input: $input) {\n      ...Room\n    }\n  }\n":
    types.GetAllRoomsDocument,
  "\n  query GetSpaceRoomById($input: GetSpaceRoomByIdInput!) {\n    getSpaceRoomById(input: $input) {\n      ...Room\n    }\n  }\n":
    types.GetSpaceRoomByIdDocument,
  "\n mutation EditASpaceRoom($input: EditSpaceRoom!) {\n  editASpaceRoom(input: $input) {\n      ...Room\n    }\n  }\n":
    types.EditASpaceRoomDocument,
  "\n query GetARoomParticipants($input: GetSpaceRoomByIdInput!) {\n  getSpaceRoomById(input: $input) {\n    members {\n      userId {\n        displayName\n        email\n        firstName\n        image\n        lastName\n        location\n        phoneNumber\n        role\n        timeZone\n      }\n      email\n      roleType\n      timeZone\n    }\n  }\n}\n":
    types.GetARoomParticipantsDocument,
  "\n  mutation CreateRoom($data: CreateNewSpaceRoom!) {\n    createNewSpaceRoom(input: $data) {\n      ...Room\n    }\n  }\n":
    types.CreateRoomDocument,
  "\n  mutation DeleteSpaceRoom($input: GetSpaceRoomByIdInput!) {\n    deleteSpaceRoom(input: $input)\n  }\n":
    types.DeleteSpaceRoomDocument,
  "\n  mutation TogglePinMessage($messageId: String!) {\n  togglePinMessage(messageId: $messageId)\n}\n":
    types.TogglePinMessageDocument,
  "\n  query SavedMessages($input: PinQueryInput!) {\n    listPinMessages(input: $input) {\n      items {\n        _id\n        content\n        senderInfo {\n          _id\n          displayName\n          image\n        }\n      }\n      nextToken\n    }\n  }\n":
    types.SavedMessagesDocument,
  "\n  fragment ShelfDetail on SimpleSpaceArchive {\n    _id\n    archiveName\n    description\n    files\n    createdBy\n    archiveType\n    viewOnly\n    defaultMediaAccess\n    meetId {\n      name\n    }\n    roomId {\n      name\n    }\n    spaceId {\n      name\n    }\n  }\n\n  fragment Shelf on ShelfVersion {\n    _id\n    accessStatus\n    hasAccess\n    settings {\n      archiveAccess\n    }\n    groupIds {\n      _id\n      groupName\n      slug\n    }\n    archiveInfo {\n      ...ShelfDetail\n    }\n    isSourceVersion\n    mediaCount\n    \n  }\n":
    types.ShelfDetailFragmentDoc,
  "\n  fragment MediaContent on MediaDataType {\n    _id\n    name\n    description\n    url\n    type\n    image\n    mediaType\n    hash\n    thumbnail\n    downloadUrl\n    location\n    size\n    customThumbnail\n    linkType\n    blogId\n    averageRatings\n    myRating\n    ratingsCount\n    totalRatings\n    tags\n    audioMetaData {\n      duration\n    }\n    videoMetaData {\n      duration\n    }\n    linkMetaData {\n      canEmbed\n      platform {\n        name\n        favicon\n      }\n    }\n    platform {\n      favicon\n      name\n    }\n    pricing {\n      cost\n      currency\n      discount\n    }\n    spaceInfo {\n      name\n      slug\n      spaceType\n      _id\n    }\n    roomInfo {\n      slug\n      name\n      _id\n    }\n    senderInfo {\n      image\n      displayName\n      firstName\n      lastName\n      _id\n    }\n    previewUrl\n    createdAt\n    modifiedAt\n  }\n  fragment MediaWithVersion on MediaVersion {\n    _id\n    access\n    accessStatus\n    groupIds {\n      _id\n      groupName\n      slug\n    }\n    commentStatus\n    mediaInfo {\n      ...MediaContent\n    }\n  }\n":
    types.MediaContentFragmentDoc,
  "\n  mutation CreateArchive($data: CreateNewSpaceArchive!) {\n    createNewSpaceArchive(input: $data) {\n      ...Shelf\n    }\n  }\n":
    types.CreateArchiveDocument,
  "\n  mutation EditShelf($input: EditSpaceArchive!) {\n    editSpaceArchive(input: $input) {\n      ...Shelf\n    }\n  }\n":
    types.EditShelfDocument,
  "\n  mutation DeleteShelf($input: DeleteSpaceArchiveInput!) {\n    deleteSpaceArchive(input: $input)\n  }\n":
    types.DeleteShelfDocument,
  "\n  query GetArchives($input: GetAllSpaceBlogInput!) {\n    getAllSpaceArchives(input: $input) {\n      ...Shelf\n    }\n  }\n":
    types.GetArchivesDocument,
  "\n  query GetAllSpaceArchivesGlobal($input: GetAllSpaceBlogInput!) {\n  getAllSpaceArchivesGlobal(input: $input) {\n      ...Shelf\n    }\n  }\n":
    types.GetAllSpaceArchivesGlobalDocument,
  "\n  query GetArchive($archiveId: ID!) {\n    getASpaceArchiveById(spaceArchiveId: $archiveId) {\n      ...Shelf\n    }\n  }\n":
    types.GetArchiveDocument,
  "\n   query HubShelfContent(\n    $limit: Float!\n    $page: Float\n    $nextToken: String\n    $sortBy: FileBundleSortEnum\n    $mediaType: MediaTypeEnum\n    $searchTerm: String\n    $fileType: String\n    $userId: String\n    $tags: [String!]\n    $archiveIds: [String!]\n    $roomSlug: String\n    $spaceId: String\n    $date: DateFilterObject\n  ) {\n    getAllMediaDataByArchiveIdsForHub(\n      input: {\n        limit: $limit\n        page: $page\n        filter: {\n          mediaType: $mediaType\n          searchTerm: $searchTerm\n          fileType: $fileType\n          userId: $userId\n          tags: $tags\n          date: $date\n        }\n        archiveIds: $archiveIds\n        sortBy: $sortBy\n        nextToken: $nextToken\n        roomSlug: $roomSlug\n        spaceId: $spaceId\n      }\n    ) {\n      mediaData {\n        ...MediaWithVersion\n        shelfVersion {\n          _id\n        }\n      }\n      nextToken\n      total\n    }\n  }\n":
    types.HubShelfContentDocument,
  "\n   query HubShelfContentGlobal(\n    $limit: Float!\n    $page: Float\n    $nextToken: String\n    $sortBy: FileBundleSortEnum\n    $mediaType: MediaTypeEnum\n    $searchTerm: String\n    $fileType: String\n    $userId: String\n    $tags: [String!]\n    $archiveIds: [String!]\n    $tenantId:String\n    $roomSlug: String\n    $spaceId: String\n    $date: DateFilterObject\n  ) {\n    getAllMediaDataByArchiveIdsForHubGlobal(\n      input: {\n        limit: $limit\n         page: $page\n        filter: {\n          mediaType: $mediaType\n          searchTerm: $searchTerm\n          fileType: $fileType\n          userId: $userId\n          tags: $tags\n          date: $date\n        }\n        archiveIds: $archiveIds\n        sortBy: $sortBy\n        nextToken: $nextToken\n        tenantId:  $tenantId\n        roomSlug: $roomSlug\n        spaceId: $spaceId\n      }\n    ) {\n      mediaData {\n        ...MediaWithVersion\n        shelfVersion {\n          _id\n        }\n      }\n      nextToken\n      total\n    }\n  }\n":
    types.HubShelfContentGlobalDocument,
  "\n  query ShelfContent(\n    $limit: Float!\n    $archiveId: String!\n    $nextToken: String\n    $sortBy: FileBundleSortEnum\n    $mediaType: MediaTypeEnum\n    $searchTerm: String\n    $fileType: String\n    $userId: String\n    $tags: [String!]\n  ) {\n    getAllMediaDataByArchiveId(\n      input: {\n        archiveId: $archiveId\n        limit: $limit\n        filter: {\n          mediaType: $mediaType\n          searchTerm: $searchTerm\n          fileType: $fileType\n          userId: $userId\n          tags: $tags\n        }\n        sortBy: $sortBy\n        nextToken: $nextToken\n      }\n    ) {\n      mediaData {\n        ...MediaWithVersion\n      }\n      nextToken\n      total\n    }\n  }\n":
    types.ShelfContentDocument,
  "\n  mutation AddOrRemoveContentsToASpaceArchive(\n    $input: AddOrRemoveBlogsToASpaceArchiveInput!\n  ) {\n    addOrRemoveContentsToASpaceArchive(input: $input)\n  }\n":
    types.AddOrRemoveContentsToASpaceArchiveDocument,
  "\n  mutation CreateNewMediaData($input: NewMediaDataInput!) {\n    createNewMediaData(input: $input) {\n      mediaData {\n        ...MediaWithVersion\n      }\n    }\n  }\n":
    types.CreateNewMediaDataDocument,
  "\n  mutation EditAMediaData($input: EditMediaFileInput!) {\n    editAMediaData(input: $input) {\n      ...MediaWithVersion\n    }\n  }\n":
    types.EditAMediaDataDocument,
  "\n  mutation EditMultipleMediaData($input: [EditMediaFileInput!]!) {\n  editMultipleMediaData(input: $input) {\n    ...MediaWithVersion\n  }\n}\n":
    types.EditMultipleMediaDataDocument,
  "\n  mutation DeleteMedia($input: RemoveAVersionFromShelfInput!) {\n    removeAVersionFromShelf(input: $input)\n  }\n":
    types.DeleteMediaDocument,
  "\n mutation RemoveMultipleVersionsFromShelf($input: RemoveMultipleVersionsFromShelfInput!) {\n  removeMultipleVersionsFromShelf(input: $input)\n}\n":
    types.RemoveMultipleVersionsFromShelfDocument,
  "\n query LinkPreview($link: String) {\n  linkPreview(link: $link) {\n    _id\n\t\tlink\n\t\ttitle: name\n\t\tdescription\n\t\timage\n\t\tplatform{\n\t\t\tname\n\t\t\tfavicon\n\t\t}\n    url\n    canEmbed\n    linkType\n  }\n}\n":
    types.LinkPreviewDocument,
  "\n  query MediaVersion($mediaVersionId: String) {\n    getAMediaVersionData(mediaVersionId: $mediaVersionId) {\n      ...MediaWithVersion\n    }\n  }\n":
    types.MediaVersionDocument,
  "\n  query MediaVersionGlobal($mediaVersionId: String) {\n    getAMediaVersionDataGlobal(mediaVersionId: $mediaVersionId) {\n      ...MediaWithVersion\n    }\n  }\n":
    types.MediaVersionGlobalDocument,
  "\n  query GetAMediaData($mediaId: String!) {\n    getAMediaData(mediaId: $mediaId) {\n      ...MediaContent\n      _id\n      createdAt\n      modifiedAt\n      averageRatings\n      myRating\n      ratingsCount\n      totalRatings\n      senderInfo {\n        _id\n        displayName\n        firstName\n        lastName\n        image\n      }\n\n      access\n      description\n      name\n      url\n      type\n      image\n      mediaType\n      linkType\n      blogId\n      hash\n      thumbnail\n      location\n      size\n      customThumbnail\n      tags\n      groupIds {\n        _id\n        groupName\n        slug\n      }\n      pricing {\n        cost\n        currency\n        discount\n      }\n    }\n  }\n":
    types.GetAMediaDataDocument,
  "\n  mutation AddMediaRating($input: AddMediaRatingInput!) {\n    addMediaRating(input: $input) {\n      totalRatings\n      ratingsCount\n      myRating\n      averageRatings\n    }\n  }\n":
    types.AddMediaRatingDocument,
  "\n  query ShareShelfSuggestions(\n    $getAllSpaceArchivesForCreatingVersionInput2: GetAllSpaceBlogInput!\n  ) {\n    getAllSpaceArchivesForCreatingVersion(\n      input: $getAllSpaceArchivesForCreatingVersionInput2\n    ) {\n      _id\n      archiveName\n      source\n      alreadyExists\n      archiveType\n      sourceFrom\n      archiveSettingInfo{\n\t\t\tarchiveAccess\n\t\t}\n    }\n  }\n":
    types.ShareShelfSuggestionsDocument,
  "\n  mutation CreateNewShelfVersion($input: CreateNewShelfVersionInput!) {\n    createNewShelfVersion(input: $input) {\n      ...Shelf\n    }\n  }\n":
    types.CreateNewShelfVersionDocument,
  "\n  query MediaTagByArchive($spaceArchiveId: ID!) {\n    getAllMediaTagsForAArchive(spaceArchiveId: $spaceArchiveId)\n  }\n":
    types.MediaTagByArchiveDocument,
  "\n  query MediaTags($input: GetAllSpaceBlogInput!) {\n    getAllMediaTags(input: $input)\n  }\n":
    types.MediaTagsDocument,
  "\n  query MediaTagsGlobal($input: GetAllSpaceBlogInput!) {\n    getAllMediaTagsGlobal(input: $input)\n  }\n":
    types.MediaTagsGlobalDocument,
  "\n  query GetAllMembersOfAContent($input: GetAllMembersOfAContent!) {\n    getAllMembersOfAContent(input: $input) {\n      _id\n      displayName\n      firstName\n      lastName\n      email\n    }\n  }\n":
    types.GetAllMembersOfAContentDocument,
  "\n  query CheckExistenceOfAMediaInShelves(\n    $checkExistenceOfAMediaInShelvesInput2: CheckExistenceOfAMediaInShelfInput!\n  ) {\n    checkExistenceOfAMediaInShelves(\n      input: $checkExistenceOfAMediaInShelvesInput2\n    ) {\n      isExists\n      name\n      _id: shelfId\n    }\n  }\n":
    types.CheckExistenceOfAMediaInShelvesDocument,
  "\n  query ShelfThumbnails($input: PointerMediaInput!) {\n    getAllMediaWithPointer(input: $input) {\n      medias {\n        _id\n        mediaInfo {\n          name\n          image\n          customThumbnail\n        thumbnail\n        _id\n        }\n        shelfVersion {\n          _id\n        }\n      }\n      nextToken\n      prevToken\n    }\n  }\n":
    types.ShelfThumbnailsDocument,
  "\n  mutation CreateProduct($input: CreateProductInput!) {\n    createProduct(input: $input) {\n      _id\n      tenantId\n      name\n      description\n      images\n      basePrice\n      fulfillmentType\n      status\n      variants {\n        id\n        label\n        sku\n        price\n        inventory\n        printifyVariantId\n        isAvailable\n      }\n      category\n      tags\n      totalInventory\n      printifyProductId\n      printifyShopId\n      assignedSpaces\n      pickupAvailable\n      shippingRate\n      createdAt\n      updatedAt\n    }\n  }\n":
    types.CreateProductDocument,
  "\n  mutation UpdateProduct($id: String!, $input: UpdateProductInput!) {\n    updateProduct(id: $id, input: $input) {\n      _id\n      name\n      description\n      images\n      basePrice\n      fulfillmentType\n      status\n      variants {\n        id\n        label\n        sku\n        price\n        inventory\n        printifyVariantId\n        isAvailable\n      }\n      category\n      tags\n      totalInventory\n      assignedSpaces\n      pickupAvailable\n      shippingRate\n      updatedAt\n    }\n  }\n":
    types.UpdateProductDocument,
  "\n  mutation ArchiveProduct($id: String!) {\n    archiveProduct(id: $id) {\n      _id\n      status\n      updatedAt\n    }\n  }\n":
    types.ArchiveProductDocument,
  "\n  mutation DeleteProduct($id: String!) {\n    deleteProduct(id: $id) {\n      _id\n    }\n  }\n":
    types.DeleteProductDocument,
  "\n  mutation AssignProductToSpaces($productId: String!, $spaceIds: [String!]!) {\n    assignProductToSpaces(productId: $productId, spaceIds: $spaceIds) {\n      _id\n      assignedSpaces\n      updatedAt\n    }\n  }\n":
    types.AssignProductToSpacesDocument,
  "\n  mutation CreateCampaign($input: CreateCampaignInput!) {\n    createCampaign(input: $input) {\n      _id\n      tenantId\n      spaceId\n      name\n      description\n      productIds\n      discounts {\n        scope\n        productId\n        type\n        value\n      }\n      startDate\n      endDate\n      isActive\n      isPublished\n      createdAt\n      updatedAt\n    }\n  }\n":
    types.CreateCampaignDocument,
  "\n  mutation UpdateCampaign($id: String!, $input: UpdateCampaignInput!) {\n    updateCampaign(id: $id, input: $input) {\n      _id\n      name\n      description\n      productIds\n      discounts {\n        scope\n        productId\n        type\n        value\n      }\n      startDate\n      endDate\n      isActive\n      isPublished\n      updatedAt\n    }\n  }\n":
    types.UpdateCampaignDocument,
  "\n  mutation DeleteCampaign($id: String!) {\n    deleteCampaign(id: $id) {\n      _id\n    }\n  }\n":
    types.DeleteCampaignDocument,
  "\n  mutation PublishCampaign($id: String!, $channel: String!, $channelId: String) {\n    publishCampaign(id: $id, channel: $channel, channelId: $channelId) {\n      _id\n      isPublished\n      deployments {\n        _id\n        channel\n        channelId\n        channelLabel\n        deployedAt\n      }\n      updatedAt\n    }\n  }\n":
    types.PublishCampaignDocument,
  "\n  mutation CreateOrder($input: CreateOrderInput!) {\n    createOrder(input: $input) {\n      clientSecret\n      paymentIntentId\n      orderId\n    }\n  }\n":
    types.CreateOrderDocument,
  "\n  mutation UpdateOrderStatus($orderId: String!, $status: String!) {\n    updateOrderStatus(orderId: $orderId, status: $status) {\n      _id\n      status\n      confirmedAt\n      fulfillmentStatus\n    }\n  }\n":
    types.UpdateOrderStatusDocument,
  "\n  mutation ConfirmOrderGlobal($paymentIntentId: String!) {\n    confirmOrderGlobal(paymentIntentId: $paymentIntentId) {\n      orderId\n      status\n      fulfillmentStatus\n      items {\n        type\n        productName\n        variantLabel\n        fulfillmentType\n        quantity\n        unitPrice\n        subtotal\n      }\n    }\n  }\n":
    types.ConfirmOrderGlobalDocument,
  "\n  query GetHubOrders($tenantId: String!, $status: String, $fulfillmentStatus: String) {\n    getHubOrders(tenantId: $tenantId, status: $status, fulfillmentStatus: $fulfillmentStatus) {\n      _id\n      paymentIntentId\n      tenantId\n      spaceId\n      spaceEventId\n      items {\n        id\n        type\n        productName\n        variantLabel\n        fulfillmentType\n        quantity\n        unitPrice\n        subtotal\n      }\n      subtotal\n      attendeeInfo {\n        name\n        email\n      }\n      status\n      fulfillmentStatus\n      createdAt\n      confirmedAt\n      printifyOrderId\n    }\n  }\n":
    types.GetHubOrdersDocument,
  "\n  query GetOrderDetail($orderId: String!) {\n    getOrderDetail(orderId: $orderId) {\n      _id\n      paymentIntentId\n      tenantId\n      spaceId\n      spaceEventId\n      items {\n        id\n        type\n        ticketTierId\n        ticketTierName\n        productId\n        productName\n        variantId\n        variantLabel\n        fulfillmentType\n        printifyProductId\n        printifyVariantId\n        quantity\n        unitPrice\n        subtotal\n      }\n      subtotal\n      platformFee\n      shippingAddress {\n        name\n        line1\n        line2\n        city\n        state\n        zip\n        country\n      }\n      attendeeInfo {\n        name\n        email\n      }\n      status\n      fulfillmentStatus\n      createdAt\n      confirmedAt\n      printifyOrderId\n    }\n  }\n":
    types.GetOrderDetailDocument,
  "\n  mutation ConnectPrintify($tenantId: String!, $apiKey: String!, $shopId: String!) {\n    connectPrintify(tenantId: $tenantId, apiKey: $apiKey, shopId: $shopId)\n  }\n":
    types.ConnectPrintifyDocument,
  "\n  mutation ImportPrintifyProducts($tenantId: String!, $spaceId: String, $printifyProductIds: [String!]!) {\n    importPrintifyProducts(tenantId: $tenantId, spaceId: $spaceId, printifyProductIds: $printifyProductIds) {\n      _id\n      name\n      fulfillmentType\n      status\n      images\n      basePrice\n      variants {\n        id\n        label\n        price\n        isAvailable\n      }\n    }\n  }\n":
    types.ImportPrintifyProductsDocument,
  "\n  mutation TriggerPrintifyOrder($orderId: String!) {\n    triggerPrintifyOrder(orderId: $orderId)\n  }\n":
    types.TriggerPrintifyOrderDocument,
  "\n  query GetPrintifyShops($tenantId: String!) {\n    getPrintifyShops(tenantId: $tenantId) {\n      id\n      title\n    }\n  }\n":
    types.GetPrintifyShopsDocument,
  "\n  query GetPrintifyCatalog($tenantId: String!, $shopId: String!, $page: Int, $limit: Int) {\n    getPrintifyCatalog(tenantId: $tenantId, shopId: $shopId, page: $page, limit: $limit) {\n      printifyProductId\n      title\n      description\n      images\n      variants {\n        printifyVariantId\n        title\n        price\n      }\n    }\n  }\n":
    types.GetPrintifyCatalogDocument,
  "\n  mutation RecordCampaignView($input: RecordCampaignViewInput!) {\n    recordCampaignView(input: $input) {\n      campaignId\n      sourceType\n      createdAt\n    }\n  }\n":
    types.RecordCampaignViewDocument,
  "\n  query GetCampaignViews($campaignId: String!) {\n    getCampaignViews(campaignId: $campaignId) {\n      campaignId\n      userId\n      sourceType\n      sourceId\n      ref\n      createdAt\n    }\n  }\n":
    types.GetCampaignViewsDocument,
  "\n  fragment Space on Space {\n    _id\n    name\n    description\n    slug\n    banner: discoveryImage\n    image: spaceImage {\n      hash\n      url\n    }\n    spaceType\n    bannerOverlayEnabled\n    bannerOverlayOpacity\n    bannerOverlayDirection\n    bannerTitleVisible\n  }\n":
    types.SpaceFragmentDoc,
  "\n  fragment SpaceDiscovery on Space {\n    _id\n    name\n    description\n    slug\n    image: spaceImage {\n      hash\n      url\n    }\n    hubSettingInfo {\n      settings {\n        spaceAccess\n      }\n    }\n    spaceType\n    members {\n      email\n    }\n  }\n":
    types.SpaceDiscoveryFragmentDoc,
  "\n  query Space($spaceId: String!) {\n    getSpaceById(spaceId: $spaceId) {\n      ...Space\n      description\n      accessStatus\n      hubSettingInfo {\n        settings {\n          spaceAccess\n          defaultCenterPanel\n          profileVisibility {\n            directMessage\n            directMeet\n            location\n            isTurnedOn\n            latestPostAndContent\n          }\n          participantAccess {\n            creatingRoom\n            invitingParticipants\n            publishingPosts\n            libraryCollection\n          }\n        }\n      }\n      meetupSolutions {\n        broadCast\n        meet\n        meetings\n        webinars\n      }\n      albumEnabled\n    }\n  }\n":
    types.SpaceDocument,
  "\n  query GetASpaceGlobal($input: GetASpaceByIdGlobalInput!) {\n  getASpaceGlobal(input: $input) {\n      ...Space\n      description\n      accessStatus\n      hubSettingInfo {\n        settings {\n          spaceAccess\n          defaultCenterPanel\n          profileVisibility {\n            directMessage\n            directMeet\n            location\n            isTurnedOn\n            latestPostAndContent\n          }\n          participantAccess {\n            creatingRoom\n            invitingParticipants\n            publishingPosts\n            libraryCollection\n          }\n        }\n      }\n      meetupSolutions {\n        broadCast\n        meet\n        meetings\n        webinars\n      }\n      albumEnabled\n    }\n  }\n":
    types.GetASpaceGlobalDocument,
  "\n  query GlobalSpaces($input: GetSpaceInput!) {\n    getAllSpacesGlobal(input: $input) {\n      spaces {\n        ...SpaceDiscovery\n      }\n      total\n    }\n  }\n":
    types.GlobalSpacesDocument,
  "\n  query GlobalUserSpaces($input: GetSpaceInput!) {\n    getAllSpaces(input: $input) {\n      spaces {\n        ...SpaceDiscovery\n      }\n      total\n    }\n  }\n":
    types.GlobalUserSpacesDocument,
  "\n  query GetAllRecentSpaces($input: GetSpaceInput!) {\n    getAllRecentEntities(input: $input) {\n      total\n      spaces: entities {\n        _id\n        name\n        slug\n        entityType\n        spaceType\n        image {\n          hash\n          url\n        }\n        memberCount\n        room {\n        slug\n        name\n        _id\n      }\n      space {\n        _id\n        slug\n        name\n        description\n      }\n      }\n    }\n  }\n":
    types.GetAllRecentSpacesDocument,
  "\n  mutation UpdateLastSpaceAccess($spaceId: String!) {\n  updateLastSpaceAccess(spaceId: $spaceId)\n}\n":
    types.UpdateLastSpaceAccessDocument,
  "\n  query MySpaces {\n    getMySpaces {\n      ...Space\n      roomCount\n      participantCount\n    }\n  }\n":
    types.MySpacesDocument,
  "\n  query MySpaceCount {\n    getMySpacesCount\n  }\n":
    types.MySpaceCountDocument,
  "\n  mutation CreateSpace($data: CreateNewSpace!) {\n    createNewSpace(input: $data){\n      ...Space\n    }\n  }\n":
    types.CreateSpaceDocument,
  "\n  mutation EditSpace($data: EditSpace!) {\n    editASpace(input: $data) {\n      ...Space\n    }\n  }\n":
    types.EditSpaceDocument,
  "\n  mutation RemoveSpace($spaceId: String!) {\n    removeASpace(spaceId: $spaceId)\n  }\n":
    types.RemoveSpaceDocument,
  "\n  mutation JoinSpace($spaceId: String!) {\n    joinASpace(spaceId: $spaceId)\n  }\n":
    types.JoinSpaceDocument,
  "\n  query GetSpaceEmbed($spaceId: String!) {\n    getSpaceById(spaceId: $spaceId) {\n      _id\n      name\n    }\n  }\n":
    types.GetSpaceEmbedDocument,
  "\n  query GetAllSpacesForAdmin($input: GetSpaceInput!) {\n    getAllSpacesForAdmin(input: $input) {\n      spaces {\n        _id\n        name\n        slug\n        spaceType\n        createdAt\n        participantCount\n        visitationCount\n        isFeatured\n      }\n      total\n    }\n  }\n":
    types.GetAllSpacesForAdminDocument,
  "\nquery GetASpaceHubSetting($input: SpaceHubSettingInput!) {\n  getASpaceHubSetting(input: $input) {\n    _id\n    settings {\n      embeddedCode\n      link\n      participantAccess {\n        creatingMeetups\n        creatingRoom\n        invitingParticipants\n        libraryCollection\n        publishingPosts\n        app\n      }\n      profileVisibility {\n        directMeet\n        directMessage\n        isTurnedOn\n        latestPostAndContent\n        location\n      }\n      spaceAccess\n      enablingAddingMembers\n    }\n  }\n}\n":
    types.GetASpaceHubSettingDocument,
  "\nmutation EditAHubSetting($input: EditAHubSettingInput!) {\n  editAHubSetting(input: $input) {\n    _id\n    settings {\n      embeddedCode\n      link\n      participantAccess {\n        creatingMeetups\n        creatingRoom\n        invitingParticipants\n        libraryCollection\n        publishingPosts\n        app\n      }\n      profileVisibility {\n        directMeet\n        directMessage\n        isTurnedOn\n        latestPostAndContent\n        location\n      }\n      spaceAccess\n      enablingAddingMembers\n    }\n  }\n}\n":
    types.EditAHubSettingDocument,
  "\n  fragment SpaceList on Space {\n    _id\n    name\n    slug\n    spaceType\n  }\n":
    types.SpaceListFragmentDoc,
  "\n  query MySpaceList {\n    getMySpaces {\n      ...SpaceList\n      roomCount\n    }\n  }\n":
    types.MySpaceListDocument,
  "\n  query RecommendedSpaceList($input: GetSpaceInput!) {\n    getAllSpaces(input: $input) {\n      spaces {\n        ...SpaceList\n        accessStatus\n        description\n        hubSettingInfo {\n          settings {\n            spaceAccess\n          }\n        }\n      }\n    }\n  }\n":
    types.RecommendedSpaceListDocument,
  "\n  query GetSharedSpaces($input: GetSpaceInput!) {\n  getSharedSpaces(input: $input) {\n    total\n    spaces {\n      _id\n        name\n        description\n        slug\n        spaceType\n      spaceImage {\n        hash\n        url\n      }\n    }\n  }\n}\n":
    types.GetSharedSpacesDocument,
  "\n  fragment StorySummary on Story {\n    _id\n    storyId: id\n    name\n    storyType\n    vision\n    story\n    owner {\n      _id\n      firstName\n      lastName\n      displayName\n    }\n    parentId {\n      _id\n      name\n    }\n    createdAt\n  }\n":
    types.StorySummaryFragmentDoc,
  "\n  fragment Story on Story {\n    _id\n    storyId: id\n    name\n    owner {\n      _id\n      firstName\n      lastName\n      displayName\n    }\n    createdBy {\n      _id\n      firstName\n      lastName\n      displayName\n    }\n    parentId {\n      _id\n    }\n    storyType\n    spaceId {\n      slug\n      name\n    }\n    updatedAt\n    createdAt\n    access\n  }\n":
    types.StoryFragmentDoc,
  "\n  query GetStories(\n    $limit: Int\n    $page: Int\n    $space: String\n    $storyType: StoryTypeEnum\n    $room: String\n  ) {\n    getAllStories(\n      input: {\n        limit: $limit\n        page: $page\n        space: $space\n        storyType: $storyType\n        room: $room\n      }\n    ) {\n      stories {\n        ...StorySummary\n      }\n      total\n    }\n  }\n":
    types.GetStoriesDocument,
  "\n  query StoryOptions($getAllStoriesInput2: getAllProjectInput!) {\n    getAllStories(input: $getAllStoriesInput2) {\n      stories {\n         _id\n        name\n      }\n    }\n  }\n":
    types.StoryOptionsDocument,
  "\n  mutation CreateStory($input: CreateNewStoryInput!) {\n    createNewStory(input: $input) {\n      ...StorySummary\n    }\n  }\n":
    types.CreateStoryDocument,
  "\n  mutation DeleteAStory($storyId: String!) {\n    deleteAStory(storyId: $storyId)\n  }\n":
    types.DeleteAStoryDocument,
  "\n  fragment ThemeStory on Story {\n    ...Story\n    vision\n    goal\n    mission\n  }\n":
    types.ThemeStoryFragmentDoc,
  "\n  query Theme($storyId: String) {\n    getAStory(storyId: $storyId) {\n      ...ThemeStory\n    }\n  }\n":
    types.ThemeDocument,
  "\n  mutation EditTheme($input: EditStoryInput!) {\n    editAStory(input: $input) {\n      ...ThemeStory\n    }\n  }\n":
    types.EditThemeDocument,
  "\n  fragment MegadoStory on Story {\n    ...Story\n    story\n    criteria  \n  }\n":
    types.MegadoStoryFragmentDoc,
  "\n  query Megado($storyId: String) {\n    getAStory(storyId: $storyId) {\n      ...MegadoStory\n    }\n  }\n":
    types.MegadoDocument,
  "\n  mutation EditMegado($input: EditStoryInput!) {\n    editAStory(input: $input) {\n      ...MegadoStory\n    }\n  }\n":
    types.EditMegadoDocument,
  "\n  fragment ProjectStory on Story {\n    ...Story\n    story\n    criteria  \n    projectType\n    effortMethod\n  }\n":
    types.ProjectStoryFragmentDoc,
  "\n  query Project($storyId: String) {\n    getAStory(storyId: $storyId) {\n      ...ProjectStory\n    }\n  }\n":
    types.ProjectDocument,
  "\n  mutation EditProject($input: EditStoryInput!) {\n    editAStory(input: $input) {\n      ...ProjectStory\n    }\n  }\n":
    types.EditProjectDocument,
  "\n  fragment TodoStory on Story {\n    ...Story\n    story\n    criteria\n    effortEstimate\n    progress {\n      done\n      percentage\n      total\n    }\n  }\n":
    types.TodoStoryFragmentDoc,
  "\n  query Todo($storyId: String) {\n    getAStory(storyId: $storyId) {\n      ...TodoStory\n    }\n  }\n":
    types.TodoDocument,
  "\n  mutation EditTodo($input: EditStoryInput!) {\n    editAStory(input: $input) {\n      ...TodoStory\n    }\n  }\n":
    types.EditTodoDocument,
  "\n  query ProjectState($projectId: ID!) {\n    getAllProjectState(projectId: $projectId) {\n      _id\n      stateName\n      order\n    }\n  }\n":
    types.ProjectStateDocument,
  "\n  mutation EditAProjectState($input: EditProjectState!) {\n    editAProjectState(input: $input) {\n      _id\n      stateName\n      order\n    }\n  }\n":
    types.EditAProjectStateDocument,
  "\n  fragment Sprint on Sprint {\n    _id\n    name\n    startDate\n    endDate\n    isActive\n    sprintGoal\n    endTime\n    startTime\n    duration\n  }\n":
    types.SprintFragmentDoc,
  "\n  query Sprints($input: getAllSprintsInput!) {\n    getAllSprintForAProject(input: $input) {\n      sprints {\n        ...Sprint\n      }\n    }\n  }\n":
    types.SprintsDocument,
  "\n  mutation CreateSprint($input: CreateNewSprintInput!) {\n    createNewSprint(input: $input) {\n      ...Sprint\n    }\n  }\n":
    types.CreateSprintDocument,
  "\n  mutation EditSprint($input: EditSprint!) {\n    editASprint(input: $input) {\n      ...Sprint\n    }\n  }\n":
    types.EditSprintDocument,
  "\n  fragment Task on Task {\n    _id\n    taskId\n    name\n    type\n    priority\n    order\n    projectStateId\n    assignee {\n      _id\n      displayName\n      firstName\n      lastName\n    }\n    sprintId {\n      _id\n      projectId {\n        _id\n        name\n      }\n    }\n    dueDate\n  }\n":
    types.TaskFragmentDoc,
  "\n  fragment TaskDetail on Task {\n    ...Task\n    description\n    access\n    labels\n    space {\n      _id\n    }\n    storyId {\n      _id\n    }\n    reporter {\n      _id\n      displayName\n      firstName\n      lastName\n    }\n    createdAt\n    updatedAt\n  }\n":
    types.TaskDetailFragmentDoc,
  "\n  query AllTasks($input: GetAllTasksForMyProjectsInput!) {\n    getAllTasksForMyProjects(input: $input) {\n      ...Task\n    }\n  }\n":
    types.AllTasksDocument,
  "\n  query Tasks($sprintId: ID) {\n    getAllTasksForASprint(sprintId: $sprintId) {\n      ...Task\n    }\n  }\n":
    types.TasksDocument,
  "\n  query ActiveTasks($projectId: ID!) {\n    getAllTasksForAnActiveSprint(projectId: $projectId) {\n      ...Task\n    }\n  }\n":
    types.ActiveTasksDocument,
  "\n  query Task($taskId: ID!) {\n    getATask(taskId: $taskId) {\n      ...TaskDetail\n    }\n  }\n":
    types.TaskDocument,
  "\n  mutation CreateTask($input: CreateNewTaskInput!) {\n    createNewTask(input: $input) {\n      ...Task\n    }\n  }\n":
    types.CreateTaskDocument,
  "\n  mutation EditATask($input: EditATask!) {\n    editATask(input: $input) {\n      ...Task\n    }\n  }\n":
    types.EditATaskDocument,
  "\n  mutation DeleteTask($taskId: ID!) {\n    removeATask(taskId: $taskId)\n  }\n":
    types.DeleteTaskDocument,
  "\n  fragment RelatedTask on RelatedTaskData {\n    _id\n    storyId\n    relation\n    status\n    taskType\n    title\n  }\n":
    types.RelatedTaskFragmentDoc,
  "\n  query RelatedTasks($sourceId: ID!) {\n    getAllRelatedEntities(sourceId: $sourceId) {\n      ...RelatedTask\n    }\n  }\n":
    types.RelatedTasksDocument,
  "\n  mutation CreateNewTaskRelation($input: CreateTaskRelationshipInput!) {\n    createNewTaskRelation(input: $input) {\n      ...RelatedTask\n    }\n  }\n":
    types.CreateNewTaskRelationDocument,
  "\n  query GetAllEntities($input: GetAllEntitiesInput!) {\n    getAllEntities(input: $input) {\n      storyId\n      status\n      taskType\n      title\n      _id\n    }\n  }\n":
    types.GetAllEntitiesDocument,
  "\n  mutation CreateTenant($input: CreateNewTenantInput!) {\n    createNewTenant(input: $input) {\n      ownerInfo {\n        _id\n        displayName\n        email\n        image\n        role\n      }\n    }\n  }\n":
    types.CreateTenantDocument,
  "\n  mutation CreateNewTenantUser($input: CreateNewTenantUserInput!) {\n  createNewTenantUser(input: $input)\n}\n":
    types.CreateNewTenantUserDocument,
  "\n  query TenantGlobalInfo($tenantId: String!) {\n    getATenantByTenantIdGlobal(tenantId: $tenantId) {\n      _id\n      tenantId\n      tenantName\n      description\n    }\n  }\n":
    types.TenantGlobalInfoDocument,
  "\n  query TenantMetaInfo($tenantId: String!) {\n  getATenantByTenantIdGlobal(tenantId: $tenantId) {\n    tenantName\n    description\n    logo\n  }\n}\n":
    types.TenantMetaInfoDocument,
  "\n query GetEntitiesMetaInfoGlobal($input: GetEntitiesMetaInfoGlobalInput!) {\n  getEntitiesMetaInfoGlobal(input: $input) {\n      tenantInfo {\n      tenantName\n      description\n        primaryColor\n        logo\n        hubCover\n        banner\n      }\n    spaceInfo {\n      name\n      description\n      discoveryImage\n    }\n     roomInfo {\n      _id\n      slug\n      name\n      discoveryImage\n      description\n    }\n    meetInfo {\n      meetId\n      name\n      description\n      meetupType\n    }\n  }\n}\n":
    types.GetEntitiesMetaInfoGlobalDocument,
  "\n  query GetATenantByTenantId($tenantId: String!) {\n    getATenantByTenantId(tenantId: $tenantId) {\n      tenantName\n      tenantId\n      description\n      logo\n      primaryColor\n      secondaryColor\n      replyToEmail\n      banner\n      hubCover\n      stripeAccountId\n      stripeAccountStatus\n      stripeChargesEnabled\n      stripePayoutsEnabled\n      stripeDetailsSubmitted\n      stripeOnboardingComplete\n    }\n  }\n":
    types.GetATenantByTenantIdDocument,
  "\n  query TenantSummary($tenantId: String!) {\n    getATenantByTenantId(tenantId: $tenantId) {\n      tenantName\n    }\n  }\n":
    types.TenantSummaryDocument,
  "\n  mutation EditATenant($input: EditTenant!) {\n    editATenant(input: $input) {\n      _id\n    }\n  }\n":
    types.EditATenantDocument,
  "\n  query ListUserTenantInfo($email: String!) {\n  listUserTenantInfo(email: $email) {\n    _id\n    banner\n    description\n    lastVisit\n    logo\n    tenantId\n    tenantName\n    tenantPackage\n    totalMembers\n    userRole\n  }\n}\n":
    types.ListUserTenantInfoDocument,
  "\nquery FilterUser($input: UserFilterInput!) {\n  filterUser(input: $input) {\n    users {\n      _id\n      createdAt\n      displayName\n      email\n      firstName\n      image\n      lastName\n      location\n      phoneNumber\n      role\n      isSupervisor\n    }\n    total\n    dynamicFilterServer\n    dynamicFilterClient\n  }\n}\n":
    types.FilterUserDocument,
  "\nmutation AcceptTenantInvite($token: String!) {\n  acceptTenantInvite(token: $token)\n}\n":
    types.AcceptTenantInviteDocument,
  "\nmutation AcceptSpaceInvite($token: String!) {\n  acceptSpaceInvite(token: $token)\n}\n":
    types.AcceptSpaceInviteDocument,
  "\nquery getUsersForSpaceInviteList($input: UsersForSpaceInviteListInput!) {\n  getUsersForSpaceInviteList(input: $input) {\n    _id\n    displayName\n    email\n    firstName\n    image\n    lastName\n    role\n  }\n}\n":
    types.GetUsersForSpaceInviteListDocument,
  "\nquery GetSupervisorsForSpaceInviteList($input: UsersForSpaceInviteListInput!) {\n  getSupervisorsForSpaceInviteList(input: $input) {\n    _id\n    displayName\n    email\n    firstName\n    image\n    lastName\n    role\n    isAlreadyIncluded\n  }\n}\n":
    types.GetSupervisorsForSpaceInviteListDocument,
  "\nmutation RemoveSupervisors($input: RemoveSupervisors!) {\n  removeSupervisors(input: $input) {\n    total\n    users {\n      _id\n      displayName\n      email\n      firstName\n      image\n      isSupervisor\n      lastName\n      phoneNumber\n      role\n    }\n  }\n}\n":
    types.RemoveSupervisorsDocument,
  "\n  query TenantEditTheme($tenantId: String!) {\n    getATenantByTenantIdGlobal(tenantId: $tenantId) {\n      _id\n    }\n  }\n":
    types.TenantEditThemeDocument,
  "\n  mutation DisconnectStripeConnect {\n    disconnectStripeConnect {\n      success\n    }\n  }\n":
    types.DisconnectStripeConnectDocument,
  "\n  query SpaceTree {\n    getSpaceTree {\n      _id\n      name\n      slug\n      spaceType\n      membersCount\n      hubSettingInfo {\n        settings {\n          spaceAccess\n        }\n      }\n      children {\n        _id\n        name\n        slug\n        membersCount\n        hubSettingInfo {\n          _id\n          settings{\n            spaceAccess\n          }\n        }\n      }\n    }\n  }\n":
    types.SpaceTreeDocument,
  "\n  query SpaceMessage(\n    $space: String!\n    $user: String\n    $nextToken: String\n    $prevToken: String\n    $order: MessageOrderType\n    $messageId: String\n    $room: String\n    $receiver: String\n    $mediaId: String\n    $parentId: String\n    $blogId: String\n    $meetId: String\n    $getPastMeetUp: Boolean\n    $meetFilter: MeetFilterInput\n    $hubMessageFilterType: HubMessageFilterTypeEnum\n    $channelId: ID\n  ) {\n    listMessagesForSpace(\n      input: {\n        limit: 20\n        order: $order\n        space: $space\n        userId: $user\n        nextToken: $nextToken\n        prevToken: $prevToken\n        messageId: $messageId\n        room: $room\n        receiverId: $receiver\n        mediaId: $mediaId\n        parentId: $parentId\n        blogId: $blogId\n        meetId: $meetId\n        getPastMeetUp: $getPastMeetUp\n        meetFilter: $meetFilter\n        hubMessageFilterType: $hubMessageFilterType\n        channelId: $channelId\n      }\n    ) {\n      nextToken\n      prevToken\n      isFirstPage\n      blogInfo {\n        _id\n        averageRatings\n        myRating\n        ratingsCount\n        totalRatings\n        type\n        title\n        description\n      }\n      mediaInfo {\n        _id\n        averageRatings\n        myRating\n        ratingsCount\n        totalRatings\n        type\n        mediaType\n        name\n        \n        description\n        image\n        thumbnail\n        customThumbnail\n        linkType\n        previewUrl\n      }\n\n      items {\n        ...Message\n      }\n    }\n  }\n":
    types.SpaceMessageDocument,
  "\n  query SpaceMessageGlobal(\n    $tenantId: String!\n    $space: String!\n    $user: String\n    $nextToken: String\n    $prevToken: String\n    $order: MessageOrderType\n    $messageId: String\n    $room: String\n    $receiver: String\n    $mediaId: String\n    $parentId: String\n    $blogId: String\n    $meetId: String\n    $getPastMeetUp: Boolean\n    $meetFilter: MeetFilterInput\n    $hubMessageFilterType: HubMessageFilterTypeEnum\n  ) {\n    listMessagesForSpaceGlobal(\n      input: {\n        limit: 20\n        order: $order\n        space: $space\n        tenantId: $tenantId\n        userId: $user\n        nextToken: $nextToken\n        prevToken: $prevToken\n        messageId: $messageId\n        room: $room\n        receiverId: $receiver\n        mediaId: $mediaId\n        parentId: $parentId\n        blogId: $blogId\n        meetId: $meetId\n        getPastMeetUp: $getPastMeetUp\n        meetFilter: $meetFilter\n        hubMessageFilterType: $hubMessageFilterType\n      }\n    ) {\n      nextToken\n      prevToken\n      isFirstPage\n      blogInfo {\n        _id\n        averageRatings\n        myRating\n        ratingsCount\n        totalRatings\n        type\n        title\n        description\n      }\n      mediaInfo {\n        _id\n        averageRatings\n        myRating\n        ratingsCount\n        totalRatings\n        type\n        mediaType\n        name\n        \n        description\n        image\n        thumbnail\n        customThumbnail\n        linkType\n        previewUrl\n      }\n\n      items {\n        ...Message\n      }\n    }\n  }\n":
    types.SpaceMessageGlobalDocument,
  "\n  subscription OnSpaceMessage($space: String, $tenantId: String!) {\n    onCreateMessageBySpaceId(space: $space, tenantId: $tenantId) {\n      ...SubscriptionMessage\n    }\n  }\n":
    types.OnSpaceMessageDocument,
  "\n  subscription OnHubMessage($chatId: String!, $tenantId: String!) {\n    onCreateHomeMessage(chatId: $chatId, tenantId: $tenantId) {\n      ...SubscriptionMessage\n    }\n  }\n":
    types.OnHubMessageDocument,
  "\n  subscription OnRoomMessage($space: String!, $room: String!) {\n    onCreateMessageByRoom(space: $space, room: $room) {\n      ...SubscriptionMessage\n    }\n  }\n":
    types.OnRoomMessageDocument,
  "\n query GetMessageIdFromMediaId($mediaId: String!) {\n  getMessageIdFromMediaId(mediaId: $mediaId)\n}\n":
    types.GetMessageIdFromMediaIdDocument,
  "\n  mutation CreatePost($input: MessageInput) {\n    createMessage(input: $input) {\n      ...Message\n    }\n  }\n":
    types.CreatePostDocument,
  "\n  mutation EditPost($input: EditMessageInput!) {\n    editAMessage(input: $input) {\n      ...Message\n    }\n  }\n":
    types.EditPostDocument,
  "\n  mutation DeleteAMessage($messageId: String!) {\n    deleteAMessage(messageId: $messageId)\n  }\n":
    types.DeleteAMessageDocument,
  "\n  mutation ToggleReaction($input: AddEmojiInput!) {\n    toggleReaction: addEmojis(input: $input)\n  }\n":
    types.ToggleReactionDocument,
  "\n  query SearchMessage(\n    $space: String!\n    $user: String\n    $nextToken: String\n    $prevToken: String\n    $order: MessageOrderType\n    $messageId: String\n    $room: String\n    $receiver: String\n    $searchTerm: String\n    $fileType: String\n    $userId: String\n    $mediaType: MediaTypeEnum\n  ) {\n    listMessagesForSpace(\n      input: {\n        limit: 20\n        order: $order\n        space: $space\n        userId: $user\n        nextToken: $nextToken\n        prevToken: $prevToken\n        messageId: $messageId\n        room: $room\n        receiverId: $receiver\n        filter: {\n          searchTerm: $searchTerm\n          fileType: $fileType\n          userId: $userId\n          mediaType: $mediaType\n        }\n      }\n    ) {\n      items {\n        _id\n        content\n        createdAt\n        senderInfo {\n          _id\n          firstName\n          lastName\n          displayName\n          image\n        }\n      }\n    }\n  }\n":
    types.SearchMessageDocument,
  "\n  fragment SubscriptionMessage on Message {\n    _id\n    space\n    content\n    plainContent\n    createdAt\n    mediaId\n    blogId\n    senderId\n    chatId\n    isPrivate\n    messageAsAdmin\n    privateMessageReceivers {\n      _id\n    }\n    senderInfo {\n      _id\n      displayName\n      firstName\n      lastName\n      isInMeet\n      image\n    }\n    receiverId\n    files {\n      ...Content\n    }\n    parentId\n    isPinned\n    totalReplies\n    links {\n      ...Content\n    }\n    spaceInfo {\n      slug\n      name\n      spaceType\n    }\n    roomInfo {\n      name\n      slug\n    }\n    meetInfo {\n      ...MeetupFragment\n    }\n    emojis {\n      ...EmojiFragment\n    }\n    channelId\n    tenantId\n    inheritance @client {\n      source\n      link\n      breadcrumb\n    }\n  }\n  fragment MessageFragment on Message {\n    _id\n    space\n    content\n    plainContent\n    createdAt\n    mediaId\n    blogId\n    senderId\n    chatId\n    isPrivate\n    messageAsAdmin\n    privateMessageReceivers{\n      _id\n    }\n    senderInfo {\n      _id\n      displayName\n      firstName\n      lastName\n      isInMeet\n      image\n    }\n    receiverId\n    receiverInfo {\n      _id\n      displayName\n      lastName\n      firstName\n    }\n    files {\n      ...Content\n    }\n    parentId\n    isPinned\n    totalReplies\n    links {\n      ...Content\n    }\n    spaceInfo {\n      slug\n      name\n      spaceType\n    }\n    roomInfo {\n      name\n      slug\n    }\n    meetInfo {\n     ...MeetupFragment\n    }\n    replySiblingParentId {\n      senderInfo {\n        displayName\n        firstName\n        lastName\n        isInMeet\n      }\n    }\n    emojis {\n      ...EmojiFragment\n    }\n    blogInfo {\n      _id\n      title\n    }\n    archiveInfo {\n      _id\n      archiveName\n    }\n    mediaInfo {\n      _id\n      name\n    }\n    chatInfo {\n      _id\n      chatUserName\n    }\n    channelId\n    tenantId\n    inheritance @client {\n      source\n      link\n      breadcrumb\n    }\n  }\n  fragment Message on Message {\n    ...MessageFragment\n    replies {\n      ...MessageFragment\n    }\n  }\n":
    types.SubscriptionMessageFragmentDoc,
  "\n  fragment EmojiFragment on Emoji {\n    name\n    emoji\n    emojiCode\n    emojiCount\n    image\n    skinTone\n    userList {\n      userId {\n        _id\n        displayName\n        firstName\n        lastName\n      }\n    }\n  }\n":
    types.EmojiFragmentFragmentDoc,
  "\n  fragment MeetupFragment on BasicMeetup {\n     meetId\n     startedTime\n      participants {\n        _id\n        displayName\n        firstName\n        image\n        lastName\n      }\n      description\n      name\n      meetupType\n      meetStatus\n      meetNowEndTime\n      slug\n      createdAt\n      _id\n      scheduleMeetMembers {\n          meetingJoinStatus\n        }\n        scheduleMessageSetting {\n          date\n          duration\n          time\n          durationUnit\n        }\n      isJoinable\n  }\n":
    types.MeetupFragmentFragmentDoc,
  "\n  query User($userId: String) {\n    getUserInfo(userId: $userId) {\n      _id\n      displayName\n      email\n      firstName\n      image\n      lastName\n      role\n      location\n      description\n      timeZone\n      postCount\n      phoneNumber\n      title\n      isInMeet\n    }\n  }\n":
    types.UserDocument,
  "\n  query IdentifyUser($input: CheckUserExistenceInput!) {\n    checkUserExistence(input: $input)\n  }\n":
    types.IdentifyUserDocument,
  "\n  mutation UpdateUser($input: EditUser!) {\n    updateUser(input: $input)\n  }\n":
    types.UpdateUserDocument,
  "\n  mutation CreateInvite($input: [NewInviteInput!]!) {\n    createNewInvite(input: $input)\n  }\n":
    types.CreateInviteDocument,
  "\n mutation CreateSupervisorInvite($input: [NewInviteInput!]!) {\n  createSupervisorInvite(input: $input)\n}\n":
    types.CreateSupervisorInviteDocument,
  "\n  mutation CreateTenantUser($input: CreateUserInput!) {\n    createNewUser(input: $input)\n  }\n":
    types.CreateTenantUserDocument,
  "\n  query SpaceRole($spaceId: String!) {\n    getMySpaceRole(spaceId: $spaceId)\n  }\n":
    types.SpaceRoleDocument,
  "\nmutation RemoveUsers($input: RemoveUsersInput!) {\n  removeUsers(input: $input)\n}\n":
    types.RemoveUsersDocument,
  "\n  query UserName($userId: String) {\n    getUserInfo(userId: $userId) {\n      firstName\n      lastName\n    }\n  }\n":
    types.UserNameDocument,
  "\n  fragment ThreadFlow on ThreadSetting {\n    email\n    feedFlow\n    notification\n  }\n\n  fragment SoundSettings on soundSetting {\n    sound {\n      _id\n      soundName\n      url\n      soundType\n    }\n    isTurnedOn\n    soundPercentage\n  }\n\n  fragment SettingAccess on SettingsAccessControlType {\n    access\n    dashboard\n    market\n    monetize\n    participant\n    profile\n    root\n    blogs\n    spaces\n  }\n  fragment SpaceAccess on SpacesAccessControlType {\n    mySpace\n    root\n    spaceHub\n    recommendedSpaces\n  }\n  fragment LibraryAccess on  LibraryAccessControlType {\n     apps\n     canSendAdminMessage\n     isDirectAdmin\n        directMessages\n        meetups {\n          call\n          meet\n          meetNow\n          meeting\n          permalink\n          root\n        }\n        participants\n        rooms\n        shelves {\n          media\n          root\n          shelves\n        }\n        shareScreen\n        whisper\n        stream {\n          comments\n          content\n          mentions\n          messages\n          root\n          savedItems\n        }\n        toolBox {\n          board\n          notes\n          posts\n          root\n          tasks\n    }\n}\n \n":
    types.ThreadFlowFragmentDoc,
  '\n  query UserProfile {\n    getControlSetting(spaceId: "home") {\n      soundControlSettings {\n        direct_message {\n          sound {\n            url\n          }\n          isTurnedOn\n          soundPercentage\n        }\n        direct_meet {\n          sound {\n            url\n          }\n          isTurnedOn\n          soundPercentage\n        }\n        meet_now {\n          sound {\n            url\n          }\n          isTurnedOn\n          soundPercentage\n        }\n        meetings {\n          sound {\n            url\n          }\n          isTurnedOn\n          soundPercentage\n        }\n      }\n      quietHours {\n        from\n        to\n      }\n    }\n  }\n':
    types.UserProfileDocument,
  '\n  query UserNotificationSetting {\n    getControlSetting(spaceId: "home") {\n      notificationControlSetting{\n        activityUpdates\n        systemAlerts\n        remainders\n        promotional\n      }\n      streamControlSetting {\n        streams {\n          ...ThreadFlow\n        }\n        comments {\n          ...ThreadFlow\n        }\n        meetups {\n          ...ThreadFlow\n        }\n      }\n      soundControlSettings {\n        direct_message {\n          ...SoundSettings\n        }\n        direct_meet {\n          ...SoundSettings\n        }\n        meet_now {\n          ...SoundSettings\n        }\n        meetings {\n          ...SoundSettings\n        }\n      }\n      quietHours{\n        from\n        to\n      }\n    }\n  }\n':
    types.UserNotificationSettingDocument,
  "\n  query Ringtones {\n    getAllNotificationsSounds {\n      _id\n      soundName\n      url\n      soundType\n    }\n  }\n":
    types.RingtonesDocument,
  "\n  mutation SetStreamFlow($input: EditAStreamControlSetting!) {\n    editAStreamControlSetting(input: $input) {\n      __typename\n    }\n  }\n":
    types.SetStreamFlowDocument,
  "\n  mutation SetSoundSettings($input: EditASoundControlSetting) {\n    editASoundControlSetting(input: $input) {\n      __typename\n    }\n  }\n":
    types.SetSoundSettingsDocument,
  "\n  query GetAllUsers($input: GetAllMembersOfASpaceInput!) {\n    getAllMembersOfASpace(input: $input) {\n      users {\n        member: userId {\n          _id\n          displayName\n          firstName\n          lastName\n        }\n      }\n    }\n  }\n":
    types.GetAllUsersDocument,
  "\nquery GetAllRecentAndFavoriteUsers($limit: Int) {\n  getAllRecentAndFavoriteUsers(limit: $limit) {\n    favoriteUsers {\n      _id\n      displayName\n      email\n      firstName\n      image\n      isInMeet\n      lastName\n    }\n    recentUsers {\n      _id\n      displayName\n      email\n      firstName\n      image\n      isInMeet\n      lastName\n    }\n  }\n}\n":
    types.GetAllRecentAndFavoriteUsersDocument,
  "\nquery ListRecentContacts($input: RecentContactsInput!) {\n  listRecentContacts(input: $input) {\n    nextToken\n    items {\n      messageType\n      createdAt\n      senderInfo {\n        _id\n        displayName\n        firstName\n        lastName\n        image\n      }\n      spaceInfo {\n        _id\n        slug\n      }\n      chatInfo {\n        _id\n      }\n      meetInfo {\n        _id\n        meetId\n        meetupType\n      }\n      roomInfo {\n        _id\n        slug\n      }\n      space\n    }\n  }\n}\n":
    types.ListRecentContactsDocument,
  "query GetMyAccessInfoGlobal($input: GetMyAccessInfoInput!) {\n  getMyAccessInfoGlobal(input: $input) {\n    entityAccess {\n      library {\n        ...LibraryAccess\n      }\n      settings {\n        ...SettingAccess\n      }\n      spaces {\n        ...SpaceAccess\n      }\n    }\n    tenantAccess {\n      hubAccess {\n        library {\n          ...LibraryAccess\n        }\n        settings {\n          ...SettingAccess\n        }\n        spaces {\n          ...SpaceAccess\n        }\n      }\n      tenantSites\n    }\n  }\n}":
    types.GetMyAccessInfoGlobalDocument,
  "query GetARoleAccessInfoGlobal($input: GetARoleAccessInput!) {\n  getARoleAccessInfoGlobal(input: $input) {\n    entityAccess {\n      library {\n        ...LibraryAccess\n      }\n      settings {\n        ...SettingAccess\n      }\n      spaces {\n        ...SpaceAccess\n      }\n    }\n    tenantAccess {\n      hubAccess {\n        library {\n          ...LibraryAccess\n        }\n        settings {\n          ...SettingAccess\n        }\n        spaces {\n          ...SpaceAccess\n        }\n      }\n      tenantSites\n    }\n  }\n}":
    types.GetARoleAccessInfoGlobalDocument,
  "mutation UpdateRoleAccessInfo($input: UpdateRoleAccessInput!) {\n  updateRoleAccessInfo(input: $input) {\n    entityAccess {\n      library {\n        ...LibraryAccess\n      }\n      settings {\n        ...SettingAccess\n      }\n      spaces {\n        ...SpaceAccess\n      }\n    }\n    tenantAccess {\n      hubAccess {\n        library {\n          ...LibraryAccess\n        }\n        settings {\n          ...SettingAccess\n        }\n        spaces {\n          ...SpaceAccess\n        }\n      }\n      tenantSites\n    }\n  }\n}":
    types.UpdateRoleAccessInfoDocument,
  "query GetRoleList($input: GetMyAccessInfoInput!) {\n  getRoleList(input: $input)\n}":
    types.GetRoleListDocument,
  "query GetAllSupervisors($input: GetAllSupervisor!) {\n  getAllSupervisors(input: $input) {\n    total\n    users {\n      _id\n      displayName\n      email\n      firstName\n      image\n      isSupervisor\n      lastName\n      phoneNumber\n      role\n    }\n  }\n}":
    types.GetAllSupervisorsDocument,
  "query GetAdminRoleSettings($input: GetAdminRoleSettings!) {\n  getAdminRoleSettings(input: $input) {\n    alias\n    profilePicture\n  }\n}":
    types.GetAdminRoleSettingsDocument,
  "mutation UpdateAdminSettings($input: UpdateAdminSettings!) {\n  updateAdminSettings(input: $input) {\n    alias\n    profilePicture\n  }\n}":
    types.UpdateAdminSettingsDocument,
};

/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = gql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function gql(source: string): unknown;

/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetSpaceAlbum($spaceId: ID!) {\n    getSpaceAlbum(spaceId: $spaceId) {\n      spaceId\n      tenantId\n      photoCount\n      photos {\n        _id\n        spaceId\n        tenantId\n        url\n        blurhash\n        mediaType\n        videoLinkUrl\n        caption\n        uploadedBy\n        uploadedAt\n        status\n      }\n    }\n  }\n",
): (typeof documents)["\n  query GetSpaceAlbum($spaceId: ID!) {\n    getSpaceAlbum(spaceId: $spaceId) {\n      spaceId\n      tenantId\n      photoCount\n      photos {\n        _id\n        spaceId\n        tenantId\n        url\n        blurhash\n        mediaType\n        videoLinkUrl\n        caption\n        uploadedBy\n        uploadedAt\n        status\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation AddPhotosToAlbum($spaceId: ID!, $tenantId: ID!, $photos: [PhotoInput!]!) {\n    addPhotosToAlbum(spaceId: $spaceId, tenantId: $tenantId, photos: $photos) {\n      _id\n      spaceId\n      tenantId\n      url\n      blurhash\n      caption\n      uploadedBy\n      uploadedAt\n      status\n    }\n  }\n",
): (typeof documents)["\n  mutation AddPhotosToAlbum($spaceId: ID!, $tenantId: ID!, $photos: [PhotoInput!]!) {\n    addPhotosToAlbum(spaceId: $spaceId, tenantId: $tenantId, photos: $photos) {\n      _id\n      spaceId\n      tenantId\n      url\n      blurhash\n      caption\n      uploadedBy\n      uploadedAt\n      status\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation DeletePhoto($photoId: ID!) {\n    deletePhoto(photoId: $photoId)\n  }\n",
): (typeof documents)["\n  mutation DeletePhoto($photoId: ID!) {\n    deletePhoto(photoId: $photoId)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation AddPhotosToGallery($galleryId: ID!, $spaceId: ID!, $tenantId: ID!, $photos: [PhotoInput!]!) {\n    addPhotosToGallery(galleryId: $galleryId, spaceId: $spaceId, tenantId: $tenantId, photos: $photos) {\n      _id\n      spaceId\n      tenantId\n      url\n      blurhash\n      caption\n      uploadedBy\n      uploadedAt\n      status\n    }\n  }\n",
): (typeof documents)["\n  mutation AddPhotosToGallery($galleryId: ID!, $spaceId: ID!, $tenantId: ID!, $photos: [PhotoInput!]!) {\n    addPhotosToGallery(galleryId: $galleryId, spaceId: $spaceId, tenantId: $tenantId, photos: $photos) {\n      _id\n      spaceId\n      tenantId\n      url\n      blurhash\n      caption\n      uploadedBy\n      uploadedAt\n      status\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation AddGalleryPhotoToAlbum($photoId: ID!, $spaceId: ID!, $tenantId: ID!) {\n    addGalleryPhotoToAlbum(photoId: $photoId, spaceId: $spaceId, tenantId: $tenantId) {\n      _id\n      spaceId\n      tenantId\n      url\n      blurhash\n      caption\n      uploadedBy\n      uploadedAt\n      status\n    }\n  }\n",
): (typeof documents)["\n  mutation AddGalleryPhotoToAlbum($photoId: ID!, $spaceId: ID!, $tenantId: ID!) {\n    addGalleryPhotoToAlbum(photoId: $photoId, spaceId: $spaceId, tenantId: $tenantId) {\n      _id\n      spaceId\n      tenantId\n      url\n      blurhash\n      caption\n      uploadedBy\n      uploadedAt\n      status\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation AddAlbumPhotoToGallery($photoId: ID!, $galleryId: ID!) {\n    addAlbumPhotoToGallery(photoId: $photoId, galleryId: $galleryId) {\n      _id\n      spaceId\n      tenantId\n      url\n      blurhash\n      caption\n      uploadedBy\n      uploadedAt\n      status\n    }\n  }\n",
): (typeof documents)["\n  mutation AddAlbumPhotoToGallery($photoId: ID!, $galleryId: ID!) {\n    addAlbumPhotoToGallery(photoId: $photoId, galleryId: $galleryId) {\n      _id\n      spaceId\n      tenantId\n      url\n      blurhash\n      caption\n      uploadedBy\n      uploadedAt\n      status\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation CreateGallery(\n    $spaceId: ID!\n    $tenantId: ID!\n    $name: String!\n    $description: String\n    $coverPhotoId: ID\n  ) {\n    createGallery(\n      spaceId: $spaceId\n      tenantId: $tenantId\n      name: $name\n      description: $description\n      coverPhotoId: $coverPhotoId\n    ) {\n      _id\n      spaceId\n      tenantId\n      name\n      description\n      coverPhotoId\n      photoCount\n      photos {\n        _id\n        spaceId\n        tenantId\n        url\n        blurhash\n        mediaType\n        videoLinkUrl\n        caption\n        uploadedBy\n        uploadedAt\n        status\n      }\n      isPublished\n      createdBy\n      createdAt\n      updatedAt\n    }\n  }\n",
): (typeof documents)["\n  mutation CreateGallery(\n    $spaceId: ID!\n    $tenantId: ID!\n    $name: String!\n    $description: String\n    $coverPhotoId: ID\n  ) {\n    createGallery(\n      spaceId: $spaceId\n      tenantId: $tenantId\n      name: $name\n      description: $description\n      coverPhotoId: $coverPhotoId\n    ) {\n      _id\n      spaceId\n      tenantId\n      name\n      description\n      coverPhotoId\n      photoCount\n      photos {\n        _id\n        spaceId\n        tenantId\n        url\n        blurhash\n        mediaType\n        videoLinkUrl\n        caption\n        uploadedBy\n        uploadedAt\n        status\n      }\n      isPublished\n      createdBy\n      createdAt\n      updatedAt\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation DeleteGallery($galleryId: ID!) {\n    deleteGallery(galleryId: $galleryId)\n  }\n",
): (typeof documents)["\n  mutation DeleteGallery($galleryId: ID!) {\n    deleteGallery(galleryId: $galleryId)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation UpdatePhoto($photoId: ID!, $input: UpdatePhotoInput!) {\n    updatePhoto(photoId: $photoId, input: $input) {\n      _id\n      url\n      caption\n      description\n      tags\n      status\n    }\n  }\n",
): (typeof documents)["\n  mutation UpdatePhoto($photoId: ID!, $input: UpdatePhotoInput!) {\n    updatePhoto(photoId: $photoId, input: $input) {\n      _id\n      url\n      caption\n      description\n      tags\n      status\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation RecordGalleryView($input: RecordGalleryViewInput!) {\n    recordGalleryView(input: $input) {\n      galleryId\n      sourceType\n      viewedAt\n    }\n  }\n",
): (typeof documents)["\n  mutation RecordGalleryView($input: RecordGalleryViewInput!) {\n    recordGalleryView(input: $input) {\n      galleryId\n      sourceType\n      viewedAt\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetGalleryViews($galleryId: ID!) {\n    getGalleryViews(galleryId: $galleryId) {\n      galleryId\n      userId\n      sourceType\n      ref\n      viewedAt\n    }\n  }\n",
): (typeof documents)["\n  query GetGalleryViews($galleryId: ID!) {\n    getGalleryViews(galleryId: $galleryId) {\n      galleryId\n      userId\n      sourceType\n      ref\n      viewedAt\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation PublishGallery($galleryId: ID!, $isPublished: Boolean!) {\n    publishGallery(galleryId: $galleryId, isPublished: $isPublished) {\n      _id\n      name\n      isPublished\n      updatedAt\n    }\n  }\n",
): (typeof documents)["\n  mutation PublishGallery($galleryId: ID!, $isPublished: Boolean!) {\n    publishGallery(galleryId: $galleryId, isPublished: $isPublished) {\n      _id\n      name\n      isPublished\n      updatedAt\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query Breadcrumb($space: String!, $room: String, $meetup: ID, $bRoom: ID, $chatId: String) {\n    getBreadCrumb(\n      input: { space: $space, room: $room, meetUp: $meetup, bRoom: $bRoom, chatId: $chatId }\n    ) {\n      space {\n        name\n        slug\n        spaceType\n      }\n      room {\n        name\n        slug\n      }\n      meetup {\n        slug\n        name\n      }\n      bRoom {\n        slug\n        name\n      }\n      chatUserName\n    }\n  }\n",
): (typeof documents)["\n  query Breadcrumb($space: String!, $room: String, $meetup: ID, $bRoom: ID, $chatId: String) {\n    getBreadCrumb(\n      input: { space: $space, room: $room, meetUp: $meetup, bRoom: $bRoom, chatId: $chatId }\n    ) {\n      space {\n        name\n        slug\n        spaceType\n      }\n      room {\n        name\n        slug\n      }\n      meetup {\n        slug\n        name\n      }\n      bRoom {\n        slug\n        name\n      }\n      chatUserName\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment Application on Application {\n    _id\n    slug\n    name\n    description\n    logo\n  }\n  fragment ApplicationSetting on ApplicationSetting {\n    _id\n    appId {\n      ...Application\n    }\n    isTurnedOn\n    installedAt\n  }\n",
): (typeof documents)["\n  fragment Application on Application {\n    _id\n    slug\n    name\n    description\n    logo\n  }\n  fragment ApplicationSetting on ApplicationSetting {\n    _id\n    appId {\n      ...Application\n    }\n    isTurnedOn\n    installedAt\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query InstalledApps($input: ApplicationSettingInput!) {\n    getAllInstalledApps(input: $input) {\n      ...ApplicationSetting\n    }\n  }\n",
): (typeof documents)["\n  query InstalledApps($input: ApplicationSettingInput!) {\n    getAllInstalledApps(input: $input) {\n      ...ApplicationSetting\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query RecommendedApps($input: ApplicationSettingInput!) {\n    getAllRecommendedApps(input: $input) {\n      ...ApplicationSetting\n    }\n  }\n",
): (typeof documents)["\n  query RecommendedApps($input: ApplicationSettingInput!) {\n    getAllRecommendedApps(input: $input) {\n      ...ApplicationSetting\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query AppDetails($slug: String!) {\n    getApplicationBySlugForAdmin(slug: $slug) {\n      ...Application\n    }\n  }\n",
): (typeof documents)["\n  query AppDetails($slug: String!) {\n    getApplicationBySlugForAdmin(slug: $slug) {\n      ...Application\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query AppSettingId($input: GetApplicationSettingIdInput!) {\n    getApplicationSettingId(input: $input)\n  }\n",
): (typeof documents)["\n  query AppSettingId($input: GetApplicationSettingIdInput!) {\n    getApplicationSettingId(input: $input)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation UpdateAnApplicationSettingForUser($input: EditApplicationSetting!) {\n    updateAnApplicationSettingForUser(input: $input) {\n      ...ApplicationSetting\n    }\n  }\n",
): (typeof documents)["\n  mutation UpdateAnApplicationSettingForUser($input: EditApplicationSetting!) {\n    updateAnApplicationSettingForUser(input: $input) {\n      ...ApplicationSetting\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation DeleteAnApplicationForUser($appSettingId: String!) {\n    deleteAnApplicationForUser(appSettingId: $appSettingId)\n  }\n",
): (typeof documents)["\n  mutation DeleteAnApplicationForUser($appSettingId: String!) {\n    deleteAnApplicationForUser(appSettingId: $appSettingId)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment Blog on SpaceBlog {\n    _id\n    title\n    body\n    draftBody\n    description\n    createdAt\n    updatedAt\n    coverImage\n    customThumbnail\n    averageRatings\n    ratingsCount\n    totalRatings\n    myRating\n    type\n    commentCounts\n\t\tviewCounts\n    isPublished\n    publishDate\n    commentCounts\n\t\tviewCounts\n    publishDate\n    author {\n      _id\n      firstName\n      lastName\n      displayName\n    }\n    spaceId {\n      name\n      name\n      slug\n      spaceType\n    }\n  }\n",
): (typeof documents)["\n  fragment Blog on SpaceBlog {\n    _id\n    title\n    body\n    draftBody\n    description\n    createdAt\n    updatedAt\n    coverImage\n    customThumbnail\n    averageRatings\n    ratingsCount\n    totalRatings\n    myRating\n    type\n    commentCounts\n\t\tviewCounts\n    isPublished\n    publishDate\n    commentCounts\n\t\tviewCounts\n    publishDate\n    author {\n      _id\n      firstName\n      lastName\n      displayName\n    }\n    spaceId {\n      name\n      name\n      slug\n      spaceType\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation CreateBlog($input: CreateNewSpaceBlog!) {\n    createNewSpaceBlog(input: $input) {\n      ...Blog\n    }\n  }\n",
): (typeof documents)["\n  mutation CreateBlog($input: CreateNewSpaceBlog!) {\n    createNewSpaceBlog(input: $input) {\n      ...Blog\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation EditBlog($input: EditSpaceBlog!) {\n    editASpaceBlog(input: $input) {\n      ...Blog\n    }\n  }\n",
): (typeof documents)["\n  mutation EditBlog($input: EditSpaceBlog!) {\n    editASpaceBlog(input: $input) {\n      ...Blog\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation DeleteBlog($input: GetASpaceBlogById!) {\n    deleteSpaceBlog(input: $input)\n  }\n",
): (typeof documents)["\n  mutation DeleteBlog($input: GetASpaceBlogById!) {\n    deleteSpaceBlog(input: $input)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query Blogs($input: GetAllSpaceBlogInput!) {\n    getAllSpaceBlogs(input: $input) {\n      blogs {\n        ...Blog\n      }\n      total\n    }\n  }\n",
): (typeof documents)["\n  query Blogs($input: GetAllSpaceBlogInput!) {\n    getAllSpaceBlogs(input: $input) {\n      blogs {\n        ...Blog\n      }\n      total\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetASpaceBlogById($input: GetASpaceBlogById!) {\n    getASpaceBlogById(input: $input) {\n      ...Blog\n    }\n  }\n",
): (typeof documents)["\n  query GetASpaceBlogById($input: GetASpaceBlogById!) {\n    getASpaceBlogById(input: $input) {\n      ...Blog\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query BlogMeta($input: GetASpaceBlogById!) {\n    getASpaceBlogById(input: $input) {\n      title\n    }\n  }\n",
): (typeof documents)["\n  query BlogMeta($input: GetASpaceBlogById!) {\n    getASpaceBlogById(input: $input) {\n      title\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetAllPopularBlogs($input: GetSpaceInput!) {\n    getAllPopularBlogs(input: $input) {\n      blogs {\n        ...Blog\n        approveStatus {\n          publishedAt\n        }\n      }\n    }\n  }\n",
): (typeof documents)["\n  query GetAllPopularBlogs($input: GetSpaceInput!) {\n    getAllPopularBlogs(input: $input) {\n      blogs {\n        ...Blog\n        approveStatus {\n          publishedAt\n        }\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetAllFeaturedBlogs($input: GetSpaceInput!) {\n    getAllFeaturedBlogs(input: $input) {\n      blogs {\n        ...Blog\n        approveStatus {\n          publishedAt\n        }\n      }\n    }\n  }\n",
): (typeof documents)["\n  query GetAllFeaturedBlogs($input: GetSpaceInput!) {\n    getAllFeaturedBlogs(input: $input) {\n      blogs {\n        ...Blog\n        approveStatus {\n          publishedAt\n        }\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetAllRecentBlogs($input: GetSpaceInput!) {\n    getAllRecentBlogs(input: $input) {\n      blogs {\n        ...Blog\n        approveStatus {\n          publishedAt\n        }\n      }\n    }\n  }\n",
): (typeof documents)["\n  query GetAllRecentBlogs($input: GetSpaceInput!) {\n    getAllRecentBlogs(input: $input) {\n      blogs {\n        ...Blog\n        approveStatus {\n          publishedAt\n        }\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query SpaceForBlogHub($input: SpacesWithPublishedBlogsInput!) {\n    getSpacesWithPublishedBlogs(input: $input) {\n      _id\n      name\n      slug\n      blogsCount\n    }\n  }\n",
): (typeof documents)["\n  query SpaceForBlogHub($input: SpacesWithPublishedBlogsInput!) {\n    getSpacesWithPublishedBlogs(input: $input) {\n      _id\n      name\n      slug\n      blogsCount\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query BlogForApproval($input: GetAllSubmittedToHubBlogInput!) {\n    getAllSubmittedBlogsToHub(input: $input) {\n      blogs {\n        ...Blog\n        approveStatus {\n          currentStatus\n        }\n        contextId\n      }\n      total\n    }\n  }\n",
): (typeof documents)["\n  query BlogForApproval($input: GetAllSubmittedToHubBlogInput!) {\n    getAllSubmittedBlogsToHub(input: $input) {\n      blogs {\n        ...Blog\n        approveStatus {\n          currentStatus\n        }\n        contextId\n      }\n      total\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query BlogForm($input: GetASpaceBlogById!) {\n    getASpaceBlogById(input: $input) {\n      _id\n      title\n      draftBody\n      description\n      blogAccess\n      accessStatus\n      keywords\n      customThumbnail\n      coverImage\n      publishDate\n      approveStatus {\n        submittedAt\n        publishedAt\n        currentStatus\n        approvedAt\n      }\n      author {\n        _id\n        firstName\n        lastName\n        displayName\n      }\n    }\n  }\n",
): (typeof documents)["\n  query BlogForm($input: GetASpaceBlogById!) {\n    getASpaceBlogById(input: $input) {\n      _id\n      title\n      draftBody\n      description\n      blogAccess\n      accessStatus\n      keywords\n      customThumbnail\n      coverImage\n      publishDate\n      approveStatus {\n        submittedAt\n        publishedAt\n        currentStatus\n        approvedAt\n      }\n      author {\n        _id\n        firstName\n        lastName\n        displayName\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation ApproveBlogForHub($input: ApproveBlogForHub!) {\n    approveBlogForHub(input: $input)\n  }\n",
): (typeof documents)["\n  mutation ApproveBlogForHub($input: ApproveBlogForHub!) {\n    approveBlogForHub(input: $input)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation PublishBlogForHub($input: ApproveBlogForHub!) {\n    publishBlogForHub(input: $input)\n  }\n",
): (typeof documents)["\n  mutation PublishBlogForHub($input: ApproveBlogForHub!) {\n    publishBlogForHub(input: $input)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query BlogStatus($input: GetAllSpaceBlogInput!) {\n    getBlogStatusInfo(input: $input) {\n      draftCount\n      publishedCount\n      scheduleCount\n    }\n  }\n",
): (typeof documents)["\n  query BlogStatus($input: GetAllSpaceBlogInput!) {\n    getBlogStatusInfo(input: $input) {\n      draftCount\n      publishedCount\n      scheduleCount\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment DMEmojiUpdate on Message {\n    emojis {\n      name\n      emoji\n      emojiCode\n      emojiCount\n      image\n      skinTone\n      userList {\n        userId {\n          _id\n          displayName\n          firstName\n          lastName\n        }\n      }\n    }\n  }\n",
): (typeof documents)["\n  fragment DMEmojiUpdate on Message {\n    emojis {\n      name\n      emoji\n      emojiCode\n      emojiCount\n      image\n      skinTone\n      userList {\n        userId {\n          _id\n          displayName\n          firstName\n          lastName\n        }\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment EmojiUpdate on Message {\n    emojis {\n      name\n      emoji\n      emojiCode\n      emojiCount\n      image\n      skinTone\n      userList {\n        userId {\n          _id\n          displayName\n          firstName\n          lastName\n        }\n      }\n    }\n  }\n",
): (typeof documents)["\n  fragment EmojiUpdate on Message {\n    emojis {\n      name\n      emoji\n      emojiCode\n      emojiCount\n      image\n      skinTone\n      userList {\n        userId {\n          _id\n          displayName\n          firstName\n          lastName\n        }\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetSpaceChannels($spaceId: ID!, $tenantId: ID!) {\n    getSpaceChannels(spaceId: $spaceId, tenantId: $tenantId) {\n      _id\n      spaceId\n      tenantId\n      name\n      slug\n      description\n      createdBy\n      createdAt\n      updatedAt\n    }\n  }\n",
): (typeof documents)["\n  query GetSpaceChannels($spaceId: ID!, $tenantId: ID!) {\n    getSpaceChannels(spaceId: $spaceId, tenantId: $tenantId) {\n      _id\n      spaceId\n      tenantId\n      name\n      slug\n      description\n      createdBy\n      createdAt\n      updatedAt\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation CreateChannel($input: CreateChannelInput!) {\n    createChannel(input: $input) {\n      _id\n      spaceId\n      tenantId\n      name\n      slug\n      description\n      createdBy\n      createdAt\n      updatedAt\n    }\n  }\n",
): (typeof documents)["\n  mutation CreateChannel($input: CreateChannelInput!) {\n    createChannel(input: $input) {\n      _id\n      spaceId\n      tenantId\n      name\n      slug\n      description\n      createdBy\n      createdAt\n      updatedAt\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation UpdateChannel($channelId: ID!, $input: UpdateChannelInput!) {\n    updateChannel(channelId: $channelId, input: $input) {\n      _id\n      name\n      slug\n      description\n      updatedAt\n    }\n  }\n",
): (typeof documents)["\n  mutation UpdateChannel($channelId: ID!, $input: UpdateChannelInput!) {\n    updateChannel(channelId: $channelId, input: $input) {\n      _id\n      name\n      slug\n      description\n      updatedAt\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation DeleteChannel($channelId: ID!) {\n    deleteChannel(channelId: $channelId)\n  }\n",
): (typeof documents)["\n  mutation DeleteChannel($channelId: ID!) {\n    deleteChannel(channelId: $channelId)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetAllGroupsForATenant {\n  getAllGroupsForATenant {\n    _id\n    description\n    groupName \n    itemCount\n    items\n    liveFilters\n    slug\n    dynamicFilter {\n      dynamicFilterClient\n      dynamicFilterServer\n    }\n  }\n}\n",
): (typeof documents)["\n  query GetAllGroupsForATenant {\n  getAllGroupsForATenant {\n    _id\n    description\n    groupName \n    itemCount\n    items\n    liveFilters\n    slug\n    dynamicFilter {\n      dynamicFilterClient\n      dynamicFilterServer\n    }\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetAllGroupsForASpace($input: GetAllGroupsForASpaceInput!) {\n  getAllGroupsForASpace(input: $input) {\n    _id\n    description\n    groupName\n    items\n    itemCount\n    liveFilters\n    slug\n    dynamicFilter {\n      dynamicFilterClient\n      dynamicFilterServer\n    }\n  }\n}\n",
): (typeof documents)["\n  query GetAllGroupsForASpace($input: GetAllGroupsForASpaceInput!) {\n  getAllGroupsForASpace(input: $input) {\n    _id\n    description\n    groupName\n    items\n    itemCount\n    liveFilters\n    slug\n    dynamicFilter {\n      dynamicFilterClient\n      dynamicFilterServer\n    }\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation CreateNewGroup($input: GroupInput!) {\n  createNewGroup(input: $input) {\n    _id\n    description\n    groupName\n    itemCount\n    items\n    liveFilters\n    slug\n    dynamicFilter {\n      dynamicFilterClient\n      dynamicFilterServer\n    }\n  }\n}\n",
): (typeof documents)["\n  mutation CreateNewGroup($input: GroupInput!) {\n  createNewGroup(input: $input) {\n    _id\n    description\n    groupName\n    itemCount\n    items\n    liveFilters\n    slug\n    dynamicFilter {\n      dynamicFilterClient\n      dynamicFilterServer\n    }\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation AddOrRemoveItemsOnGroups($input: AddOrRemoveItemsOnAGroupInput!) {\n  addOrRemoveItemsOnGroups(input: $input) {\n    _id\n    groupName\n    itemCount\n    items\n    slug\n  }\n}\n",
): (typeof documents)["\n  mutation AddOrRemoveItemsOnGroups($input: AddOrRemoveItemsOnAGroupInput!) {\n  addOrRemoveItemsOnGroups(input: $input) {\n    _id\n    groupName\n    itemCount\n    items\n    slug\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n mutation UpdateAGroup($input: EditGroup!) {\n  updateAGroup(input: $input) {\n    _id\n    description\n    groupName\n    items\n    itemCount\n    liveFilters\n    slug\n    dynamicFilter {\n      dynamicFilterClient\n      dynamicFilterServer\n    }\n  }\n}\n",
): (typeof documents)["\n mutation UpdateAGroup($input: EditGroup!) {\n  updateAGroup(input: $input) {\n    _id\n    description\n    groupName\n    items\n    itemCount\n    liveFilters\n    slug\n    dynamicFilter {\n      dynamicFilterClient\n      dynamicFilterServer\n    }\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n mutation DeleteAGroup($input: GroupItemsInput!) {\n  deleteAGroup(input: $input)\n}\n",
): (typeof documents)["\n mutation DeleteAGroup($input: GroupItemsInput!) {\n  deleteAGroup(input: $input)\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n query ViewItemsInAUserGroup($input: ViewGroupItemsInput!) {\n  viewItemsInAUserGroup(input: $input) {\n    users {\n      _id\n      createdAt\n      displayName\n      email\n      firstName\n      image\n      lastName\n      location\n      phoneNumber\n      role\n    }\n    total\n    dynamicFilterServer\n    dynamicFilterClient\n  }\n}\n",
): (typeof documents)["\n query ViewItemsInAUserGroup($input: ViewGroupItemsInput!) {\n  viewItemsInAUserGroup(input: $input) {\n    users {\n      _id\n      createdAt\n      displayName\n      email\n      firstName\n      image\n      lastName\n      location\n      phoneNumber\n      role\n    }\n    total\n    dynamicFilterServer\n    dynamicFilterClient\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GroupMembers($input: ViewGroupItemsInput!) {\n    viewItemsInAUserGroup(input: $input) {\n      users {\n        _id\n        createdAt\n        displayName\n        email\n        firstName\n        image\n        lastName\n        location\n        phoneNumber\n        role\n      }\n      total\n    }\n  }\n",
): (typeof documents)["\n  query GroupMembers($input: ViewGroupItemsInput!) {\n    viewItemsInAUserGroup(input: $input) {\n      users {\n        _id\n        createdAt\n        displayName\n        email\n        firstName\n        image\n        lastName\n        location\n        phoneNumber\n        role\n      }\n      total\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetAdminId($input: AdminChatReferenceContext!) {\n    getAdminChatReference(input: $input)\n  }\n",
): (typeof documents)["\n  query GetAdminId($input: AdminChatReferenceContext!) {\n    getAdminChatReference(input: $input)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation JoinSpaceRequest($input: RequestAccessInput!) {\n    requestSpaceAccess(input: $input)\n  }\n",
): (typeof documents)["\n  mutation JoinSpaceRequest($input: RequestAccessInput!) {\n    requestSpaceAccess(input: $input)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation AcceptRequestAccess($inviteId: String!) {\n    acceptRequestAccess(inviteId: $inviteId)\n  }\n",
): (typeof documents)["\n  mutation AcceptRequestAccess($inviteId: String!) {\n    acceptRequestAccess(inviteId: $inviteId)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation CancelRequestSpaceAccess($inviteId: String!) {\n    cancelRequestSpaceAccess(inviteId: $inviteId)\n  }\n",
): (typeof documents)["\n  mutation CancelRequestSpaceAccess($inviteId: String!) {\n    cancelRequestSpaceAccess(inviteId: $inviteId)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetAllFavoriteEntities($input: GetSpaceInput!) {\n    getAllFavoriteEntities(input: $input) {\n      entities {\n        _id\n        name\n        slug\n        entityType\n        spaceType\n        image {\n          hash\n          url\n        }\n        memberCount\n        room {\n          slug\n          name\n          _id\n        }\n        space {\n          _id\n          slug\n          name\n          description\n        }\n      }\n      total\n    }\n  }\n",
): (typeof documents)["\n  query GetAllFavoriteEntities($input: GetSpaceInput!) {\n    getAllFavoriteEntities(input: $input) {\n      entities {\n        _id\n        name\n        slug\n        entityType\n        spaceType\n        image {\n          hash\n          url\n        }\n        memberCount\n        room {\n          slug\n          name\n          _id\n        }\n        space {\n          _id\n          slug\n          name\n          description\n        }\n      }\n      total\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation ToggleFavourite($input: AddToFavoriteListInput!) {\n    addOrRemoveAnEntityToFavoriteList(input: $input) {\n      entities {\n        _id\n      }\n    }\n  }\n",
): (typeof documents)["\n  mutation ToggleFavourite($input: AddToFavoriteListInput!) {\n    addOrRemoveAnEntityToFavoriteList(input: $input) {\n      entities {\n        _id\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetFavouriteStatus($input: SpaceHubSettingInput!) {\n    checkIfItemAddedToFavoriteList(input: $input)\n  }\n",
): (typeof documents)["\n  query GetFavouriteStatus($input: SpaceHubSettingInput!) {\n    checkIfItemAddedToFavoriteList(input: $input)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment UserBasic on UserProfile {\n    _id\n    displayName\n    firstName\n    email\n    lastName\n    role\n  }\n",
): (typeof documents)["\n  fragment UserBasic on UserProfile {\n    _id\n    displayName\n    firstName\n    email\n    lastName\n    role\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetUserAndGroupData($input: MentionListFilter!) {\n    getUserAndGroupData(input: $input) {\n      _id\n      isGroup\n      name\n      firstName\n      lastName\n    }\n  }\n",
): (typeof documents)["\n  query GetUserAndGroupData($input: MentionListFilter!) {\n    getUserAndGroupData(input: $input) {\n      _id\n      isGroup\n      name\n      firstName\n      lastName\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment Content on MediaDataType {\n    _id\n    name\n    url\n    image\n    downloadUrl\n    loading\n    type\n    mediaType\n    previewUrl\n    size\n    thumbnail\n    linkMetaData {\n      canEmbed\n      platform {\n        name\n        favicon\n      }\n    }\n  }\n",
): (typeof documents)["\n  fragment Content on MediaDataType {\n    _id\n    name\n    url\n    image\n    downloadUrl\n    loading\n    type\n    mediaType\n    previewUrl\n    size\n    thumbnail\n    linkMetaData {\n      canEmbed\n      platform {\n        name\n        favicon\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query Contents(\n    $limit: Int!\n    $space: String!\n    $room: String\n    $nextToken: String\n    $sortBy: FileBundleSortEnum\n    $mediaType: MediaTypeEnum\n    $searchTerm: String\n    $fileType: String\n    $userId: String\n    $chatId: String\n    $meetId: String\n  ) {\n    listUserFileBundle(\n      input: {\n        limit: $limit\n        space: $space\n        room: $room\n        chatId: $chatId\n        meetId: $meetId\n        filter: {\n          mediaType: $mediaType\n          searchTerm: $searchTerm\n          fileType: $fileType\n          userId: $userId\n        }\n        sortBy: $sortBy\n        nextToken: $nextToken\n      }\n    ) {\n      mediaData {\n        ...Content\n        type\n        location\n        size\n        customThumbnail\n        linkType\n          blogId\n        spaceInfo {\n          name\n          slug\n          spaceType\n          _id\n        }\n        roomInfo {\n          name\n          slug\n          _id\n        }\n        senderInfo {\n          image\n          displayName\n          firstName\n          lastName\n          _id\n        }\n        previewUrl\n        createdAt\n        modifiedAt\n      }\n      nextToken\n    }\n  }\n",
): (typeof documents)["\n  query Contents(\n    $limit: Int!\n    $space: String!\n    $room: String\n    $nextToken: String\n    $sortBy: FileBundleSortEnum\n    $mediaType: MediaTypeEnum\n    $searchTerm: String\n    $fileType: String\n    $userId: String\n    $chatId: String\n    $meetId: String\n  ) {\n    listUserFileBundle(\n      input: {\n        limit: $limit\n        space: $space\n        room: $room\n        chatId: $chatId\n        meetId: $meetId\n        filter: {\n          mediaType: $mediaType\n          searchTerm: $searchTerm\n          fileType: $fileType\n          userId: $userId\n        }\n        sortBy: $sortBy\n        nextToken: $nextToken\n      }\n    ) {\n      mediaData {\n        ...Content\n        type\n        location\n        size\n        customThumbnail\n        linkType\n          blogId\n        spaceInfo {\n          name\n          slug\n          spaceType\n          _id\n        }\n        roomInfo {\n          name\n          slug\n          _id\n        }\n        senderInfo {\n          image\n          displayName\n          firstName\n          lastName\n          _id\n        }\n        previewUrl\n        createdAt\n        modifiedAt\n      }\n      nextToken\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  subscription OnThumbnailUploadConfirmed($id: ID!) {\n    onThumbnailUploadConfirmed(_id: $id) {\n      _id\n      name\n      url\n      image\n      thumbnail\n      downloadUrl\n      loading\n      type\n      mediaType\n    }\n  }\n",
): (typeof documents)["\n  subscription OnThumbnailUploadConfirmed($id: ID!) {\n    onThumbnailUploadConfirmed(_id: $id) {\n      _id\n      name\n      url\n      image\n      thumbnail\n      downloadUrl\n      loading\n      type\n      mediaType\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetContent($mediaId: String!) {\n    getAMediaData(mediaId: $mediaId) {\n      ...Content\n    }\n  }\n",
): (typeof documents)["\n  query GetContent($mediaId: String!) {\n    getAMediaData(mediaId: $mediaId) {\n      ...Content\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment Chat on ChatInfo {\n    chatUserName\n    chatLogo\n    userList {\n      _id\n      displayName\n      email\n    }\n  }\n  fragment Conversation on ChatData {\n    _id\n    chatId\n    senderId\n    chatInfo {\n      ...Chat\n    }\n    plainContent\n    createdAt\n  }\n",
): (typeof documents)["\n  fragment Chat on ChatInfo {\n    chatUserName\n    chatLogo\n    userList {\n      _id\n      displayName\n      email\n    }\n  }\n  fragment Conversation on ChatData {\n    _id\n    chatId\n    senderId\n    chatInfo {\n      ...Chat\n    }\n    plainContent\n    createdAt\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment SubscriptionDirectMessage on Message {\n    _id\n    content\n    createdAt\n    plainContent\n    files {\n      ...Content\n    }\n    links {\n      ...Content\n    }\n    emojis {\n      ...EmojiFragment\n    }\n    senderId\n    senderInfo {\n      _id\n      displayName\n      lastName\n      firstName\n      image\n    }\n    inviteInfo {\n      status\n      inviteType\n    }\n    tenantId\n    parentId\n    totalReplies\n    chatId\n    adminSenderInfo {\n      _id\n      displayName\n      lastName\n      firstName\n      image\n    }\n    meetInfo {\n      ...MeetupFragment\n    }\n    inheritance @client {\n      source\n      link\n      breadcrumb\n    }\n  }\n  fragment DirectMessageFragment on Message {\n    _id\n    content\n    createdAt\n    plainContent\n    files {\n      ...Content\n    }\n    links {\n      ...Content\n    }\n    meetInfo {\n      ...MeetupFragment\n    }\n    replySiblingParentId {\n      senderInfo {\n        displayName\n        lastName\n        firstName\n      }\n    }\n    emojis {\n      ...EmojiFragment\n    }\n    senderId\n    senderInfo {\n      _id\n      displayName\n      lastName\n      firstName\n      image\n    }\n    inviteInfo {\n      status\n      inviteType\n    }\n    tenantId\n    parentId\n    totalReplies\n    chatId\n    chatInfo {\n      ...Chat\n    }\n    adminSenderInfo {\n      _id\n      displayName\n      lastName\n      firstName\n      image\n    }\n    inheritance @client {\n      source\n      link\n      breadcrumb\n    }\n  }\n  fragment DirectMessage on Message {\n    ...DirectMessageFragment\n    replies {\n      ...DirectMessageFragment\n    }\n  }\n",
): (typeof documents)["\n  fragment SubscriptionDirectMessage on Message {\n    _id\n    content\n    createdAt\n    plainContent\n    files {\n      ...Content\n    }\n    links {\n      ...Content\n    }\n    emojis {\n      ...EmojiFragment\n    }\n    senderId\n    senderInfo {\n      _id\n      displayName\n      lastName\n      firstName\n      image\n    }\n    inviteInfo {\n      status\n      inviteType\n    }\n    tenantId\n    parentId\n    totalReplies\n    chatId\n    adminSenderInfo {\n      _id\n      displayName\n      lastName\n      firstName\n      image\n    }\n    meetInfo {\n      ...MeetupFragment\n    }\n    inheritance @client {\n      source\n      link\n      breadcrumb\n    }\n  }\n  fragment DirectMessageFragment on Message {\n    _id\n    content\n    createdAt\n    plainContent\n    files {\n      ...Content\n    }\n    links {\n      ...Content\n    }\n    meetInfo {\n      ...MeetupFragment\n    }\n    replySiblingParentId {\n      senderInfo {\n        displayName\n        lastName\n        firstName\n      }\n    }\n    emojis {\n      ...EmojiFragment\n    }\n    senderId\n    senderInfo {\n      _id\n      displayName\n      lastName\n      firstName\n      image\n    }\n    inviteInfo {\n      status\n      inviteType\n    }\n    tenantId\n    parentId\n    totalReplies\n    chatId\n    chatInfo {\n      ...Chat\n    }\n    adminSenderInfo {\n      _id\n      displayName\n      lastName\n      firstName\n      image\n    }\n    inheritance @client {\n      source\n      link\n      breadcrumb\n    }\n  }\n  fragment DirectMessage on Message {\n    ...DirectMessageFragment\n    replies {\n      ...DirectMessageFragment\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query DirectConversations($input: ChatUsersQueryInput!) {\n    listChatData(input: $input) {\n      nextToken\n      participants {\n        ...Conversation\n      }\n    }\n  }\n",
): (typeof documents)["\n  query DirectConversations($input: ChatUsersQueryInput!) {\n    listChatData(input: $input) {\n      nextToken\n      participants {\n        ...Conversation\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  subscription OnCreateDirectMessages(\n    $tenantId: String!\n    $receiverId: String!\n  ) {\n    onCreateDirectMessages(tenantId: $tenantId, receiverId: $receiverId) {\n      ...Conversation\n    }\n  }\n",
): (typeof documents)["\n  subscription OnCreateDirectMessages(\n    $tenantId: String!\n    $receiverId: String!\n  ) {\n    onCreateDirectMessages(tenantId: $tenantId, receiverId: $receiverId) {\n      ...Conversation\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query AdminMessage(\n    $nextToken: String\n    $prevToken: String\n    $order: MessageOrderType\n    $space: String!\n    $room: String\n    $chatId: String\n    $parentId: String\n    $filter: AdminMessageFilter\n  ) {\n    listAdminMessages(\n      input: {\n        adminMessageFilter: $filter\n        spaceMessageInput: {\n          limit: 20\n          order: $order\n          space: $space\n          room: $room\n          nextToken: $nextToken\n          prevToken: $prevToken\n          chatId: $chatId\n          parentId: $parentId\n        }\n      }\n    ) {\n      isFirstPage\n      chatId\n      nextToken\n      prevToken\n      items {\n        ...DirectMessage\n      }\n    }\n  }\n",
): (typeof documents)["\n  query AdminMessage(\n    $nextToken: String\n    $prevToken: String\n    $order: MessageOrderType\n    $space: String!\n    $room: String\n    $chatId: String\n    $parentId: String\n    $filter: AdminMessageFilter\n  ) {\n    listAdminMessages(\n      input: {\n        adminMessageFilter: $filter\n        spaceMessageInput: {\n          limit: 20\n          order: $order\n          space: $space\n          room: $room\n          nextToken: $nextToken\n          prevToken: $prevToken\n          chatId: $chatId\n          parentId: $parentId\n        }\n      }\n    ) {\n      isFirstPage\n      chatId\n      nextToken\n      prevToken\n      items {\n        ...DirectMessage\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query DirectMessage(\n    $nextToken: String\n    $prevToken: String\n    $order: MessageOrderType\n    $space: String!\n    $room: String\n    $chatId: String\n    $messageId: String\n    $mediaId: String\n    $parentId: String\n    $blogId: String\n    $isAdminList: Boolean\n  ) {\n    listDirectMessagesForAUser(\n      input: {\n        limit: 20\n        order: $order\n        space: $space\n        nextToken: $nextToken\n        prevToken: $prevToken\n        messageId: $messageId\n        room: $room\n        chatId: $chatId\n        mediaId: $mediaId\n        parentId: $parentId\n        blogId: $blogId\n        isAdminList: $isAdminList\n      }\n    ) {\n      isFirstPage\n      chatId\n      nextToken\n      prevToken\n      items {\n        ...DirectMessage\n      }\n    }\n  }\n",
): (typeof documents)["\n  query DirectMessage(\n    $nextToken: String\n    $prevToken: String\n    $order: MessageOrderType\n    $space: String!\n    $room: String\n    $chatId: String\n    $messageId: String\n    $mediaId: String\n    $parentId: String\n    $blogId: String\n    $isAdminList: Boolean\n  ) {\n    listDirectMessagesForAUser(\n      input: {\n        limit: 20\n        order: $order\n        space: $space\n        nextToken: $nextToken\n        prevToken: $prevToken\n        messageId: $messageId\n        room: $room\n        chatId: $chatId\n        mediaId: $mediaId\n        parentId: $parentId\n        blogId: $blogId\n        isAdminList: $isAdminList\n      }\n    ) {\n      isFirstPage\n      chatId\n      nextToken\n      prevToken\n      items {\n        ...DirectMessage\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation PostDirectMessage($input: MessageInput) {\n    createDirectMessage(input: $input) {\n      ...DirectMessage\n    }\n  }\n",
): (typeof documents)["\n  mutation PostDirectMessage($input: MessageInput) {\n    createDirectMessage(input: $input) {\n      ...DirectMessage\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  subscription OnDirectMessage($tenantId: String!, $chatId: String!) {\n    onUserMessageCreatedByParticipant(tenantId: $tenantId, chatId: $chatId) {\n      ...SubscriptionDirectMessage\n    }\n  }\n",
): (typeof documents)["\n  subscription OnDirectMessage($tenantId: String!, $chatId: String!) {\n    onUserMessageCreatedByParticipant(tenantId: $tenantId, chatId: $chatId) {\n      ...SubscriptionDirectMessage\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query ChatDetails($chatId: String!) {\n    getAChatInfo(chatId: $chatId) {\n      ...Chat\n    }\n  }\n",
): (typeof documents)["\n  query ChatDetails($chatId: String!) {\n    getAChatInfo(chatId: $chatId) {\n      ...Chat\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query ChatUsers($chatId: String!) {\n    getAChatInfo(chatId: $chatId) {\n      userList {\n        _id\n        firstName\n        lastName\n        email\n        displayName\n      }\n    }\n  }\n",
): (typeof documents)["\n  query ChatUsers($chatId: String!) {\n    getAChatInfo(chatId: $chatId) {\n      userList {\n        _id\n        firstName\n        lastName\n        email\n        displayName\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation StartChat($input: CreateNewChatInput!) {\n    createNewChat(input: $input)\n  }\n",
): (typeof documents)["\n  mutation StartChat($input: CreateNewChatInput!) {\n    createNewChat(input: $input)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query CheckConversationStatus($userIds: [String!]!) {\n    checkExistenceOfAChat(userIds: $userIds)\n  }\n",
): (typeof documents)["\n  query CheckConversationStatus($userIds: [String!]!) {\n    checkExistenceOfAChat(userIds: $userIds)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment SimpleEvent on SimpleSpaceEvent {\n    _id\n    name\n    description\n    duration\n    createdBy\n    createdAtDateType\n    createdAtStringType\n    spaceId\n    configJson\n    tickets {\n      _id\n      name\n      price\n      quantity\n      meetups\n      rooms\n    }\n  }\n",
): (typeof documents)["\n  fragment SimpleEvent on SimpleSpaceEvent {\n    _id\n    name\n    description\n    duration\n    createdBy\n    createdAtDateType\n    createdAtStringType\n    spaceId\n    configJson\n    tickets {\n      _id\n      name\n      price\n      quantity\n      meetups\n      rooms\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment SpaceEvent on SpaceEvent {\n    _id\n    name\n    description\n    duration\n    createdBy\n    createdAtDateType\n    createdAtStringType\n    spaceId\n    slug\n    configJson\n    shopCampaignIds\n    shopDataJson\n    attendeeCount\n    totalDonations\n    tickets {\n      _id\n      name\n      price\n      quantity\n      meetups\n      rooms {\n        _id\n        name\n      }\n    }\n  }\n",
): (typeof documents)["\n  fragment SpaceEvent on SpaceEvent {\n    _id\n    name\n    description\n    duration\n    createdBy\n    createdAtDateType\n    createdAtStringType\n    spaceId\n    slug\n    configJson\n    shopCampaignIds\n    shopDataJson\n    attendeeCount\n    totalDonations\n    tickets {\n      _id\n      name\n      price\n      quantity\n      meetups\n      rooms {\n        _id\n        name\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetASpaceEvent($spaceEventId: ID!) {\n    getASpaceEvent(spaceEventId: $spaceEventId) {\n      ...SpaceEvent\n    }\n  }\n  \n",
): (typeof documents)["\n  query GetASpaceEvent($spaceEventId: ID!) {\n    getASpaceEvent(spaceEventId: $spaceEventId) {\n      ...SpaceEvent\n    }\n  }\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetAllSpaceEventsForASpace($spaceId: ID!) {\n    getAllSpaceEventsForASpace(spaceId: $spaceId) {\n      ...SimpleEvent\n    }\n  }\n  \n",
): (typeof documents)["\n  query GetAllSpaceEventsForASpace($spaceId: ID!) {\n    getAllSpaceEventsForASpace(spaceId: $spaceId) {\n      ...SimpleEvent\n    }\n  }\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetMySpaceEvents {\n    getMySpaceEvents {\n      ...SimpleEvent\n    }\n  }\n  \n",
): (typeof documents)["\n  query GetMySpaceEvents {\n    getMySpaceEvents {\n      ...SimpleEvent\n    }\n  }\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetAllSpaceEventSuggestions {\n    getAllSpaceEventSuggestions {\n      ...SimpleEvent\n    }\n  }\n  \n",
): (typeof documents)["\n  query GetAllSpaceEventSuggestions {\n    getAllSpaceEventSuggestions {\n      ...SimpleEvent\n    }\n  }\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetSpaceEventBySlug($spaceSlug: String!) {\n    getSpaceEventBySlug(spaceSlug: $spaceSlug) {\n      ...SpaceEvent\n    }\n  }\n  \n",
): (typeof documents)["\n  query GetSpaceEventBySlug($spaceSlug: String!) {\n    getSpaceEventBySlug(spaceSlug: $spaceSlug) {\n      ...SpaceEvent\n    }\n  }\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetASpaceEventGlobal($spaceEventId: ID!) {\n    getASpaceEventGlobal(spaceEventId: $spaceEventId) {\n      ...SpaceEvent\n    }\n  }\n  \n",
): (typeof documents)["\n  query GetASpaceEventGlobal($spaceEventId: ID!) {\n    getASpaceEventGlobal(spaceEventId: $spaceEventId) {\n      ...SpaceEvent\n    }\n  }\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetSpaceEventBySlugGlobal($spaceSlug: String!) {\n    getSpaceEventBySlugGlobal(spaceSlug: $spaceSlug) {\n      ...SpaceEvent\n    }\n  }\n  \n",
): (typeof documents)["\n  query GetSpaceEventBySlugGlobal($spaceSlug: String!) {\n    getSpaceEventBySlugGlobal(spaceSlug: $spaceSlug) {\n      ...SpaceEvent\n    }\n  }\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment SpaceEventCompat on SpaceEvent {\n    _id\n    name\n    description\n    duration\n    createdBy\n    createdAtDateType\n    createdAtStringType\n    spaceId\n    slug\n    configJson\n    tickets {\n      _id\n      name\n      price\n      quantity\n      meetups\n      rooms {\n        _id\n        name\n      }\n    }\n  }\n",
): (typeof documents)["\n  fragment SpaceEventCompat on SpaceEvent {\n    _id\n    name\n    description\n    duration\n    createdBy\n    createdAtDateType\n    createdAtStringType\n    spaceId\n    slug\n    configJson\n    tickets {\n      _id\n      name\n      price\n      quantity\n      meetups\n      rooms {\n        _id\n        name\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetASpaceEventGlobalCompat($spaceEventId: ID!) {\n    getASpaceEventGlobal(spaceEventId: $spaceEventId) {\n      ...SpaceEventCompat\n    }\n  }\n  \n",
): (typeof documents)["\n  query GetASpaceEventGlobalCompat($spaceEventId: ID!) {\n    getASpaceEventGlobal(spaceEventId: $spaceEventId) {\n      ...SpaceEventCompat\n    }\n  }\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetSpaceEventBySlugGlobalCompat($spaceSlug: String!) {\n    getSpaceEventBySlugGlobal(spaceSlug: $spaceSlug) {\n      ...SpaceEventCompat\n    }\n  }\n  \n",
): (typeof documents)["\n  query GetSpaceEventBySlugGlobalCompat($spaceSlug: String!) {\n    getSpaceEventBySlugGlobal(spaceSlug: $spaceSlug) {\n      ...SpaceEventCompat\n    }\n  }\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetEventRegistrationsGlobal($eventId: ID!) {\n    getEventRegistrationsGlobal(eventId: $eventId) {\n      _id\n      eventId\n      name\n      email\n      ticketType\n      paymentIntentId\n      formData\n      status\n      registeredDate\n    }\n  }\n",
): (typeof documents)["\n  query GetEventRegistrationsGlobal($eventId: ID!) {\n    getEventRegistrationsGlobal(eventId: $eventId) {\n      _id\n      eventId\n      name\n      email\n      ticketType\n      paymentIntentId\n      formData\n      status\n      registeredDate\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetEventDonationsGlobal($eventId: ID!) {\n    getEventDonationsGlobal(eventId: $eventId) {\n      _id\n      eventId\n      name\n      amount\n      message\n      paymentIntentId\n      date\n    }\n  }\n",
): (typeof documents)["\n  query GetEventDonationsGlobal($eventId: ID!) {\n    getEventDonationsGlobal(eventId: $eventId) {\n      _id\n      eventId\n      name\n      amount\n      message\n      paymentIntentId\n      date\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation RegisterForEventGlobal($input: EventRegistrationInput!) {\n    registerForEventGlobal(input: $input) {\n      _id\n      eventId\n      name\n      email\n      ticketType\n      paymentIntentId\n      formData\n      status\n      registeredDate\n    }\n  }\n",
): (typeof documents)["\n  mutation RegisterForEventGlobal($input: EventRegistrationInput!) {\n    registerForEventGlobal(input: $input) {\n      _id\n      eventId\n      name\n      email\n      ticketType\n      paymentIntentId\n      formData\n      status\n      registeredDate\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation DonateToEventGlobal($input: EventDonationInput!) {\n    donateToEventGlobal(input: $input) {\n      _id\n      eventId\n      name\n      amount\n      message\n      paymentIntentId\n      date\n    }\n  }\n",
): (typeof documents)["\n  mutation DonateToEventGlobal($input: EventDonationInput!) {\n    donateToEventGlobal(input: $input) {\n      _id\n      eventId\n      name\n      amount\n      message\n      paymentIntentId\n      date\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation EditASpaceEvent($input: EditSpaceEvent!) {\n    editASpaceEvent(input: $input) {\n      ...SimpleEvent\n    }\n  }\n  \n",
): (typeof documents)["\n  mutation EditASpaceEvent($input: EditSpaceEvent!) {\n    editASpaceEvent(input: $input) {\n      ...SimpleEvent\n    }\n  }\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation DeleteSpaceEvent($spaceEventId: ID!) {\n    deleteSpaceEvent(spaceEventId: $spaceEventId)\n  }\n",
): (typeof documents)["\n  mutation DeleteSpaceEvent($spaceEventId: ID!) {\n    deleteSpaceEvent(spaceEventId: $spaceEventId)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation CreatePaymentIntent($input: CreatePaymentIntentInput!) {\n    createPaymentIntent(input: $input) {\n      clientSecret\n      paymentIntentId\n    }\n  }\n",
): (typeof documents)["\n  mutation CreatePaymentIntent($input: CreatePaymentIntentInput!) {\n    createPaymentIntent(input: $input) {\n      clientSecret\n      paymentIntentId\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation ConfirmEventAccessGlobal($input: ConfirmEventAccessInput!) {\n    confirmEventAccessGlobal(input: $input) {\n      granted\n      ticketCode\n      eventId\n      type\n      status\n    }\n  }\n",
): (typeof documents)["\n  mutation ConfirmEventAccessGlobal($input: ConfirmEventAccessInput!) {\n    confirmEventAccessGlobal(input: $input) {\n      granted\n      ticketCode\n      eventId\n      type\n      status\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation RegisterForEvent($input: EventRegistrationInput!) {\n    registerForEvent(input: $input) {\n      _id\n      eventId\n      name\n      email\n      ticketType\n      paymentIntentId\n      formData\n      status\n      registeredDate\n    }\n  }\n",
): (typeof documents)["\n  mutation RegisterForEvent($input: EventRegistrationInput!) {\n    registerForEvent(input: $input) {\n      _id\n      eventId\n      name\n      email\n      ticketType\n      paymentIntentId\n      formData\n      status\n      registeredDate\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation DonateToEvent($input: EventDonationInput!) {\n    donateToEvent(input: $input) {\n      _id\n      eventId\n      name\n      amount\n      message\n      paymentIntentId\n      date\n    }\n  }\n",
): (typeof documents)["\n  mutation DonateToEvent($input: EventDonationInput!) {\n    donateToEvent(input: $input) {\n      _id\n      eventId\n      name\n      amount\n      message\n      paymentIntentId\n      date\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetEventRegistrations($eventId: ID!) {\n    getEventRegistrations(eventId: $eventId) {\n      _id\n      eventId\n      name\n      email\n      ticketType\n      paymentIntentId\n      formData\n      status\n      registeredDate\n    }\n  }\n",
): (typeof documents)["\n  query GetEventRegistrations($eventId: ID!) {\n    getEventRegistrations(eventId: $eventId) {\n      _id\n      eventId\n      name\n      email\n      ticketType\n      paymentIntentId\n      formData\n      status\n      registeredDate\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetEventDonations($eventId: ID!) {\n    getEventDonations(eventId: $eventId) {\n      _id\n      eventId\n      name\n      amount\n      message\n      paymentIntentId\n      date\n    }\n  }\n",
): (typeof documents)["\n  query GetEventDonations($eventId: ID!) {\n    getEventDonations(eventId: $eventId) {\n      _id\n      eventId\n      name\n      amount\n      message\n      paymentIntentId\n      date\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment RSVPFormFields on RSVPForm {\n    _id\n    spaceId\n    createdBy\n    title\n    description\n    targetType\n    targetId\n    targetLabel\n    targetDate\n    visibility\n    access\n    status\n    pinned\n    responseCount\n    createdAt\n    updatedAt\n  }\n",
): (typeof documents)["\n  fragment RSVPFormFields on RSVPForm {\n    _id\n    spaceId\n    createdBy\n    title\n    description\n    targetType\n    targetId\n    targetLabel\n    targetDate\n    visibility\n    access\n    status\n    pinned\n    responseCount\n    createdAt\n    updatedAt\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment RSVPResponseFields on EventRSVP {\n    _id\n    formId\n    userId\n    name\n    status\n    updatedAt\n  }\n",
): (typeof documents)["\n  fragment RSVPResponseFields on EventRSVP {\n    _id\n    formId\n    userId\n    name\n    status\n    updatedAt\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetRSVPForms($spaceId: ID!, $status: RSVPFormStatus) {\n    getRSVPForms(spaceId: $spaceId, status: $status) {\n      ...RSVPFormFields\n    }\n  }\n  \n",
): (typeof documents)["\n  query GetRSVPForms($spaceId: ID!, $status: RSVPFormStatus) {\n    getRSVPForms(spaceId: $spaceId, status: $status) {\n      ...RSVPFormFields\n    }\n  }\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetRSVPForm($formId: ID!) {\n    getRSVPForm(formId: $formId) {\n      ...RSVPFormFields\n    }\n  }\n  \n",
): (typeof documents)["\n  query GetRSVPForm($formId: ID!) {\n    getRSVPForm(formId: $formId) {\n      ...RSVPFormFields\n    }\n  }\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetEventRSVPs($formId: ID!) {\n    getEventRSVPs(formId: $formId) {\n      ...RSVPResponseFields\n    }\n  }\n  \n",
): (typeof documents)["\n  query GetEventRSVPs($formId: ID!) {\n    getEventRSVPs(formId: $formId) {\n      ...RSVPResponseFields\n    }\n  }\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation CreateRSVPForm($input: CreateRSVPFormInput!) {\n    createRSVPForm(input: $input) {\n      ...RSVPFormFields\n    }\n  }\n  \n",
): (typeof documents)["\n  mutation CreateRSVPForm($input: CreateRSVPFormInput!) {\n    createRSVPForm(input: $input) {\n      ...RSVPFormFields\n    }\n  }\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation UpdateRSVPForm($input: UpdateRSVPFormInput!) {\n    updateRSVPForm(input: $input) {\n      ...RSVPFormFields\n    }\n  }\n  \n",
): (typeof documents)["\n  mutation UpdateRSVPForm($input: UpdateRSVPFormInput!) {\n    updateRSVPForm(input: $input) {\n      ...RSVPFormFields\n    }\n  }\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation DeleteRSVPForm($formId: ID!) {\n    deleteRSVPForm(formId: $formId)\n  }\n",
): (typeof documents)["\n  mutation DeleteRSVPForm($formId: ID!) {\n    deleteRSVPForm(formId: $formId)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation UpdateEventRSVP($input: EventRSVPInput!) {\n    updateEventRSVP(input: $input) {\n      ...RSVPResponseFields\n    }\n  }\n  \n",
): (typeof documents)["\n  mutation UpdateEventRSVP($input: EventRSVPInput!) {\n    updateEventRSVP(input: $input) {\n      ...RSVPResponseFields\n    }\n  }\n  \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetEventActivity($input: EventFeedInput!) {\n    getEventActivity(input: $input) {\n      items {\n        _id\n        type\n        actorName\n        actorId\n        message\n        metadata\n        createdAt\n      }\n      nextCursor\n    }\n  }\n",
): (typeof documents)["\n  query GetEventActivity($input: EventFeedInput!) {\n    getEventActivity(input: $input) {\n      items {\n        _id\n        type\n        actorName\n        actorId\n        message\n        metadata\n        createdAt\n      }\n      nextCursor\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetHubFeaturedCards($spaceId: ID!, $tenantId: ID!, $userId: ID!) {\n    getHubFeaturedCards(spaceId: $spaceId, tenantId: $tenantId, userId: $userId) {\n      _id\n      spaceId\n      tenantId\n      cardType\n      title\n      subtitle\n      ctaLabel\n      targetId\n      targetUrl\n      isActive\n      displayOrder\n      dismissible\n      createdAt\n      updatedAt\n    }\n  }\n",
): (typeof documents)["\n  query GetHubFeaturedCards($spaceId: ID!, $tenantId: ID!, $userId: ID!) {\n    getHubFeaturedCards(spaceId: $spaceId, tenantId: $tenantId, userId: $userId) {\n      _id\n      spaceId\n      tenantId\n      cardType\n      title\n      subtitle\n      ctaLabel\n      targetId\n      targetUrl\n      isActive\n      displayOrder\n      dismissible\n      createdAt\n      updatedAt\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation CreateFeaturedCard($input: CreateFeaturedCardInput!) {\n    createFeaturedCard(input: $input) {\n      _id\n      spaceId\n      tenantId\n      cardType\n      title\n      subtitle\n      ctaLabel\n      targetId\n      targetUrl\n      isActive\n      displayOrder\n      dismissible\n      createdAt\n      updatedAt\n    }\n  }\n",
): (typeof documents)["\n  mutation CreateFeaturedCard($input: CreateFeaturedCardInput!) {\n    createFeaturedCard(input: $input) {\n      _id\n      spaceId\n      tenantId\n      cardType\n      title\n      subtitle\n      ctaLabel\n      targetId\n      targetUrl\n      isActive\n      displayOrder\n      dismissible\n      createdAt\n      updatedAt\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation UpdateFeaturedCard($cardId: ID!, $input: UpdateFeaturedCardInput!) {\n    updateFeaturedCard(cardId: $cardId, input: $input) {\n      _id\n      cardType\n      title\n      subtitle\n      ctaLabel\n      targetId\n      targetUrl\n      isActive\n      displayOrder\n      dismissible\n      updatedAt\n    }\n  }\n",
): (typeof documents)["\n  mutation UpdateFeaturedCard($cardId: ID!, $input: UpdateFeaturedCardInput!) {\n    updateFeaturedCard(cardId: $cardId, input: $input) {\n      _id\n      cardType\n      title\n      subtitle\n      ctaLabel\n      targetId\n      targetUrl\n      isActive\n      displayOrder\n      dismissible\n      updatedAt\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation DeleteFeaturedCard($cardId: ID!) {\n    deleteFeaturedCard(cardId: $cardId)\n  }\n",
): (typeof documents)["\n  mutation DeleteFeaturedCard($cardId: ID!) {\n    deleteFeaturedCard(cardId: $cardId)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation DismissFeaturedCard($cardId: ID!, $userId: ID!) {\n    dismissFeaturedCard(cardId: $cardId, userId: $userId)\n  }\n",
): (typeof documents)["\n  mutation DismissFeaturedCard($cardId: ID!, $userId: ID!) {\n    dismissFeaturedCard(cardId: $cardId, userId: $userId)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetSpaceHubSettings($spaceId: String!) {\n    getSpaceById(spaceId: $spaceId) {\n      _id\n      hubSettingInfo {\n        settings {\n          defaultCenterPanel\n          hubLayout {\n            rows {\n              id\n              blocks {\n                id\n                type\n                viewMode\n                style\n                span\n              }\n              ratio\n              height\n            }\n          }\n        }\n      }\n    }\n  }\n",
): (typeof documents)["\n  query GetSpaceHubSettings($spaceId: String!) {\n    getSpaceById(spaceId: $spaceId) {\n      _id\n      hubSettingInfo {\n        settings {\n          defaultCenterPanel\n          hubLayout {\n            rows {\n              id\n              blocks {\n                id\n                type\n                viewMode\n                style\n                span\n              }\n              ratio\n              height\n            }\n          }\n        }\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation SaveHubLayout($spaceId: ID!, $tenantId: ID!, $layout: HubLayoutInput!) {\n    saveHubLayout(spaceId: $spaceId, tenantId: $tenantId, layout: $layout) {\n      _id\n      hubSettingInfo {\n        settings {\n          defaultCenterPanel\n          hubLayout {\n            rows {\n              id\n              blocks {\n                id\n                type\n                viewMode\n                style\n                span\n              }\n              ratio\n              height\n            }\n          }\n        }\n      }\n    }\n  }\n",
): (typeof documents)["\n  mutation SaveHubLayout($spaceId: ID!, $tenantId: ID!, $layout: HubLayoutInput!) {\n    saveHubLayout(spaceId: $spaceId, tenantId: $tenantId, layout: $layout) {\n      _id\n      hubSettingInfo {\n        settings {\n          defaultCenterPanel\n          hubLayout {\n            rows {\n              id\n              blocks {\n                id\n                type\n                viewMode\n                style\n                span\n              }\n              ratio\n              height\n            }\n          }\n        }\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetTenantInviteInfo($input: GetTenantInviteInfoInput!) {\n  getTenantInviteInfo(input: $input) {\n    tenantInvites {\n\t\t\t_id\n\t\t\temail\n\t\t\tfirstName\n\t\t\tlastName\n\t\t\tstatus\n\t\t\tdisplayName\n\t\t\tmessage\n\t\t\trole\n\t\t\tcreatedBy {\n\t\t\t\t_id\n\t\t\t\temail\n\t\t\t\tfirstName\n\t\t\t\tlastName\n\t\t\t\tdisplayName\n\t\t\t\timage\n\t\t\t}\n\t\t\tcreatedAt\n\t\t}\n    total\n  }\n}\n",
): (typeof documents)["\n  query GetTenantInviteInfo($input: GetTenantInviteInfoInput!) {\n  getTenantInviteInfo(input: $input) {\n    tenantInvites {\n\t\t\t_id\n\t\t\temail\n\t\t\tfirstName\n\t\t\tlastName\n\t\t\tstatus\n\t\t\tdisplayName\n\t\t\tmessage\n\t\t\trole\n\t\t\tcreatedBy {\n\t\t\t\t_id\n\t\t\t\temail\n\t\t\t\tfirstName\n\t\t\t\tlastName\n\t\t\t\tdisplayName\n\t\t\t\timage\n\t\t\t}\n\t\t\tcreatedAt\n\t\t}\n    total\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetSpaceInviteInfo($input: GetSpaceInviteInput!) {\n  getSpaceInviteInfo(input: $input) {\n    spaceInvites{\n\t\t\t\t_id\n\t\tuserId{\n\t\t\t_id\n\t\t\temail\n\t\t\tdisplayName\n            firstName\n            lastName\n            image\n\t\t}\n\t\ttenantId\n\t\trole\n\t\tstatus\n\t\tmessage\n\t\tjoinDate\n\t\tcreatedBy{\n\t\t\t_id\n\t\t\temail\n\t\t\tfirstName\n\t\t\timage\n\t\t\tdisplayName\n\t\t}\n\t\tcreatedAt\n\t}\n    total\n  }\n}\n",
): (typeof documents)["\n  query GetSpaceInviteInfo($input: GetSpaceInviteInput!) {\n  getSpaceInviteInfo(input: $input) {\n    spaceInvites{\n\t\t\t\t_id\n\t\tuserId{\n\t\t\t_id\n\t\t\temail\n\t\t\tdisplayName\n            firstName\n            lastName\n            image\n\t\t}\n\t\ttenantId\n\t\trole\n\t\tstatus\n\t\tmessage\n\t\tjoinDate\n\t\tcreatedBy{\n\t\t\t_id\n\t\t\temail\n\t\t\tfirstName\n\t\t\timage\n\t\t\tdisplayName\n\t\t}\n\t\tcreatedAt\n\t}\n    total\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation WithdrawInvite($input: WithdrawInviteInput!) {\n    withdrawInvite(input: $input)\n  }",
): (typeof documents)["\n  mutation WithdrawInvite($input: WithdrawInviteInput!) {\n    withdrawInvite(input: $input)\n  }"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation AcceptRoomInvite($token: String!) {\n  acceptRoomInvite(token: $token)\n}",
): (typeof documents)["\n  mutation AcceptRoomInvite($token: String!) {\n  acceptRoomInvite(token: $token)\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment MessageFragmentMeetup on Message {\n      _id\n    space\n    content\n    createdAt\n    mediaId\n    blogId\n    senderId\n    chatId\n    senderInfo {\n      _id\n      displayName\n      firstName\n      lastName\n    }\n  \n    parentId\n    isPinned\n    totalReplies\n   \n    spaceInfo {\n      slug\n      name\n      spaceType\n    }\n    roomInfo {\n      name\n      slug\n    }\n     meetInfo {\n      meetId\n      participants {\n        _id\n        displayName\n        firstName\n        image\n        lastName\n      }\n      description\n      name\n      meetupType\n      meetStatus\n      meetNowEndTime\n      slug\n      createdAt\n      _id\n    }\n    replySiblingParentId {\n      senderInfo {\n        displayName\n        firstName\n      lastName\n      }\n    }\n   \n    mediaInfo {\n      _id\n      name\n    }\n    tenantId\n    receiverId\n  }\n  fragment MessageMeetup on Message {\n    ...MessageFragmentMeetup\n    replies {\n      ...MessageFragmentMeetup\n    }\n  }\n",
): (typeof documents)["\n  fragment MessageFragmentMeetup on Message {\n      _id\n    space\n    content\n    createdAt\n    mediaId\n    blogId\n    senderId\n    chatId\n    senderInfo {\n      _id\n      displayName\n      firstName\n      lastName\n    }\n  \n    parentId\n    isPinned\n    totalReplies\n   \n    spaceInfo {\n      slug\n      name\n      spaceType\n    }\n    roomInfo {\n      name\n      slug\n    }\n     meetInfo {\n      meetId\n      participants {\n        _id\n        displayName\n        firstName\n        image\n        lastName\n      }\n      description\n      name\n      meetupType\n      meetStatus\n      meetNowEndTime\n      slug\n      createdAt\n      _id\n    }\n    replySiblingParentId {\n      senderInfo {\n        displayName\n        firstName\n      lastName\n      }\n    }\n   \n    mediaInfo {\n      _id\n      name\n    }\n    tenantId\n    receiverId\n  }\n  fragment MessageMeetup on Message {\n    ...MessageFragmentMeetup\n    replies {\n      ...MessageFragmentMeetup\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n mutation CreateNewMeetForStream($input: MeetForStreamInput!) {\n  createNewMeetForStream(input: $input) {\n    ...MessageMeetup\n   \n  }\n}   \n",
): (typeof documents)["\n mutation CreateNewMeetForStream($input: MeetForStreamInput!) {\n  createNewMeetForStream(input: $input) {\n    ...MessageMeetup\n   \n  }\n}   \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  subscription OnCreateNewMeetup($space: String, $room: String, $tenantId: String) {\n  onCreateNewMeetup(space: $space, room: $room, tenantId: $tenantId) {\n      ...MessageMeetup\n    }\n  }\n",
): (typeof documents)["\n  subscription OnCreateNewMeetup($space: String, $room: String, $tenantId: String) {\n  onCreateNewMeetup(space: $space, room: $room, tenantId: $tenantId) {\n      ...MessageMeetup\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation EditAMeetForStream($input: EditMeetStreamInput!) {\n  editAMeetForStream(input: $input){\n  ...MessageMeetup\n  }\n} \n",
): (typeof documents)["\n  mutation EditAMeetForStream($input: EditMeetStreamInput!) {\n  editAMeetForStream(input: $input){\n  ...MessageMeetup\n  }\n} \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation RemoveAMeetForStream($meetId: String!) {\n  removeAMeetForStream(meetId: $meetId)\n}\n",
): (typeof documents)["\n  mutation RemoveAMeetForStream($meetId: String!) {\n  removeAMeetForStream(meetId: $meetId)\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n query GetAScheduleMeetupInviteList($meetId: String!) {\n  getAMeetInfo(meetId: $meetId) {\n    _id\n\t\tmeetId\n\t\tmeetupType\n\t\tscheduleMeetMembers{\n\t\t\tuserId{\n\t\t\t\t_id\n\t\t\t\temail\n\t\t\t\tdescription\n\t\t\t\tfirstName\n\t\t\t\tlastName\n\t\t\t\timage\n\t\t\t\tdisplayName\n\t\t\t\trole\n\t\t\t}\n\t\t\temail\n\t\t\tmeetingJoinStatus\n\t\t\tmessageSeen\n\t\t\tcreatedAt\n\t\t}\n    scheduleMemberAcceptanceChart {\n      MAYBE\n      NO\n      WAITING\n      YES\n      invited\n    }\n     shelfVersions {\n       _id\n      archiveInfo {\n        _id\n      archiveName\n      archiveType\n        defaultMediaAccess\n        description\n        viewOnly\n        source\n        sourceFrom\n      }\n      settings {\n        archiveAccess\n      }\n    }\n  }\n}\n",
): (typeof documents)["\n query GetAScheduleMeetupInviteList($meetId: String!) {\n  getAMeetInfo(meetId: $meetId) {\n    _id\n\t\tmeetId\n\t\tmeetupType\n\t\tscheduleMeetMembers{\n\t\t\tuserId{\n\t\t\t\t_id\n\t\t\t\temail\n\t\t\t\tdescription\n\t\t\t\tfirstName\n\t\t\t\tlastName\n\t\t\t\timage\n\t\t\t\tdisplayName\n\t\t\t\trole\n\t\t\t}\n\t\t\temail\n\t\t\tmeetingJoinStatus\n\t\t\tmessageSeen\n\t\t\tcreatedAt\n\t\t}\n    scheduleMemberAcceptanceChart {\n      MAYBE\n      NO\n      WAITING\n      YES\n      invited\n    }\n     shelfVersions {\n       _id\n      archiveInfo {\n        _id\n      archiveName\n      archiveType\n        defaultMediaAccess\n        description\n        viewOnly\n        source\n        sourceFrom\n      }\n      settings {\n        archiveAccess\n      }\n    }\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n query GetAScheduleMeetupDetailsView($meetId: String!) {\n  getAMeetInfo(meetId: $meetId) {\n    _id\n\t\tmeetId\n\t\tmeetupType\n    name\n    description\n     createdBy {\n      _id\n      displayName\n      image\n      firstName\n      lastName\n    }\n      scheduleMessageSetting {\n      date\n      time\n      duration\n      recurring\n      weekdays\n      durationUnit\n      endDate\n    }\n\t\tscheduleMeetMembers{\n\t\t\tuserId{\n\t\t\t\t_id\n\t\t\t\temail\n\t\t\t\tdescription\n\t\t\t\tfirstName\n\t\t\t\tlastName\n\t\t\t\timage\n\t\t\t\tdisplayName\n\t\t\t\trole\n\t\t\t}\n\t\t\temail\n\t\t\tmeetingJoinStatus\n\t\t\tmessageSeen\n\t\t\tcreatedAt\n\t\t}\n    scheduleMemberAcceptanceChart {\n      invited\n    }\n    meetStatus\n    isJoinable\n  }\n}\n",
): (typeof documents)["\n query GetAScheduleMeetupDetailsView($meetId: String!) {\n  getAMeetInfo(meetId: $meetId) {\n    _id\n\t\tmeetId\n\t\tmeetupType\n    name\n    description\n     createdBy {\n      _id\n      displayName\n      image\n      firstName\n      lastName\n    }\n      scheduleMessageSetting {\n      date\n      time\n      duration\n      recurring\n      weekdays\n      durationUnit\n      endDate\n    }\n\t\tscheduleMeetMembers{\n\t\t\tuserId{\n\t\t\t\t_id\n\t\t\t\temail\n\t\t\t\tdescription\n\t\t\t\tfirstName\n\t\t\t\tlastName\n\t\t\t\timage\n\t\t\t\tdisplayName\n\t\t\t\trole\n\t\t\t}\n\t\t\temail\n\t\t\tmeetingJoinStatus\n\t\t\tmessageSeen\n\t\t\tcreatedAt\n\t\t}\n    scheduleMemberAcceptanceChart {\n      invited\n    }\n    meetStatus\n    isJoinable\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n mutation CreateMeetInvite($input: CreateMeetInviteInput!) {\n  createMeetInvite(input: $input) {\n\t\t_id\n\t\tslug\n\t\tmeetId\n\t\tscheduleMeetMembers {\n\t\t\tuserId{\n\t\t\t\t_id\n\t\t\t\temail\n\t\t\t\tdescription\n\t\t\t\tfirstName\n\t\t\t\tlastName\n\t\t\t\timage\n\t\t\t\tdisplayName\n\t\t\t\trole\n\t\t\t}\n\t\t\temail\n\t\t\tmeetingJoinStatus\n\t\t\tmessageSeen\n\t\t\tcreatedAt\n  }\n\t\tscheduleMemberAcceptanceChart {\n\t\t\tinvited\n\t\t\tYES\n\t\t\tNO\n\t\t\tMAYBE\n\t\t}\n\t}\n}\n",
): (typeof documents)["\n mutation CreateMeetInvite($input: CreateMeetInviteInput!) {\n  createMeetInvite(input: $input) {\n\t\t_id\n\t\tslug\n\t\tmeetId\n\t\tscheduleMeetMembers {\n\t\t\tuserId{\n\t\t\t\t_id\n\t\t\t\temail\n\t\t\t\tdescription\n\t\t\t\tfirstName\n\t\t\t\tlastName\n\t\t\t\timage\n\t\t\t\tdisplayName\n\t\t\t\trole\n\t\t\t}\n\t\t\temail\n\t\t\tmeetingJoinStatus\n\t\t\tmessageSeen\n\t\t\tcreatedAt\n  }\n\t\tscheduleMemberAcceptanceChart {\n\t\t\tinvited\n\t\t\tYES\n\t\t\tNO\n\t\t\tMAYBE\n\t\t}\n\t}\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nquery GetAMeetInfoGlobal($input: MeetInfoGlobalInput!) {\n  getAMeetInfoGlobal(input: $input) {\n    description\n    name\n    scheduleMeetMembers {\n      meetingJoinStatus\n      userId {\n        _id\n        email\n      }\n    }\n     scheduleMessageSetting {\n      date\n      time\n      duration\n      durationUnit\n    }\n  }\n}\n",
): (typeof documents)["\nquery GetAMeetInfoGlobal($input: MeetInfoGlobalInput!) {\n  getAMeetInfoGlobal(input: $input) {\n    description\n    name\n    scheduleMeetMembers {\n      meetingJoinStatus\n      userId {\n        _id\n        email\n      }\n    }\n     scheduleMessageSetting {\n      date\n      time\n      duration\n      durationUnit\n    }\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nmutation UpdateUserMeetingJoinStatus($input: MeetInfoGlobalInput!) {\n  updateUserMeetingJoinStatus(input: $input) {\n    scheduleMeetMembers {\n      meetingJoinStatus\n    }\n  }\n}\n",
): (typeof documents)["\nmutation UpdateUserMeetingJoinStatus($input: MeetInfoGlobalInput!) {\n  updateUserMeetingJoinStatus(input: $input) {\n    scheduleMeetMembers {\n      meetingJoinStatus\n    }\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nmutation UpdateFirstNameLastNameOfMeetGuest($input: UpdateFirstNameLastNameOfMeetGuest!) {\n  updateFirstNameLastNameOfMeetGuest(input: $input) {\n    _id\n  }\n}\n",
): (typeof documents)["\nmutation UpdateFirstNameLastNameOfMeetGuest($input: UpdateFirstNameLastNameOfMeetGuest!) {\n  updateFirstNameLastNameOfMeetGuest(input: $input) {\n    _id\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nquery GetAMeetInfoByCode($code: String!) {\n  getAMeetInfoByCode(code: $code) {\n    url\n    meetId\n    description\n    _id\n    name\n  }\n}\n",
): (typeof documents)["\nquery GetAMeetInfoByCode($code: String!) {\n  getAMeetInfoByCode(code: $code) {\n    url\n    meetId\n    description\n    _id\n    name\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nquery GetMeetUpList($input: GetMeetUpsInput!) {\n  getMeetUpList(input: $input) {\n    _id\n      meetId\n     startedTime\n      participants {\n        _id\n        displayName\n        firstName\n        image\n        lastName\n      }\n      description\n      name\n      meetupType\n      meetStatus\n      meetNowEndTime\n      slug\n      createdAt\n      messageId\n      isJoinable\n  }\n}\n",
): (typeof documents)["\nquery GetMeetUpList($input: GetMeetUpsInput!) {\n  getMeetUpList(input: $input) {\n    _id\n      meetId\n     startedTime\n      participants {\n        _id\n        displayName\n        firstName\n        image\n        lastName\n      }\n      description\n      name\n      meetupType\n      meetStatus\n      meetNowEndTime\n      slug\n      createdAt\n      messageId\n      isJoinable\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nmutation SendMessagesToMeetParticipants($input: CreateMeetInviteInput!) {\n  sendMessagesToMeetParticipants(input: $input)\n}\n",
): (typeof documents)["\nmutation SendMessagesToMeetParticipants($input: CreateMeetInviteInput!) {\n  sendMessagesToMeetParticipants(input: $input)\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetChatIdForAdminMessage($input: GetChatIdForAdminMessageInput!) {\n    getChatIdForAdminMessage(input: $input) {\n      chatId\n      inviteId\n    }\n  }\n  ",
): (typeof documents)["\n  query GetChatIdForAdminMessage($input: GetChatIdForAdminMessageInput!) {\n    getChatIdForAdminMessage(input: $input) {\n      chatId\n      inviteId\n    }\n  }\n  "];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation AddNewParticipantsToDirectMeet($input: AddNewParticipantsToDirectMeet!) {\n  addNewParticipantsToDirectMeet(input: $input)\n}\n",
): (typeof documents)["\n  mutation AddNewParticipantsToDirectMeet($input: AddNewParticipantsToDirectMeet!) {\n  addNewParticipantsToDirectMeet(input: $input)\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nmutation AddNewParticipantsToMeet($input: AddNewParticipantsToMeet!) {\n  addNewParticipantsToMeet(input: $input)\n}\n",
): (typeof documents)["\nmutation AddNewParticipantsToMeet($input: AddNewParticipantsToMeet!) {\n  addNewParticipantsToMeet(input: $input)\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nmutation SendMeetAdminMessage($input: SendAdminMessageInput!) {\n  sendMeetAdminMessage(input: $input)\n}\n",
): (typeof documents)["\nmutation SendMeetAdminMessage($input: SendAdminMessageInput!) {\n  sendMeetAdminMessage(input: $input)\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nmutation RemoveMembersFromScheduleMeetup($input: MeetRemoveScheduleMember!) {\n  removeMembersFromScheduleMeetup(input: $input) {\n    _id\n\t\tslug\n\t\tmeetId\n\t\tscheduleMeetMembers {\n\t\t\tuserId{\n\t\t\t\t_id\n\t\t\t\temail\n\t\t\t\tdescription\n\t\t\t\tfirstName\n\t\t\t\tlastName\n\t\t\t\timage\n\t\t\t\tdisplayName\n\t\t\t\trole\n\t\t\t}\n\t\t\temail\n\t\t\tmeetingJoinStatus\n\t\t\tmessageSeen\n\t\t\tcreatedAt\n  }\n\t\tscheduleMemberAcceptanceChart {\n\t\t\tinvited\n\t\t\tYES\n\t\t\tNO\n\t\t\tMAYBE\n\t\t}\n  }\n}\n",
): (typeof documents)["\nmutation RemoveMembersFromScheduleMeetup($input: MeetRemoveScheduleMember!) {\n  removeMembersFromScheduleMeetup(input: $input) {\n    _id\n\t\tslug\n\t\tmeetId\n\t\tscheduleMeetMembers {\n\t\t\tuserId{\n\t\t\t\t_id\n\t\t\t\temail\n\t\t\t\tdescription\n\t\t\t\tfirstName\n\t\t\t\tlastName\n\t\t\t\timage\n\t\t\t\tdisplayName\n\t\t\t\trole\n\t\t\t}\n\t\t\temail\n\t\t\tmeetingJoinStatus\n\t\t\tmessageSeen\n\t\t\tcreatedAt\n  }\n\t\tscheduleMemberAcceptanceChart {\n\t\t\tinvited\n\t\t\tYES\n\t\t\tNO\n\t\t\tMAYBE\n\t\t}\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nquery GetMeetAccessStatus($meetId: String) {\n  getMeetAccessStatus(meetId: $meetId)\n}\n",
): (typeof documents)["\nquery GetMeetAccessStatus($meetId: String) {\n  getMeetAccessStatus(meetId: $meetId)\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nquery GetAMeetInfoByShortIdGlobal($shortId: String!) {\n  getAMeetInfoByShortIdGlobal(shortId: $shortId) {\n    meetId\n    roomId\n    spaceId\n  }\n}\n",
): (typeof documents)["\nquery GetAMeetInfoByShortIdGlobal($shortId: String!) {\n  getAMeetInfoByShortIdGlobal(shortId: $shortId) {\n    meetId\n    roomId\n    spaceId\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment Mention on MentionedMessages {\n    _id\n    content\n    senderInfo {\n      _id\n      displayName\n      image\n    }\n    space\n    spaceInfo {\n      name\n    }\n    targetUserId\n    createdAt\n  }\n",
): (typeof documents)["\n  fragment Mention on MentionedMessages {\n    _id\n    content\n    senderInfo {\n      _id\n      displayName\n      image\n    }\n    space\n    spaceInfo {\n      name\n    }\n    targetUserId\n    createdAt\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query Mentions($input: MentionsQueryInput!) {\n    listMentions(input: $input) {\n      items {\n        ...Mention\n      }\n    }\n  }\n",
): (typeof documents)["\n  query Mentions($input: MentionsQueryInput!) {\n    listMentions(input: $input) {\n      items {\n        ...Mention\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetUserMentionList($input: MentionListFilter!) {\n    getUserMentionList(input: $input) {\n      _id\n      displayName\n      firstName\n      lastName\n      email\n      image\n      isInMeet\n      disabled\n    }\n  }\n",
): (typeof documents)["\n  query GetUserMentionList($input: MentionListFilter!) {\n    getUserMentionList(input: $input) {\n      _id\n      displayName\n      firstName\n      lastName\n      email\n      image\n      isInMeet\n      disabled\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  subscription OnMention($space: String!, $targetUserId: String!) {\n    onCreateMessageMentioned(space: $space, targetUserId: $targetUserId) {\n      ...Mention\n    }\n  }\n",
): (typeof documents)["\n  subscription OnMention($space: String!, $targetUserId: String!) {\n    onCreateMessageMentioned(space: $space, targetUserId: $targetUserId) {\n      ...Mention\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation CreateStripeConnectAccount($refreshUrl: String!, $returnUrl: String!) {\n    createStripeConnectAccount(refreshUrl: $refreshUrl, returnUrl: $returnUrl) {\n      accountId\n      onboardingUrl\n    }\n  }\n",
): (typeof documents)["\n  mutation CreateStripeConnectAccount($refreshUrl: String!, $returnUrl: String!) {\n    createStripeConnectAccount(refreshUrl: $refreshUrl, returnUrl: $returnUrl) {\n      accountId\n      onboardingUrl\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation GetStripeConnectOnboardingLink($refreshUrl: String!, $returnUrl: String!) {\n    getStripeConnectOnboardingLink(refreshUrl: $refreshUrl, returnUrl: $returnUrl)\n  }\n",
): (typeof documents)["\n  mutation GetStripeConnectOnboardingLink($refreshUrl: String!, $returnUrl: String!) {\n    getStripeConnectOnboardingLink(refreshUrl: $refreshUrl, returnUrl: $returnUrl)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation GetStripeConnectStatus {\n    getStripeConnectStatus {\n      accountId\n      chargesEnabled\n      payoutsEnabled\n      detailsSubmitted\n      onboardingComplete\n    }\n  }\n",
): (typeof documents)["\n  mutation GetStripeConnectStatus {\n    getStripeConnectStatus {\n      accountId\n      chargesEnabled\n      payoutsEnabled\n      detailsSubmitted\n      onboardingComplete\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n query GetSpaceMuteStatus($input: LeaveASpaceInput!) {\n  getSpaceMuteStatus(input: $input)\n}\n",
): (typeof documents)["\n query GetSpaceMuteStatus($input: LeaveASpaceInput!) {\n  getSpaceMuteStatus(input: $input)\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n mutation MuteASpace($input: LeaveASpaceInput!) {\n  muteASpace(input: $input)\n}\n",
): (typeof documents)["\n mutation MuteASpace($input: LeaveASpaceInput!) {\n  muteASpace(input: $input)\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nmutation LeaveASpace($input: LeaveASpaceInput!) {\n  leaveASpace(input: $input)\n}\n",
): (typeof documents)["\nmutation LeaveASpace($input: LeaveASpaceInput!) {\n  leaveASpace(input: $input)\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nquery GetMuteStatus {\n  getMuteStatus {\n    mutedRoomList\n    mutedSpaceList\n    unMutedBlogList\n    unMutedMediaList\n    muteUserList\n     mutedRoomsWithSpace {\n      room\n      space\n    }\n  }\n}\n",
): (typeof documents)["\nquery GetMuteStatus {\n  getMuteStatus {\n    mutedRoomList\n    mutedSpaceList\n    unMutedBlogList\n    unMutedMediaList\n    muteUserList\n     mutedRoomsWithSpace {\n      room\n      space\n    }\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n query GetMediaMuteStatus($mediaId: String!) {\n  getMediaMuteStatus(mediaId: $mediaId)\n}\n",
): (typeof documents)["\n query GetMediaMuteStatus($mediaId: String!) {\n  getMediaMuteStatus(mediaId: $mediaId)\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n mutation ToggleMuteStatusForAMedia($toggleMuteStatusForAMediaMediaId2: String!) {\n  toggleMuteStatusForAMedia(mediaId: $toggleMuteStatusForAMediaMediaId2)\n}\n",
): (typeof documents)["\n mutation ToggleMuteStatusForAMedia($toggleMuteStatusForAMediaMediaId2: String!) {\n  toggleMuteStatusForAMedia(mediaId: $toggleMuteStatusForAMediaMediaId2)\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n query GetBlogMuteStatus($blogId: String!){\n  getBlogMuteStatus(blogId: $blogId)\n}\n",
): (typeof documents)["\n query GetBlogMuteStatus($blogId: String!){\n  getBlogMuteStatus(blogId: $blogId)\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n mutation ToggleMuteStatusForABlog($toggleMuteStatusForABlogBlogId2: String!) {\n  toggleMuteStatusForABlog(blogId: $toggleMuteStatusForABlogBlogId2)\n}\n",
): (typeof documents)["\n mutation ToggleMuteStatusForABlog($toggleMuteStatusForABlogBlogId2: String!) {\n  toggleMuteStatusForABlog(blogId: $toggleMuteStatusForABlogBlogId2)\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nquery GetUserMuteStatus($userId: String!) {\n  getUserMuteStatus(userId: $userId)\n}\n",
): (typeof documents)["\nquery GetUserMuteStatus($userId: String!) {\n  getUserMuteStatus(userId: $userId)\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nquery GetUserMuteAndFavoriteStatus($userId: String!) {\n  getUserMuteAndFavoriteStatus(userId: $userId) {\n    isFavorite\n    isMuted\n  }\n}\n",
): (typeof documents)["\nquery GetUserMuteAndFavoriteStatus($userId: String!) {\n  getUserMuteAndFavoriteStatus(userId: $userId) {\n    isFavorite\n    isMuted\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nmutation MuteAUser($userId: String!) {\n  muteAUser(userId: $userId)\n}\n",
): (typeof documents)["\nmutation MuteAUser($userId: String!) {\n  muteAUser(userId: $userId)\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nmutation AddAUserToFavorite($userId: String!) {\n  addAUserToFavorite(userId: $userId)\n}\n",
): (typeof documents)["\nmutation AddAUserToFavorite($userId: String!) {\n  addAUserToFavorite(userId: $userId)\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment Notification on Notification {\n    tenant\n    space\n    userId\n    type\n    meetups\n    rooms\n    participants\n    saved\n    mentions\n    messages\n    apps\n    contents\n    blogs\n  }\n",
): (typeof documents)["\n  fragment Notification on Notification {\n    tenant\n    space\n    userId\n    type\n    meetups\n    rooms\n    participants\n    saved\n    mentions\n    messages\n    apps\n    contents\n    blogs\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query Notifications($input: NotificationInput!) {\n    listNotification(input: $input) {\n      ...Notification\n    }\n  }\n",
): (typeof documents)["\n  query Notifications($input: NotificationInput!) {\n    listNotification(input: $input) {\n      ...Notification\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  subscription OnNotification($space: String!, $type: NotificationType!, $userId: String) {\n    onCreateMessageNotification(space: $space, type: $type, userId: $userId) {\n      ...Notification\n    }\n  }\n",
): (typeof documents)["\n  subscription OnNotification($space: String!, $type: NotificationType!, $userId: String) {\n    onCreateMessageNotification(space: $space, type: $type, userId: $userId) {\n      ...Notification\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query Status {\n    getUsersStatus(input: { limit: 100 }) {\n      users\n    }\n  }\n",
): (typeof documents)["\n  query Status {\n    getUsersStatus(input: { limit: 100 }) {\n      users\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation SetUserStatus($status: Boolean!) {\n    updateUserStatus(input: { online: $status }) {\n      userId\n    }\n  }\n",
): (typeof documents)["\n  mutation SetUserStatus($status: Boolean!) {\n    updateUserStatus(input: { online: $status }) {\n      userId\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  subscription OnUserActivity($tenantId: String!) {\n    onUpdateUserStatus(tenantId: $tenantId) {\n      userId\n      online\n      isInMeet\n    }\n  }\n",
): (typeof documents)["\n  subscription OnUserActivity($tenantId: String!) {\n    onUpdateUserStatus(tenantId: $tenantId) {\n      userId\n      online\n      isInMeet\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment NotificationBellItemFields on NotificationBellItem {\n    _id\n    type\n    subtype\n    title\n    message\n    timestamp\n    createdAt\n    priority\n    read_status\n    metadata\n    icon\n    link\n    tag\n    badge\n    is_archived\n    isJoinable\n    createdBy {\n      userId\n      displayName\n      image\n    }\n    userList {\n      userId\n      read_status\n      readAt\n    }\n  }\n",
): (typeof documents)["\n  fragment NotificationBellItemFields on NotificationBellItem {\n    _id\n    type\n    subtype\n    title\n    message\n    timestamp\n    createdAt\n    priority\n    read_status\n    metadata\n    icon\n    link\n    tag\n    badge\n    is_archived\n    isJoinable\n    createdBy {\n      userId\n      displayName\n      image\n    }\n    userList {\n      userId\n      read_status\n      readAt\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query ListNotificationBell($input: NotificationBellListInput) {\n    listNotificationBell(input: $input) {\n      nextToken\n      unreadCount\n      items {\n        ...NotificationBellItemFields\n      }\n    }\n  }\n",
): (typeof documents)["\n  query ListNotificationBell($input: NotificationBellListInput) {\n    listNotificationBell(input: $input) {\n      nextToken\n      unreadCount\n      items {\n        ...NotificationBellItemFields\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation MarkNotificationBellAsRead($input: MarkNotificationBellAsReadInput!) {\n    markNotificationBellAsRead(input: $input) {\n      success\n      modifiedCount\n    }\n  }\n",
): (typeof documents)["\n  mutation MarkNotificationBellAsRead($input: MarkNotificationBellAsReadInput!) {\n    markNotificationBellAsRead(input: $input) {\n      success\n      modifiedCount\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation MarkSingleNotificationAsRead($input: MarkSingleNotificationInput!) {\n    markSingleNotificationAsRead(input: $input) {\n      success\n      modifiedCount\n    }\n  }\n",
): (typeof documents)["\n  mutation MarkSingleNotificationAsRead($input: MarkSingleNotificationInput!) {\n    markSingleNotificationAsRead(input: $input) {\n      success\n      modifiedCount\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation MarkAllNotificationsAsRead {\n    markAllNotificationsAsRead {\n      success\n      modifiedCount\n    }\n  }\n",
): (typeof documents)["\n  mutation MarkAllNotificationsAsRead {\n    markAllNotificationsAsRead {\n      success\n      modifiedCount\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  subscription OnMeetJoinableStatusChanged($tenantId: String!) {\n    onMeetJoinableStatusChanged(tenantId: $tenantId) {\n      tenantId\n      meetId\n      isJoinable\n    }\n  }\n",
): (typeof documents)["\n  subscription OnMeetJoinableStatusChanged($tenantId: String!) {\n    onMeetJoinableStatusChanged(tenantId: $tenantId) {\n      tenantId\n      meetId\n      isJoinable\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetAllMembers(\n    $spaceId: String!\n    $page: Float!\n    $roomId: String\n    $searchTerm: String\n    $sortBy: FileBundleSortEnum\n    $chatId: String\n    $meetId: String\n    $status: OnlineStatusEnum\n  ) {\n    getAllMembersOfASpace(\n      input: {\n        spaceId: $spaceId\n        page: $page\n        roomId: $roomId\n        limit: 10\n        filter: { searchTerm: $searchTerm, onlineStatus: $status }\n        sortBy: $sortBy\n        chatId: $chatId\n        meetId: $meetId\n      }\n    ) {\n      users {\n        member: userId {\n          _id\n          image\n          firstName\n          lastName\n          email\n          displayName\n          phoneNumber\n          location\n          timeZone\n          createdAt\n          isInMeet\n          \n        }\n        roleType\n        postCount\n        isSupervisor\n      }\n      total\n    }\n  }\n",
): (typeof documents)["\n  query GetAllMembers(\n    $spaceId: String!\n    $page: Float!\n    $roomId: String\n    $searchTerm: String\n    $sortBy: FileBundleSortEnum\n    $chatId: String\n    $meetId: String\n    $status: OnlineStatusEnum\n  ) {\n    getAllMembersOfASpace(\n      input: {\n        spaceId: $spaceId\n        page: $page\n        roomId: $roomId\n        limit: 10\n        filter: { searchTerm: $searchTerm, onlineStatus: $status }\n        sortBy: $sortBy\n        chatId: $chatId\n        meetId: $meetId\n      }\n    ) {\n      users {\n        member: userId {\n          _id\n          image\n          firstName\n          lastName\n          email\n          displayName\n          phoneNumber\n          location\n          timeZone\n          createdAt\n          isInMeet\n          \n        }\n        roleType\n        postCount\n        isSupervisor\n      }\n      total\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query Members($input: GetAllMembersOfASpaceInput!) {\n    getAllUsers:getAllMembersOfASpace(input: $input) {\n      users {\n        member: userId {\n          _id\n          image\n          firstName\n          lastName\n          email\n          displayName\n           location\n        timeZone\n          phoneNumber\n          createdAt\n          role\n        }\n      }\n      total\n    }\n  }\n",
): (typeof documents)["\n  query Members($input: GetAllMembersOfASpaceInput!) {\n    getAllUsers:getAllMembersOfASpace(input: $input) {\n      users {\n        member: userId {\n          _id\n          image\n          firstName\n          lastName\n          email\n          displayName\n           location\n        timeZone\n          phoneNumber\n          createdAt\n          role\n        }\n      }\n      total\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query UserMessages(\n    $space: String!\n    $room: String\n    $user: String\n    $nextToken: String\n  ) {\n    listSingleUserMessages(\n      input: {\n        limit: 50\n        space: $space\n        room: $room\n        userId: $user\n        nextToken: $nextToken\n      }\n    ) {\n      nextToken\n      prevToken\n      items {\n        ...Message\n      }\n    }\n  }\n",
): (typeof documents)["\n  query UserMessages(\n    $space: String!\n    $room: String\n    $user: String\n    $nextToken: String\n  ) {\n    listSingleUserMessages(\n      input: {\n        limit: 50\n        space: $space\n        room: $room\n        userId: $user\n        nextToken: $nextToken\n      }\n    ) {\n      nextToken\n      prevToken\n      items {\n        ...Message\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query Requests($input: GetInviteInfoInput!) {\n    getInviteInfo(input: $input) {\n      invites {\n        id: _id\n        createdAt\n        userId {\n          firstName\n          lastName\n          displayName\n          _id\n        }\n        role\n        inviteType\n        status\n        seen\n        spaceId {\n          _id\n          name\n          slug\n          spaceType\n        }\n        roomId {\n          _id\n          name\n          slug\n        }\n        meetId {\n          _id\n          name\n        }\n        mediaVersion {\n          _id\n          mediaInfo {\n            _id\n            name\n          }\n        }\n        shelfVersion {\n          _id\n          archiveInfo {\n            archiveName\n            _id\n          }\n        }\n      }\n      total\n    }\n  }\n",
): (typeof documents)["\n  query Requests($input: GetInviteInfoInput!) {\n    getInviteInfo(input: $input) {\n      invites {\n        id: _id\n        createdAt\n        userId {\n          firstName\n          lastName\n          displayName\n          _id\n        }\n        role\n        inviteType\n        status\n        seen\n        spaceId {\n          _id\n          name\n          slug\n          spaceType\n        }\n        roomId {\n          _id\n          name\n          slug\n        }\n        meetId {\n          _id\n          name\n        }\n        mediaVersion {\n          _id\n          mediaInfo {\n            _id\n            name\n          }\n        }\n        shelfVersion {\n          _id\n          archiveInfo {\n            archiveName\n            _id\n          }\n        }\n      }\n      total\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment Room on SpaceRoomPopulated {\n    _id\n    name\n    slug\n    description\n    spaceId {\n      slug\n      spaceType\n    }\n    discoveryImage\n    roomImage {\n      hash\n      url\n    }\n    participantCount\n    accessStatus\n    hubSettingInfo {\n      settings {\n        spaceAccess\n      }\n    }\n  }\n",
): (typeof documents)["\n  fragment Room on SpaceRoomPopulated {\n    _id\n    name\n    slug\n    description\n    spaceId {\n      slug\n      spaceType\n    }\n    discoveryImage\n    roomImage {\n      hash\n      url\n    }\n    participantCount\n    accessStatus\n    hubSettingInfo {\n      settings {\n        spaceAccess\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetAllRooms($input: GetAllSpaceRoomInput!) {\n    getAllSpaceRooms(input: $input) {\n      ...Room\n    }\n  }\n",
): (typeof documents)["\n  query GetAllRooms($input: GetAllSpaceRoomInput!) {\n    getAllSpaceRooms(input: $input) {\n      ...Room\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetSpaceRoomById($input: GetSpaceRoomByIdInput!) {\n    getSpaceRoomById(input: $input) {\n      ...Room\n    }\n  }\n",
): (typeof documents)["\n  query GetSpaceRoomById($input: GetSpaceRoomByIdInput!) {\n    getSpaceRoomById(input: $input) {\n      ...Room\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n mutation EditASpaceRoom($input: EditSpaceRoom!) {\n  editASpaceRoom(input: $input) {\n      ...Room\n    }\n  }\n",
): (typeof documents)["\n mutation EditASpaceRoom($input: EditSpaceRoom!) {\n  editASpaceRoom(input: $input) {\n      ...Room\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n query GetARoomParticipants($input: GetSpaceRoomByIdInput!) {\n  getSpaceRoomById(input: $input) {\n    members {\n      userId {\n        displayName\n        email\n        firstName\n        image\n        lastName\n        location\n        phoneNumber\n        role\n        timeZone\n      }\n      email\n      roleType\n      timeZone\n    }\n  }\n}\n",
): (typeof documents)["\n query GetARoomParticipants($input: GetSpaceRoomByIdInput!) {\n  getSpaceRoomById(input: $input) {\n    members {\n      userId {\n        displayName\n        email\n        firstName\n        image\n        lastName\n        location\n        phoneNumber\n        role\n        timeZone\n      }\n      email\n      roleType\n      timeZone\n    }\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation CreateRoom($data: CreateNewSpaceRoom!) {\n    createNewSpaceRoom(input: $data) {\n      ...Room\n    }\n  }\n",
): (typeof documents)["\n  mutation CreateRoom($data: CreateNewSpaceRoom!) {\n    createNewSpaceRoom(input: $data) {\n      ...Room\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation DeleteSpaceRoom($input: GetSpaceRoomByIdInput!) {\n    deleteSpaceRoom(input: $input)\n  }\n",
): (typeof documents)["\n  mutation DeleteSpaceRoom($input: GetSpaceRoomByIdInput!) {\n    deleteSpaceRoom(input: $input)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation TogglePinMessage($messageId: String!) {\n  togglePinMessage(messageId: $messageId)\n}\n",
): (typeof documents)["\n  mutation TogglePinMessage($messageId: String!) {\n  togglePinMessage(messageId: $messageId)\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query SavedMessages($input: PinQueryInput!) {\n    listPinMessages(input: $input) {\n      items {\n        _id\n        content\n        senderInfo {\n          _id\n          displayName\n          image\n        }\n      }\n      nextToken\n    }\n  }\n",
): (typeof documents)["\n  query SavedMessages($input: PinQueryInput!) {\n    listPinMessages(input: $input) {\n      items {\n        _id\n        content\n        senderInfo {\n          _id\n          displayName\n          image\n        }\n      }\n      nextToken\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment ShelfDetail on SimpleSpaceArchive {\n    _id\n    archiveName\n    description\n    files\n    createdBy\n    archiveType\n    viewOnly\n    defaultMediaAccess\n    meetId {\n      name\n    }\n    roomId {\n      name\n    }\n    spaceId {\n      name\n    }\n  }\n\n  fragment Shelf on ShelfVersion {\n    _id\n    accessStatus\n    hasAccess\n    settings {\n      archiveAccess\n    }\n    groupIds {\n      _id\n      groupName\n      slug\n    }\n    archiveInfo {\n      ...ShelfDetail\n    }\n    isSourceVersion\n    mediaCount\n    \n  }\n",
): (typeof documents)["\n  fragment ShelfDetail on SimpleSpaceArchive {\n    _id\n    archiveName\n    description\n    files\n    createdBy\n    archiveType\n    viewOnly\n    defaultMediaAccess\n    meetId {\n      name\n    }\n    roomId {\n      name\n    }\n    spaceId {\n      name\n    }\n  }\n\n  fragment Shelf on ShelfVersion {\n    _id\n    accessStatus\n    hasAccess\n    settings {\n      archiveAccess\n    }\n    groupIds {\n      _id\n      groupName\n      slug\n    }\n    archiveInfo {\n      ...ShelfDetail\n    }\n    isSourceVersion\n    mediaCount\n    \n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment MediaContent on MediaDataType {\n    _id\n    name\n    description\n    url\n    type\n    image\n    mediaType\n    hash\n    thumbnail\n    downloadUrl\n    location\n    size\n    customThumbnail\n    linkType\n    blogId\n    averageRatings\n    myRating\n    ratingsCount\n    totalRatings\n    tags\n    audioMetaData {\n      duration\n    }\n    videoMetaData {\n      duration\n    }\n    linkMetaData {\n      canEmbed\n      platform {\n        name\n        favicon\n      }\n    }\n    platform {\n      favicon\n      name\n    }\n    pricing {\n      cost\n      currency\n      discount\n    }\n    spaceInfo {\n      name\n      slug\n      spaceType\n      _id\n    }\n    roomInfo {\n      slug\n      name\n      _id\n    }\n    senderInfo {\n      image\n      displayName\n      firstName\n      lastName\n      _id\n    }\n    previewUrl\n    createdAt\n    modifiedAt\n  }\n  fragment MediaWithVersion on MediaVersion {\n    _id\n    access\n    accessStatus\n    groupIds {\n      _id\n      groupName\n      slug\n    }\n    commentStatus\n    mediaInfo {\n      ...MediaContent\n    }\n  }\n",
): (typeof documents)["\n  fragment MediaContent on MediaDataType {\n    _id\n    name\n    description\n    url\n    type\n    image\n    mediaType\n    hash\n    thumbnail\n    downloadUrl\n    location\n    size\n    customThumbnail\n    linkType\n    blogId\n    averageRatings\n    myRating\n    ratingsCount\n    totalRatings\n    tags\n    audioMetaData {\n      duration\n    }\n    videoMetaData {\n      duration\n    }\n    linkMetaData {\n      canEmbed\n      platform {\n        name\n        favicon\n      }\n    }\n    platform {\n      favicon\n      name\n    }\n    pricing {\n      cost\n      currency\n      discount\n    }\n    spaceInfo {\n      name\n      slug\n      spaceType\n      _id\n    }\n    roomInfo {\n      slug\n      name\n      _id\n    }\n    senderInfo {\n      image\n      displayName\n      firstName\n      lastName\n      _id\n    }\n    previewUrl\n    createdAt\n    modifiedAt\n  }\n  fragment MediaWithVersion on MediaVersion {\n    _id\n    access\n    accessStatus\n    groupIds {\n      _id\n      groupName\n      slug\n    }\n    commentStatus\n    mediaInfo {\n      ...MediaContent\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation CreateArchive($data: CreateNewSpaceArchive!) {\n    createNewSpaceArchive(input: $data) {\n      ...Shelf\n    }\n  }\n",
): (typeof documents)["\n  mutation CreateArchive($data: CreateNewSpaceArchive!) {\n    createNewSpaceArchive(input: $data) {\n      ...Shelf\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation EditShelf($input: EditSpaceArchive!) {\n    editSpaceArchive(input: $input) {\n      ...Shelf\n    }\n  }\n",
): (typeof documents)["\n  mutation EditShelf($input: EditSpaceArchive!) {\n    editSpaceArchive(input: $input) {\n      ...Shelf\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation DeleteShelf($input: DeleteSpaceArchiveInput!) {\n    deleteSpaceArchive(input: $input)\n  }\n",
): (typeof documents)["\n  mutation DeleteShelf($input: DeleteSpaceArchiveInput!) {\n    deleteSpaceArchive(input: $input)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetArchives($input: GetAllSpaceBlogInput!) {\n    getAllSpaceArchives(input: $input) {\n      ...Shelf\n    }\n  }\n",
): (typeof documents)["\n  query GetArchives($input: GetAllSpaceBlogInput!) {\n    getAllSpaceArchives(input: $input) {\n      ...Shelf\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetAllSpaceArchivesGlobal($input: GetAllSpaceBlogInput!) {\n  getAllSpaceArchivesGlobal(input: $input) {\n      ...Shelf\n    }\n  }\n",
): (typeof documents)["\n  query GetAllSpaceArchivesGlobal($input: GetAllSpaceBlogInput!) {\n  getAllSpaceArchivesGlobal(input: $input) {\n      ...Shelf\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetArchive($archiveId: ID!) {\n    getASpaceArchiveById(spaceArchiveId: $archiveId) {\n      ...Shelf\n    }\n  }\n",
): (typeof documents)["\n  query GetArchive($archiveId: ID!) {\n    getASpaceArchiveById(spaceArchiveId: $archiveId) {\n      ...Shelf\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n   query HubShelfContent(\n    $limit: Float!\n    $page: Float\n    $nextToken: String\n    $sortBy: FileBundleSortEnum\n    $mediaType: MediaTypeEnum\n    $searchTerm: String\n    $fileType: String\n    $userId: String\n    $tags: [String!]\n    $archiveIds: [String!]\n    $roomSlug: String\n    $spaceId: String\n    $date: DateFilterObject\n  ) {\n    getAllMediaDataByArchiveIdsForHub(\n      input: {\n        limit: $limit\n        page: $page\n        filter: {\n          mediaType: $mediaType\n          searchTerm: $searchTerm\n          fileType: $fileType\n          userId: $userId\n          tags: $tags\n          date: $date\n        }\n        archiveIds: $archiveIds\n        sortBy: $sortBy\n        nextToken: $nextToken\n        roomSlug: $roomSlug\n        spaceId: $spaceId\n      }\n    ) {\n      mediaData {\n        ...MediaWithVersion\n        shelfVersion {\n          _id\n        }\n      }\n      nextToken\n      total\n    }\n  }\n",
): (typeof documents)["\n   query HubShelfContent(\n    $limit: Float!\n    $page: Float\n    $nextToken: String\n    $sortBy: FileBundleSortEnum\n    $mediaType: MediaTypeEnum\n    $searchTerm: String\n    $fileType: String\n    $userId: String\n    $tags: [String!]\n    $archiveIds: [String!]\n    $roomSlug: String\n    $spaceId: String\n    $date: DateFilterObject\n  ) {\n    getAllMediaDataByArchiveIdsForHub(\n      input: {\n        limit: $limit\n        page: $page\n        filter: {\n          mediaType: $mediaType\n          searchTerm: $searchTerm\n          fileType: $fileType\n          userId: $userId\n          tags: $tags\n          date: $date\n        }\n        archiveIds: $archiveIds\n        sortBy: $sortBy\n        nextToken: $nextToken\n        roomSlug: $roomSlug\n        spaceId: $spaceId\n      }\n    ) {\n      mediaData {\n        ...MediaWithVersion\n        shelfVersion {\n          _id\n        }\n      }\n      nextToken\n      total\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n   query HubShelfContentGlobal(\n    $limit: Float!\n    $page: Float\n    $nextToken: String\n    $sortBy: FileBundleSortEnum\n    $mediaType: MediaTypeEnum\n    $searchTerm: String\n    $fileType: String\n    $userId: String\n    $tags: [String!]\n    $archiveIds: [String!]\n    $tenantId:String\n    $roomSlug: String\n    $spaceId: String\n    $date: DateFilterObject\n  ) {\n    getAllMediaDataByArchiveIdsForHubGlobal(\n      input: {\n        limit: $limit\n         page: $page\n        filter: {\n          mediaType: $mediaType\n          searchTerm: $searchTerm\n          fileType: $fileType\n          userId: $userId\n          tags: $tags\n          date: $date\n        }\n        archiveIds: $archiveIds\n        sortBy: $sortBy\n        nextToken: $nextToken\n        tenantId:  $tenantId\n        roomSlug: $roomSlug\n        spaceId: $spaceId\n      }\n    ) {\n      mediaData {\n        ...MediaWithVersion\n        shelfVersion {\n          _id\n        }\n      }\n      nextToken\n      total\n    }\n  }\n",
): (typeof documents)["\n   query HubShelfContentGlobal(\n    $limit: Float!\n    $page: Float\n    $nextToken: String\n    $sortBy: FileBundleSortEnum\n    $mediaType: MediaTypeEnum\n    $searchTerm: String\n    $fileType: String\n    $userId: String\n    $tags: [String!]\n    $archiveIds: [String!]\n    $tenantId:String\n    $roomSlug: String\n    $spaceId: String\n    $date: DateFilterObject\n  ) {\n    getAllMediaDataByArchiveIdsForHubGlobal(\n      input: {\n        limit: $limit\n         page: $page\n        filter: {\n          mediaType: $mediaType\n          searchTerm: $searchTerm\n          fileType: $fileType\n          userId: $userId\n          tags: $tags\n          date: $date\n        }\n        archiveIds: $archiveIds\n        sortBy: $sortBy\n        nextToken: $nextToken\n        tenantId:  $tenantId\n        roomSlug: $roomSlug\n        spaceId: $spaceId\n      }\n    ) {\n      mediaData {\n        ...MediaWithVersion\n        shelfVersion {\n          _id\n        }\n      }\n      nextToken\n      total\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query ShelfContent(\n    $limit: Float!\n    $archiveId: String!\n    $nextToken: String\n    $sortBy: FileBundleSortEnum\n    $mediaType: MediaTypeEnum\n    $searchTerm: String\n    $fileType: String\n    $userId: String\n    $tags: [String!]\n  ) {\n    getAllMediaDataByArchiveId(\n      input: {\n        archiveId: $archiveId\n        limit: $limit\n        filter: {\n          mediaType: $mediaType\n          searchTerm: $searchTerm\n          fileType: $fileType\n          userId: $userId\n          tags: $tags\n        }\n        sortBy: $sortBy\n        nextToken: $nextToken\n      }\n    ) {\n      mediaData {\n        ...MediaWithVersion\n      }\n      nextToken\n      total\n    }\n  }\n",
): (typeof documents)["\n  query ShelfContent(\n    $limit: Float!\n    $archiveId: String!\n    $nextToken: String\n    $sortBy: FileBundleSortEnum\n    $mediaType: MediaTypeEnum\n    $searchTerm: String\n    $fileType: String\n    $userId: String\n    $tags: [String!]\n  ) {\n    getAllMediaDataByArchiveId(\n      input: {\n        archiveId: $archiveId\n        limit: $limit\n        filter: {\n          mediaType: $mediaType\n          searchTerm: $searchTerm\n          fileType: $fileType\n          userId: $userId\n          tags: $tags\n        }\n        sortBy: $sortBy\n        nextToken: $nextToken\n      }\n    ) {\n      mediaData {\n        ...MediaWithVersion\n      }\n      nextToken\n      total\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation AddOrRemoveContentsToASpaceArchive(\n    $input: AddOrRemoveBlogsToASpaceArchiveInput!\n  ) {\n    addOrRemoveContentsToASpaceArchive(input: $input)\n  }\n",
): (typeof documents)["\n  mutation AddOrRemoveContentsToASpaceArchive(\n    $input: AddOrRemoveBlogsToASpaceArchiveInput!\n  ) {\n    addOrRemoveContentsToASpaceArchive(input: $input)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation CreateNewMediaData($input: NewMediaDataInput!) {\n    createNewMediaData(input: $input) {\n      mediaData {\n        ...MediaWithVersion\n      }\n    }\n  }\n",
): (typeof documents)["\n  mutation CreateNewMediaData($input: NewMediaDataInput!) {\n    createNewMediaData(input: $input) {\n      mediaData {\n        ...MediaWithVersion\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation EditAMediaData($input: EditMediaFileInput!) {\n    editAMediaData(input: $input) {\n      ...MediaWithVersion\n    }\n  }\n",
): (typeof documents)["\n  mutation EditAMediaData($input: EditMediaFileInput!) {\n    editAMediaData(input: $input) {\n      ...MediaWithVersion\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation EditMultipleMediaData($input: [EditMediaFileInput!]!) {\n  editMultipleMediaData(input: $input) {\n    ...MediaWithVersion\n  }\n}\n",
): (typeof documents)["\n  mutation EditMultipleMediaData($input: [EditMediaFileInput!]!) {\n  editMultipleMediaData(input: $input) {\n    ...MediaWithVersion\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation DeleteMedia($input: RemoveAVersionFromShelfInput!) {\n    removeAVersionFromShelf(input: $input)\n  }\n",
): (typeof documents)["\n  mutation DeleteMedia($input: RemoveAVersionFromShelfInput!) {\n    removeAVersionFromShelf(input: $input)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n mutation RemoveMultipleVersionsFromShelf($input: RemoveMultipleVersionsFromShelfInput!) {\n  removeMultipleVersionsFromShelf(input: $input)\n}\n",
): (typeof documents)["\n mutation RemoveMultipleVersionsFromShelf($input: RemoveMultipleVersionsFromShelfInput!) {\n  removeMultipleVersionsFromShelf(input: $input)\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n query LinkPreview($link: String) {\n  linkPreview(link: $link) {\n    _id\n\t\tlink\n\t\ttitle: name\n\t\tdescription\n\t\timage\n\t\tplatform{\n\t\t\tname\n\t\t\tfavicon\n\t\t}\n    url\n    canEmbed\n    linkType\n  }\n}\n",
): (typeof documents)["\n query LinkPreview($link: String) {\n  linkPreview(link: $link) {\n    _id\n\t\tlink\n\t\ttitle: name\n\t\tdescription\n\t\timage\n\t\tplatform{\n\t\t\tname\n\t\t\tfavicon\n\t\t}\n    url\n    canEmbed\n    linkType\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query MediaVersion($mediaVersionId: String) {\n    getAMediaVersionData(mediaVersionId: $mediaVersionId) {\n      ...MediaWithVersion\n    }\n  }\n",
): (typeof documents)["\n  query MediaVersion($mediaVersionId: String) {\n    getAMediaVersionData(mediaVersionId: $mediaVersionId) {\n      ...MediaWithVersion\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query MediaVersionGlobal($mediaVersionId: String) {\n    getAMediaVersionDataGlobal(mediaVersionId: $mediaVersionId) {\n      ...MediaWithVersion\n    }\n  }\n",
): (typeof documents)["\n  query MediaVersionGlobal($mediaVersionId: String) {\n    getAMediaVersionDataGlobal(mediaVersionId: $mediaVersionId) {\n      ...MediaWithVersion\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetAMediaData($mediaId: String!) {\n    getAMediaData(mediaId: $mediaId) {\n      ...MediaContent\n      _id\n      createdAt\n      modifiedAt\n      averageRatings\n      myRating\n      ratingsCount\n      totalRatings\n      senderInfo {\n        _id\n        displayName\n        firstName\n        lastName\n        image\n      }\n\n      access\n      description\n      name\n      url\n      type\n      image\n      mediaType\n      linkType\n      blogId\n      hash\n      thumbnail\n      location\n      size\n      customThumbnail\n      tags\n      groupIds {\n        _id\n        groupName\n        slug\n      }\n      pricing {\n        cost\n        currency\n        discount\n      }\n    }\n  }\n",
): (typeof documents)["\n  query GetAMediaData($mediaId: String!) {\n    getAMediaData(mediaId: $mediaId) {\n      ...MediaContent\n      _id\n      createdAt\n      modifiedAt\n      averageRatings\n      myRating\n      ratingsCount\n      totalRatings\n      senderInfo {\n        _id\n        displayName\n        firstName\n        lastName\n        image\n      }\n\n      access\n      description\n      name\n      url\n      type\n      image\n      mediaType\n      linkType\n      blogId\n      hash\n      thumbnail\n      location\n      size\n      customThumbnail\n      tags\n      groupIds {\n        _id\n        groupName\n        slug\n      }\n      pricing {\n        cost\n        currency\n        discount\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation AddMediaRating($input: AddMediaRatingInput!) {\n    addMediaRating(input: $input) {\n      totalRatings\n      ratingsCount\n      myRating\n      averageRatings\n    }\n  }\n",
): (typeof documents)["\n  mutation AddMediaRating($input: AddMediaRatingInput!) {\n    addMediaRating(input: $input) {\n      totalRatings\n      ratingsCount\n      myRating\n      averageRatings\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query ShareShelfSuggestions(\n    $getAllSpaceArchivesForCreatingVersionInput2: GetAllSpaceBlogInput!\n  ) {\n    getAllSpaceArchivesForCreatingVersion(\n      input: $getAllSpaceArchivesForCreatingVersionInput2\n    ) {\n      _id\n      archiveName\n      source\n      alreadyExists\n      archiveType\n      sourceFrom\n      archiveSettingInfo{\n\t\t\tarchiveAccess\n\t\t}\n    }\n  }\n",
): (typeof documents)["\n  query ShareShelfSuggestions(\n    $getAllSpaceArchivesForCreatingVersionInput2: GetAllSpaceBlogInput!\n  ) {\n    getAllSpaceArchivesForCreatingVersion(\n      input: $getAllSpaceArchivesForCreatingVersionInput2\n    ) {\n      _id\n      archiveName\n      source\n      alreadyExists\n      archiveType\n      sourceFrom\n      archiveSettingInfo{\n\t\t\tarchiveAccess\n\t\t}\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation CreateNewShelfVersion($input: CreateNewShelfVersionInput!) {\n    createNewShelfVersion(input: $input) {\n      ...Shelf\n    }\n  }\n",
): (typeof documents)["\n  mutation CreateNewShelfVersion($input: CreateNewShelfVersionInput!) {\n    createNewShelfVersion(input: $input) {\n      ...Shelf\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query MediaTagByArchive($spaceArchiveId: ID!) {\n    getAllMediaTagsForAArchive(spaceArchiveId: $spaceArchiveId)\n  }\n",
): (typeof documents)["\n  query MediaTagByArchive($spaceArchiveId: ID!) {\n    getAllMediaTagsForAArchive(spaceArchiveId: $spaceArchiveId)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query MediaTags($input: GetAllSpaceBlogInput!) {\n    getAllMediaTags(input: $input)\n  }\n",
): (typeof documents)["\n  query MediaTags($input: GetAllSpaceBlogInput!) {\n    getAllMediaTags(input: $input)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query MediaTagsGlobal($input: GetAllSpaceBlogInput!) {\n    getAllMediaTagsGlobal(input: $input)\n  }\n",
): (typeof documents)["\n  query MediaTagsGlobal($input: GetAllSpaceBlogInput!) {\n    getAllMediaTagsGlobal(input: $input)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetAllMembersOfAContent($input: GetAllMembersOfAContent!) {\n    getAllMembersOfAContent(input: $input) {\n      _id\n      displayName\n      firstName\n      lastName\n      email\n    }\n  }\n",
): (typeof documents)["\n  query GetAllMembersOfAContent($input: GetAllMembersOfAContent!) {\n    getAllMembersOfAContent(input: $input) {\n      _id\n      displayName\n      firstName\n      lastName\n      email\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query CheckExistenceOfAMediaInShelves(\n    $checkExistenceOfAMediaInShelvesInput2: CheckExistenceOfAMediaInShelfInput!\n  ) {\n    checkExistenceOfAMediaInShelves(\n      input: $checkExistenceOfAMediaInShelvesInput2\n    ) {\n      isExists\n      name\n      _id: shelfId\n    }\n  }\n",
): (typeof documents)["\n  query CheckExistenceOfAMediaInShelves(\n    $checkExistenceOfAMediaInShelvesInput2: CheckExistenceOfAMediaInShelfInput!\n  ) {\n    checkExistenceOfAMediaInShelves(\n      input: $checkExistenceOfAMediaInShelvesInput2\n    ) {\n      isExists\n      name\n      _id: shelfId\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query ShelfThumbnails($input: PointerMediaInput!) {\n    getAllMediaWithPointer(input: $input) {\n      medias {\n        _id\n        mediaInfo {\n          name\n          image\n          customThumbnail\n        thumbnail\n        _id\n        }\n        shelfVersion {\n          _id\n        }\n      }\n      nextToken\n      prevToken\n    }\n  }\n",
): (typeof documents)["\n  query ShelfThumbnails($input: PointerMediaInput!) {\n    getAllMediaWithPointer(input: $input) {\n      medias {\n        _id\n        mediaInfo {\n          name\n          image\n          customThumbnail\n        thumbnail\n        _id\n        }\n        shelfVersion {\n          _id\n        }\n      }\n      nextToken\n      prevToken\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation CreateProduct($input: CreateProductInput!) {\n    createProduct(input: $input) {\n      _id\n      tenantId\n      name\n      description\n      images\n      basePrice\n      fulfillmentType\n      status\n      variants {\n        id\n        label\n        sku\n        price\n        inventory\n        printifyVariantId\n        isAvailable\n      }\n      category\n      tags\n      totalInventory\n      printifyProductId\n      printifyShopId\n      assignedSpaces\n      pickupAvailable\n      shippingRate\n      createdAt\n      updatedAt\n    }\n  }\n",
): (typeof documents)["\n  mutation CreateProduct($input: CreateProductInput!) {\n    createProduct(input: $input) {\n      _id\n      tenantId\n      name\n      description\n      images\n      basePrice\n      fulfillmentType\n      status\n      variants {\n        id\n        label\n        sku\n        price\n        inventory\n        printifyVariantId\n        isAvailable\n      }\n      category\n      tags\n      totalInventory\n      printifyProductId\n      printifyShopId\n      assignedSpaces\n      pickupAvailable\n      shippingRate\n      createdAt\n      updatedAt\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation UpdateProduct($id: String!, $input: UpdateProductInput!) {\n    updateProduct(id: $id, input: $input) {\n      _id\n      name\n      description\n      images\n      basePrice\n      fulfillmentType\n      status\n      variants {\n        id\n        label\n        sku\n        price\n        inventory\n        printifyVariantId\n        isAvailable\n      }\n      category\n      tags\n      totalInventory\n      assignedSpaces\n      pickupAvailable\n      shippingRate\n      updatedAt\n    }\n  }\n",
): (typeof documents)["\n  mutation UpdateProduct($id: String!, $input: UpdateProductInput!) {\n    updateProduct(id: $id, input: $input) {\n      _id\n      name\n      description\n      images\n      basePrice\n      fulfillmentType\n      status\n      variants {\n        id\n        label\n        sku\n        price\n        inventory\n        printifyVariantId\n        isAvailable\n      }\n      category\n      tags\n      totalInventory\n      assignedSpaces\n      pickupAvailable\n      shippingRate\n      updatedAt\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation ArchiveProduct($id: String!) {\n    archiveProduct(id: $id) {\n      _id\n      status\n      updatedAt\n    }\n  }\n",
): (typeof documents)["\n  mutation ArchiveProduct($id: String!) {\n    archiveProduct(id: $id) {\n      _id\n      status\n      updatedAt\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation DeleteProduct($id: String!) {\n    deleteProduct(id: $id) {\n      _id\n    }\n  }\n",
): (typeof documents)["\n  mutation DeleteProduct($id: String!) {\n    deleteProduct(id: $id) {\n      _id\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation AssignProductToSpaces($productId: String!, $spaceIds: [String!]!) {\n    assignProductToSpaces(productId: $productId, spaceIds: $spaceIds) {\n      _id\n      assignedSpaces\n      updatedAt\n    }\n  }\n",
): (typeof documents)["\n  mutation AssignProductToSpaces($productId: String!, $spaceIds: [String!]!) {\n    assignProductToSpaces(productId: $productId, spaceIds: $spaceIds) {\n      _id\n      assignedSpaces\n      updatedAt\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation CreateCampaign($input: CreateCampaignInput!) {\n    createCampaign(input: $input) {\n      _id\n      tenantId\n      spaceId\n      name\n      description\n      productIds\n      discounts {\n        scope\n        productId\n        type\n        value\n      }\n      startDate\n      endDate\n      isActive\n      isPublished\n      createdAt\n      updatedAt\n    }\n  }\n",
): (typeof documents)["\n  mutation CreateCampaign($input: CreateCampaignInput!) {\n    createCampaign(input: $input) {\n      _id\n      tenantId\n      spaceId\n      name\n      description\n      productIds\n      discounts {\n        scope\n        productId\n        type\n        value\n      }\n      startDate\n      endDate\n      isActive\n      isPublished\n      createdAt\n      updatedAt\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation UpdateCampaign($id: String!, $input: UpdateCampaignInput!) {\n    updateCampaign(id: $id, input: $input) {\n      _id\n      name\n      description\n      productIds\n      discounts {\n        scope\n        productId\n        type\n        value\n      }\n      startDate\n      endDate\n      isActive\n      isPublished\n      updatedAt\n    }\n  }\n",
): (typeof documents)["\n  mutation UpdateCampaign($id: String!, $input: UpdateCampaignInput!) {\n    updateCampaign(id: $id, input: $input) {\n      _id\n      name\n      description\n      productIds\n      discounts {\n        scope\n        productId\n        type\n        value\n      }\n      startDate\n      endDate\n      isActive\n      isPublished\n      updatedAt\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation DeleteCampaign($id: String!) {\n    deleteCampaign(id: $id) {\n      _id\n    }\n  }\n",
): (typeof documents)["\n  mutation DeleteCampaign($id: String!) {\n    deleteCampaign(id: $id) {\n      _id\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation PublishCampaign($id: String!, $channel: String!, $channelId: String) {\n    publishCampaign(id: $id, channel: $channel, channelId: $channelId) {\n      _id\n      isPublished\n      deployments {\n        _id\n        channel\n        channelId\n        channelLabel\n        deployedAt\n      }\n      updatedAt\n    }\n  }\n",
): (typeof documents)["\n  mutation PublishCampaign($id: String!, $channel: String!, $channelId: String) {\n    publishCampaign(id: $id, channel: $channel, channelId: $channelId) {\n      _id\n      isPublished\n      deployments {\n        _id\n        channel\n        channelId\n        channelLabel\n        deployedAt\n      }\n      updatedAt\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation CreateOrder($input: CreateOrderInput!) {\n    createOrder(input: $input) {\n      clientSecret\n      paymentIntentId\n      orderId\n    }\n  }\n",
): (typeof documents)["\n  mutation CreateOrder($input: CreateOrderInput!) {\n    createOrder(input: $input) {\n      clientSecret\n      paymentIntentId\n      orderId\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation UpdateOrderStatus($orderId: String!, $status: String!) {\n    updateOrderStatus(orderId: $orderId, status: $status) {\n      _id\n      status\n      confirmedAt\n      fulfillmentStatus\n    }\n  }\n",
): (typeof documents)["\n  mutation UpdateOrderStatus($orderId: String!, $status: String!) {\n    updateOrderStatus(orderId: $orderId, status: $status) {\n      _id\n      status\n      confirmedAt\n      fulfillmentStatus\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation ConfirmOrderGlobal($paymentIntentId: String!) {\n    confirmOrderGlobal(paymentIntentId: $paymentIntentId) {\n      orderId\n      status\n      fulfillmentStatus\n      items {\n        type\n        productName\n        variantLabel\n        fulfillmentType\n        quantity\n        unitPrice\n        subtotal\n      }\n    }\n  }\n",
): (typeof documents)["\n  mutation ConfirmOrderGlobal($paymentIntentId: String!) {\n    confirmOrderGlobal(paymentIntentId: $paymentIntentId) {\n      orderId\n      status\n      fulfillmentStatus\n      items {\n        type\n        productName\n        variantLabel\n        fulfillmentType\n        quantity\n        unitPrice\n        subtotal\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetHubOrders($tenantId: String!, $status: String, $fulfillmentStatus: String) {\n    getHubOrders(tenantId: $tenantId, status: $status, fulfillmentStatus: $fulfillmentStatus) {\n      _id\n      paymentIntentId\n      tenantId\n      spaceId\n      spaceEventId\n      items {\n        id\n        type\n        productName\n        variantLabel\n        fulfillmentType\n        quantity\n        unitPrice\n        subtotal\n      }\n      subtotal\n      attendeeInfo {\n        name\n        email\n      }\n      status\n      fulfillmentStatus\n      createdAt\n      confirmedAt\n      printifyOrderId\n    }\n  }\n",
): (typeof documents)["\n  query GetHubOrders($tenantId: String!, $status: String, $fulfillmentStatus: String) {\n    getHubOrders(tenantId: $tenantId, status: $status, fulfillmentStatus: $fulfillmentStatus) {\n      _id\n      paymentIntentId\n      tenantId\n      spaceId\n      spaceEventId\n      items {\n        id\n        type\n        productName\n        variantLabel\n        fulfillmentType\n        quantity\n        unitPrice\n        subtotal\n      }\n      subtotal\n      attendeeInfo {\n        name\n        email\n      }\n      status\n      fulfillmentStatus\n      createdAt\n      confirmedAt\n      printifyOrderId\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetOrderDetail($orderId: String!) {\n    getOrderDetail(orderId: $orderId) {\n      _id\n      paymentIntentId\n      tenantId\n      spaceId\n      spaceEventId\n      items {\n        id\n        type\n        ticketTierId\n        ticketTierName\n        productId\n        productName\n        variantId\n        variantLabel\n        fulfillmentType\n        printifyProductId\n        printifyVariantId\n        quantity\n        unitPrice\n        subtotal\n      }\n      subtotal\n      platformFee\n      shippingAddress {\n        name\n        line1\n        line2\n        city\n        state\n        zip\n        country\n      }\n      attendeeInfo {\n        name\n        email\n      }\n      status\n      fulfillmentStatus\n      createdAt\n      confirmedAt\n      printifyOrderId\n    }\n  }\n",
): (typeof documents)["\n  query GetOrderDetail($orderId: String!) {\n    getOrderDetail(orderId: $orderId) {\n      _id\n      paymentIntentId\n      tenantId\n      spaceId\n      spaceEventId\n      items {\n        id\n        type\n        ticketTierId\n        ticketTierName\n        productId\n        productName\n        variantId\n        variantLabel\n        fulfillmentType\n        printifyProductId\n        printifyVariantId\n        quantity\n        unitPrice\n        subtotal\n      }\n      subtotal\n      platformFee\n      shippingAddress {\n        name\n        line1\n        line2\n        city\n        state\n        zip\n        country\n      }\n      attendeeInfo {\n        name\n        email\n      }\n      status\n      fulfillmentStatus\n      createdAt\n      confirmedAt\n      printifyOrderId\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation ConnectPrintify($tenantId: String!, $apiKey: String!, $shopId: String!) {\n    connectPrintify(tenantId: $tenantId, apiKey: $apiKey, shopId: $shopId)\n  }\n",
): (typeof documents)["\n  mutation ConnectPrintify($tenantId: String!, $apiKey: String!, $shopId: String!) {\n    connectPrintify(tenantId: $tenantId, apiKey: $apiKey, shopId: $shopId)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation ImportPrintifyProducts($tenantId: String!, $spaceId: String, $printifyProductIds: [String!]!) {\n    importPrintifyProducts(tenantId: $tenantId, spaceId: $spaceId, printifyProductIds: $printifyProductIds) {\n      _id\n      name\n      fulfillmentType\n      status\n      images\n      basePrice\n      variants {\n        id\n        label\n        price\n        isAvailable\n      }\n    }\n  }\n",
): (typeof documents)["\n  mutation ImportPrintifyProducts($tenantId: String!, $spaceId: String, $printifyProductIds: [String!]!) {\n    importPrintifyProducts(tenantId: $tenantId, spaceId: $spaceId, printifyProductIds: $printifyProductIds) {\n      _id\n      name\n      fulfillmentType\n      status\n      images\n      basePrice\n      variants {\n        id\n        label\n        price\n        isAvailable\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation TriggerPrintifyOrder($orderId: String!) {\n    triggerPrintifyOrder(orderId: $orderId)\n  }\n",
): (typeof documents)["\n  mutation TriggerPrintifyOrder($orderId: String!) {\n    triggerPrintifyOrder(orderId: $orderId)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetPrintifyShops($tenantId: String!) {\n    getPrintifyShops(tenantId: $tenantId) {\n      id\n      title\n    }\n  }\n",
): (typeof documents)["\n  query GetPrintifyShops($tenantId: String!) {\n    getPrintifyShops(tenantId: $tenantId) {\n      id\n      title\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetPrintifyCatalog($tenantId: String!, $shopId: String!, $page: Int, $limit: Int) {\n    getPrintifyCatalog(tenantId: $tenantId, shopId: $shopId, page: $page, limit: $limit) {\n      printifyProductId\n      title\n      description\n      images\n      variants {\n        printifyVariantId\n        title\n        price\n      }\n    }\n  }\n",
): (typeof documents)["\n  query GetPrintifyCatalog($tenantId: String!, $shopId: String!, $page: Int, $limit: Int) {\n    getPrintifyCatalog(tenantId: $tenantId, shopId: $shopId, page: $page, limit: $limit) {\n      printifyProductId\n      title\n      description\n      images\n      variants {\n        printifyVariantId\n        title\n        price\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation RecordCampaignView($input: RecordCampaignViewInput!) {\n    recordCampaignView(input: $input) {\n      campaignId\n      sourceType\n      createdAt\n    }\n  }\n",
): (typeof documents)["\n  mutation RecordCampaignView($input: RecordCampaignViewInput!) {\n    recordCampaignView(input: $input) {\n      campaignId\n      sourceType\n      createdAt\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetCampaignViews($campaignId: String!) {\n    getCampaignViews(campaignId: $campaignId) {\n      campaignId\n      userId\n      sourceType\n      sourceId\n      ref\n      createdAt\n    }\n  }\n",
): (typeof documents)["\n  query GetCampaignViews($campaignId: String!) {\n    getCampaignViews(campaignId: $campaignId) {\n      campaignId\n      userId\n      sourceType\n      sourceId\n      ref\n      createdAt\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment Space on Space {\n    _id\n    name\n    description\n    slug\n    banner: discoveryImage\n    image: spaceImage {\n      hash\n      url\n    }\n    spaceType\n    bannerOverlayEnabled\n    bannerOverlayOpacity\n    bannerOverlayDirection\n    bannerTitleVisible\n  }\n",
): (typeof documents)["\n  fragment Space on Space {\n    _id\n    name\n    description\n    slug\n    banner: discoveryImage\n    image: spaceImage {\n      hash\n      url\n    }\n    spaceType\n    bannerOverlayEnabled\n    bannerOverlayOpacity\n    bannerOverlayDirection\n    bannerTitleVisible\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment SpaceDiscovery on Space {\n    _id\n    name\n    description\n    slug\n    image: spaceImage {\n      hash\n      url\n    }\n    hubSettingInfo {\n      settings {\n        spaceAccess\n      }\n    }\n    spaceType\n    members {\n      email\n    }\n  }\n",
): (typeof documents)["\n  fragment SpaceDiscovery on Space {\n    _id\n    name\n    description\n    slug\n    image: spaceImage {\n      hash\n      url\n    }\n    hubSettingInfo {\n      settings {\n        spaceAccess\n      }\n    }\n    spaceType\n    members {\n      email\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query Space($spaceId: String!) {\n    getSpaceById(spaceId: $spaceId) {\n      ...Space\n      description\n      accessStatus\n      hubSettingInfo {\n        settings {\n          spaceAccess\n          defaultCenterPanel\n          profileVisibility {\n            directMessage\n            directMeet\n            location\n            isTurnedOn\n            latestPostAndContent\n          }\n          participantAccess {\n            creatingRoom\n            invitingParticipants\n            publishingPosts\n            libraryCollection\n          }\n        }\n      }\n      meetupSolutions {\n        broadCast\n        meet\n        meetings\n        webinars\n      }\n      albumEnabled\n    }\n  }\n",
): (typeof documents)["\n  query Space($spaceId: String!) {\n    getSpaceById(spaceId: $spaceId) {\n      ...Space\n      description\n      accessStatus\n      hubSettingInfo {\n        settings {\n          spaceAccess\n          defaultCenterPanel\n          profileVisibility {\n            directMessage\n            directMeet\n            location\n            isTurnedOn\n            latestPostAndContent\n          }\n          participantAccess {\n            creatingRoom\n            invitingParticipants\n            publishingPosts\n            libraryCollection\n          }\n        }\n      }\n      meetupSolutions {\n        broadCast\n        meet\n        meetings\n        webinars\n      }\n      albumEnabled\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetASpaceGlobal($input: GetASpaceByIdGlobalInput!) {\n  getASpaceGlobal(input: $input) {\n      ...Space\n      description\n      accessStatus\n      hubSettingInfo {\n        settings {\n          spaceAccess\n          defaultCenterPanel\n          profileVisibility {\n            directMessage\n            directMeet\n            location\n            isTurnedOn\n            latestPostAndContent\n          }\n          participantAccess {\n            creatingRoom\n            invitingParticipants\n            publishingPosts\n            libraryCollection\n          }\n        }\n      }\n      meetupSolutions {\n        broadCast\n        meet\n        meetings\n        webinars\n      }\n      albumEnabled\n    }\n  }\n",
): (typeof documents)["\n  query GetASpaceGlobal($input: GetASpaceByIdGlobalInput!) {\n  getASpaceGlobal(input: $input) {\n      ...Space\n      description\n      accessStatus\n      hubSettingInfo {\n        settings {\n          spaceAccess\n          defaultCenterPanel\n          profileVisibility {\n            directMessage\n            directMeet\n            location\n            isTurnedOn\n            latestPostAndContent\n          }\n          participantAccess {\n            creatingRoom\n            invitingParticipants\n            publishingPosts\n            libraryCollection\n          }\n        }\n      }\n      meetupSolutions {\n        broadCast\n        meet\n        meetings\n        webinars\n      }\n      albumEnabled\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GlobalSpaces($input: GetSpaceInput!) {\n    getAllSpacesGlobal(input: $input) {\n      spaces {\n        ...SpaceDiscovery\n      }\n      total\n    }\n  }\n",
): (typeof documents)["\n  query GlobalSpaces($input: GetSpaceInput!) {\n    getAllSpacesGlobal(input: $input) {\n      spaces {\n        ...SpaceDiscovery\n      }\n      total\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GlobalUserSpaces($input: GetSpaceInput!) {\n    getAllSpaces(input: $input) {\n      spaces {\n        ...SpaceDiscovery\n      }\n      total\n    }\n  }\n",
): (typeof documents)["\n  query GlobalUserSpaces($input: GetSpaceInput!) {\n    getAllSpaces(input: $input) {\n      spaces {\n        ...SpaceDiscovery\n      }\n      total\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetAllRecentSpaces($input: GetSpaceInput!) {\n    getAllRecentEntities(input: $input) {\n      total\n      spaces: entities {\n        _id\n        name\n        slug\n        entityType\n        spaceType\n        image {\n          hash\n          url\n        }\n        memberCount\n        room {\n        slug\n        name\n        _id\n      }\n      space {\n        _id\n        slug\n        name\n        description\n      }\n      }\n    }\n  }\n",
): (typeof documents)["\n  query GetAllRecentSpaces($input: GetSpaceInput!) {\n    getAllRecentEntities(input: $input) {\n      total\n      spaces: entities {\n        _id\n        name\n        slug\n        entityType\n        spaceType\n        image {\n          hash\n          url\n        }\n        memberCount\n        room {\n        slug\n        name\n        _id\n      }\n      space {\n        _id\n        slug\n        name\n        description\n      }\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation UpdateLastSpaceAccess($spaceId: String!) {\n  updateLastSpaceAccess(spaceId: $spaceId)\n}\n",
): (typeof documents)["\n  mutation UpdateLastSpaceAccess($spaceId: String!) {\n  updateLastSpaceAccess(spaceId: $spaceId)\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query MySpaces {\n    getMySpaces {\n      ...Space\n      roomCount\n      participantCount\n    }\n  }\n",
): (typeof documents)["\n  query MySpaces {\n    getMySpaces {\n      ...Space\n      roomCount\n      participantCount\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query MySpaceCount {\n    getMySpacesCount\n  }\n",
): (typeof documents)["\n  query MySpaceCount {\n    getMySpacesCount\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation CreateSpace($data: CreateNewSpace!) {\n    createNewSpace(input: $data){\n      ...Space\n    }\n  }\n",
): (typeof documents)["\n  mutation CreateSpace($data: CreateNewSpace!) {\n    createNewSpace(input: $data){\n      ...Space\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation EditSpace($data: EditSpace!) {\n    editASpace(input: $data) {\n      ...Space\n    }\n  }\n",
): (typeof documents)["\n  mutation EditSpace($data: EditSpace!) {\n    editASpace(input: $data) {\n      ...Space\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation RemoveSpace($spaceId: String!) {\n    removeASpace(spaceId: $spaceId)\n  }\n",
): (typeof documents)["\n  mutation RemoveSpace($spaceId: String!) {\n    removeASpace(spaceId: $spaceId)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation JoinSpace($spaceId: String!) {\n    joinASpace(spaceId: $spaceId)\n  }\n",
): (typeof documents)["\n  mutation JoinSpace($spaceId: String!) {\n    joinASpace(spaceId: $spaceId)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetSpaceEmbed($spaceId: String!) {\n    getSpaceById(spaceId: $spaceId) {\n      _id\n      name\n    }\n  }\n",
): (typeof documents)["\n  query GetSpaceEmbed($spaceId: String!) {\n    getSpaceById(spaceId: $spaceId) {\n      _id\n      name\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetAllSpacesForAdmin($input: GetSpaceInput!) {\n    getAllSpacesForAdmin(input: $input) {\n      spaces {\n        _id\n        name\n        slug\n        spaceType\n        createdAt\n        participantCount\n        visitationCount\n        isFeatured\n      }\n      total\n    }\n  }\n",
): (typeof documents)["\n  query GetAllSpacesForAdmin($input: GetSpaceInput!) {\n    getAllSpacesForAdmin(input: $input) {\n      spaces {\n        _id\n        name\n        slug\n        spaceType\n        createdAt\n        participantCount\n        visitationCount\n        isFeatured\n      }\n      total\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nquery GetASpaceHubSetting($input: SpaceHubSettingInput!) {\n  getASpaceHubSetting(input: $input) {\n    _id\n    settings {\n      embeddedCode\n      link\n      participantAccess {\n        creatingMeetups\n        creatingRoom\n        invitingParticipants\n        libraryCollection\n        publishingPosts\n        app\n      }\n      profileVisibility {\n        directMeet\n        directMessage\n        isTurnedOn\n        latestPostAndContent\n        location\n      }\n      spaceAccess\n      enablingAddingMembers\n    }\n  }\n}\n",
): (typeof documents)["\nquery GetASpaceHubSetting($input: SpaceHubSettingInput!) {\n  getASpaceHubSetting(input: $input) {\n    _id\n    settings {\n      embeddedCode\n      link\n      participantAccess {\n        creatingMeetups\n        creatingRoom\n        invitingParticipants\n        libraryCollection\n        publishingPosts\n        app\n      }\n      profileVisibility {\n        directMeet\n        directMessage\n        isTurnedOn\n        latestPostAndContent\n        location\n      }\n      spaceAccess\n      enablingAddingMembers\n    }\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nmutation EditAHubSetting($input: EditAHubSettingInput!) {\n  editAHubSetting(input: $input) {\n    _id\n    settings {\n      embeddedCode\n      link\n      participantAccess {\n        creatingMeetups\n        creatingRoom\n        invitingParticipants\n        libraryCollection\n        publishingPosts\n        app\n      }\n      profileVisibility {\n        directMeet\n        directMessage\n        isTurnedOn\n        latestPostAndContent\n        location\n      }\n      spaceAccess\n      enablingAddingMembers\n    }\n  }\n}\n",
): (typeof documents)["\nmutation EditAHubSetting($input: EditAHubSettingInput!) {\n  editAHubSetting(input: $input) {\n    _id\n    settings {\n      embeddedCode\n      link\n      participantAccess {\n        creatingMeetups\n        creatingRoom\n        invitingParticipants\n        libraryCollection\n        publishingPosts\n        app\n      }\n      profileVisibility {\n        directMeet\n        directMessage\n        isTurnedOn\n        latestPostAndContent\n        location\n      }\n      spaceAccess\n      enablingAddingMembers\n    }\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment SpaceList on Space {\n    _id\n    name\n    slug\n    spaceType\n  }\n",
): (typeof documents)["\n  fragment SpaceList on Space {\n    _id\n    name\n    slug\n    spaceType\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query MySpaceList {\n    getMySpaces {\n      ...SpaceList\n      roomCount\n    }\n  }\n",
): (typeof documents)["\n  query MySpaceList {\n    getMySpaces {\n      ...SpaceList\n      roomCount\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query RecommendedSpaceList($input: GetSpaceInput!) {\n    getAllSpaces(input: $input) {\n      spaces {\n        ...SpaceList\n        accessStatus\n        description\n        hubSettingInfo {\n          settings {\n            spaceAccess\n          }\n        }\n      }\n    }\n  }\n",
): (typeof documents)["\n  query RecommendedSpaceList($input: GetSpaceInput!) {\n    getAllSpaces(input: $input) {\n      spaces {\n        ...SpaceList\n        accessStatus\n        description\n        hubSettingInfo {\n          settings {\n            spaceAccess\n          }\n        }\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetSharedSpaces($input: GetSpaceInput!) {\n  getSharedSpaces(input: $input) {\n    total\n    spaces {\n      _id\n        name\n        description\n        slug\n        spaceType\n      spaceImage {\n        hash\n        url\n      }\n    }\n  }\n}\n",
): (typeof documents)["\n  query GetSharedSpaces($input: GetSpaceInput!) {\n  getSharedSpaces(input: $input) {\n    total\n    spaces {\n      _id\n        name\n        description\n        slug\n        spaceType\n      spaceImage {\n        hash\n        url\n      }\n    }\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment StorySummary on Story {\n    _id\n    storyId: id\n    name\n    storyType\n    vision\n    story\n    owner {\n      _id\n      firstName\n      lastName\n      displayName\n    }\n    parentId {\n      _id\n      name\n    }\n    createdAt\n  }\n",
): (typeof documents)["\n  fragment StorySummary on Story {\n    _id\n    storyId: id\n    name\n    storyType\n    vision\n    story\n    owner {\n      _id\n      firstName\n      lastName\n      displayName\n    }\n    parentId {\n      _id\n      name\n    }\n    createdAt\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment Story on Story {\n    _id\n    storyId: id\n    name\n    owner {\n      _id\n      firstName\n      lastName\n      displayName\n    }\n    createdBy {\n      _id\n      firstName\n      lastName\n      displayName\n    }\n    parentId {\n      _id\n    }\n    storyType\n    spaceId {\n      slug\n      name\n    }\n    updatedAt\n    createdAt\n    access\n  }\n",
): (typeof documents)["\n  fragment Story on Story {\n    _id\n    storyId: id\n    name\n    owner {\n      _id\n      firstName\n      lastName\n      displayName\n    }\n    createdBy {\n      _id\n      firstName\n      lastName\n      displayName\n    }\n    parentId {\n      _id\n    }\n    storyType\n    spaceId {\n      slug\n      name\n    }\n    updatedAt\n    createdAt\n    access\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetStories(\n    $limit: Int\n    $page: Int\n    $space: String\n    $storyType: StoryTypeEnum\n    $room: String\n  ) {\n    getAllStories(\n      input: {\n        limit: $limit\n        page: $page\n        space: $space\n        storyType: $storyType\n        room: $room\n      }\n    ) {\n      stories {\n        ...StorySummary\n      }\n      total\n    }\n  }\n",
): (typeof documents)["\n  query GetStories(\n    $limit: Int\n    $page: Int\n    $space: String\n    $storyType: StoryTypeEnum\n    $room: String\n  ) {\n    getAllStories(\n      input: {\n        limit: $limit\n        page: $page\n        space: $space\n        storyType: $storyType\n        room: $room\n      }\n    ) {\n      stories {\n        ...StorySummary\n      }\n      total\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query StoryOptions($getAllStoriesInput2: getAllProjectInput!) {\n    getAllStories(input: $getAllStoriesInput2) {\n      stories {\n         _id\n        name\n      }\n    }\n  }\n",
): (typeof documents)["\n  query StoryOptions($getAllStoriesInput2: getAllProjectInput!) {\n    getAllStories(input: $getAllStoriesInput2) {\n      stories {\n         _id\n        name\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation CreateStory($input: CreateNewStoryInput!) {\n    createNewStory(input: $input) {\n      ...StorySummary\n    }\n  }\n",
): (typeof documents)["\n  mutation CreateStory($input: CreateNewStoryInput!) {\n    createNewStory(input: $input) {\n      ...StorySummary\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation DeleteAStory($storyId: String!) {\n    deleteAStory(storyId: $storyId)\n  }\n",
): (typeof documents)["\n  mutation DeleteAStory($storyId: String!) {\n    deleteAStory(storyId: $storyId)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment ThemeStory on Story {\n    ...Story\n    vision\n    goal\n    mission\n  }\n",
): (typeof documents)["\n  fragment ThemeStory on Story {\n    ...Story\n    vision\n    goal\n    mission\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query Theme($storyId: String) {\n    getAStory(storyId: $storyId) {\n      ...ThemeStory\n    }\n  }\n",
): (typeof documents)["\n  query Theme($storyId: String) {\n    getAStory(storyId: $storyId) {\n      ...ThemeStory\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation EditTheme($input: EditStoryInput!) {\n    editAStory(input: $input) {\n      ...ThemeStory\n    }\n  }\n",
): (typeof documents)["\n  mutation EditTheme($input: EditStoryInput!) {\n    editAStory(input: $input) {\n      ...ThemeStory\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment MegadoStory on Story {\n    ...Story\n    story\n    criteria  \n  }\n",
): (typeof documents)["\n  fragment MegadoStory on Story {\n    ...Story\n    story\n    criteria  \n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query Megado($storyId: String) {\n    getAStory(storyId: $storyId) {\n      ...MegadoStory\n    }\n  }\n",
): (typeof documents)["\n  query Megado($storyId: String) {\n    getAStory(storyId: $storyId) {\n      ...MegadoStory\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation EditMegado($input: EditStoryInput!) {\n    editAStory(input: $input) {\n      ...MegadoStory\n    }\n  }\n",
): (typeof documents)["\n  mutation EditMegado($input: EditStoryInput!) {\n    editAStory(input: $input) {\n      ...MegadoStory\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment ProjectStory on Story {\n    ...Story\n    story\n    criteria  \n    projectType\n    effortMethod\n  }\n",
): (typeof documents)["\n  fragment ProjectStory on Story {\n    ...Story\n    story\n    criteria  \n    projectType\n    effortMethod\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query Project($storyId: String) {\n    getAStory(storyId: $storyId) {\n      ...ProjectStory\n    }\n  }\n",
): (typeof documents)["\n  query Project($storyId: String) {\n    getAStory(storyId: $storyId) {\n      ...ProjectStory\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation EditProject($input: EditStoryInput!) {\n    editAStory(input: $input) {\n      ...ProjectStory\n    }\n  }\n",
): (typeof documents)["\n  mutation EditProject($input: EditStoryInput!) {\n    editAStory(input: $input) {\n      ...ProjectStory\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment TodoStory on Story {\n    ...Story\n    story\n    criteria\n    effortEstimate\n    progress {\n      done\n      percentage\n      total\n    }\n  }\n",
): (typeof documents)["\n  fragment TodoStory on Story {\n    ...Story\n    story\n    criteria\n    effortEstimate\n    progress {\n      done\n      percentage\n      total\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query Todo($storyId: String) {\n    getAStory(storyId: $storyId) {\n      ...TodoStory\n    }\n  }\n",
): (typeof documents)["\n  query Todo($storyId: String) {\n    getAStory(storyId: $storyId) {\n      ...TodoStory\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation EditTodo($input: EditStoryInput!) {\n    editAStory(input: $input) {\n      ...TodoStory\n    }\n  }\n",
): (typeof documents)["\n  mutation EditTodo($input: EditStoryInput!) {\n    editAStory(input: $input) {\n      ...TodoStory\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query ProjectState($projectId: ID!) {\n    getAllProjectState(projectId: $projectId) {\n      _id\n      stateName\n      order\n    }\n  }\n",
): (typeof documents)["\n  query ProjectState($projectId: ID!) {\n    getAllProjectState(projectId: $projectId) {\n      _id\n      stateName\n      order\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation EditAProjectState($input: EditProjectState!) {\n    editAProjectState(input: $input) {\n      _id\n      stateName\n      order\n    }\n  }\n",
): (typeof documents)["\n  mutation EditAProjectState($input: EditProjectState!) {\n    editAProjectState(input: $input) {\n      _id\n      stateName\n      order\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment Sprint on Sprint {\n    _id\n    name\n    startDate\n    endDate\n    isActive\n    sprintGoal\n    endTime\n    startTime\n    duration\n  }\n",
): (typeof documents)["\n  fragment Sprint on Sprint {\n    _id\n    name\n    startDate\n    endDate\n    isActive\n    sprintGoal\n    endTime\n    startTime\n    duration\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query Sprints($input: getAllSprintsInput!) {\n    getAllSprintForAProject(input: $input) {\n      sprints {\n        ...Sprint\n      }\n    }\n  }\n",
): (typeof documents)["\n  query Sprints($input: getAllSprintsInput!) {\n    getAllSprintForAProject(input: $input) {\n      sprints {\n        ...Sprint\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation CreateSprint($input: CreateNewSprintInput!) {\n    createNewSprint(input: $input) {\n      ...Sprint\n    }\n  }\n",
): (typeof documents)["\n  mutation CreateSprint($input: CreateNewSprintInput!) {\n    createNewSprint(input: $input) {\n      ...Sprint\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation EditSprint($input: EditSprint!) {\n    editASprint(input: $input) {\n      ...Sprint\n    }\n  }\n",
): (typeof documents)["\n  mutation EditSprint($input: EditSprint!) {\n    editASprint(input: $input) {\n      ...Sprint\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment Task on Task {\n    _id\n    taskId\n    name\n    type\n    priority\n    order\n    projectStateId\n    assignee {\n      _id\n      displayName\n      firstName\n      lastName\n    }\n    sprintId {\n      _id\n      projectId {\n        _id\n        name\n      }\n    }\n    dueDate\n  }\n",
): (typeof documents)["\n  fragment Task on Task {\n    _id\n    taskId\n    name\n    type\n    priority\n    order\n    projectStateId\n    assignee {\n      _id\n      displayName\n      firstName\n      lastName\n    }\n    sprintId {\n      _id\n      projectId {\n        _id\n        name\n      }\n    }\n    dueDate\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment TaskDetail on Task {\n    ...Task\n    description\n    access\n    labels\n    space {\n      _id\n    }\n    storyId {\n      _id\n    }\n    reporter {\n      _id\n      displayName\n      firstName\n      lastName\n    }\n    createdAt\n    updatedAt\n  }\n",
): (typeof documents)["\n  fragment TaskDetail on Task {\n    ...Task\n    description\n    access\n    labels\n    space {\n      _id\n    }\n    storyId {\n      _id\n    }\n    reporter {\n      _id\n      displayName\n      firstName\n      lastName\n    }\n    createdAt\n    updatedAt\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query AllTasks($input: GetAllTasksForMyProjectsInput!) {\n    getAllTasksForMyProjects(input: $input) {\n      ...Task\n    }\n  }\n",
): (typeof documents)["\n  query AllTasks($input: GetAllTasksForMyProjectsInput!) {\n    getAllTasksForMyProjects(input: $input) {\n      ...Task\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query Tasks($sprintId: ID) {\n    getAllTasksForASprint(sprintId: $sprintId) {\n      ...Task\n    }\n  }\n",
): (typeof documents)["\n  query Tasks($sprintId: ID) {\n    getAllTasksForASprint(sprintId: $sprintId) {\n      ...Task\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query ActiveTasks($projectId: ID!) {\n    getAllTasksForAnActiveSprint(projectId: $projectId) {\n      ...Task\n    }\n  }\n",
): (typeof documents)["\n  query ActiveTasks($projectId: ID!) {\n    getAllTasksForAnActiveSprint(projectId: $projectId) {\n      ...Task\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query Task($taskId: ID!) {\n    getATask(taskId: $taskId) {\n      ...TaskDetail\n    }\n  }\n",
): (typeof documents)["\n  query Task($taskId: ID!) {\n    getATask(taskId: $taskId) {\n      ...TaskDetail\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation CreateTask($input: CreateNewTaskInput!) {\n    createNewTask(input: $input) {\n      ...Task\n    }\n  }\n",
): (typeof documents)["\n  mutation CreateTask($input: CreateNewTaskInput!) {\n    createNewTask(input: $input) {\n      ...Task\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation EditATask($input: EditATask!) {\n    editATask(input: $input) {\n      ...Task\n    }\n  }\n",
): (typeof documents)["\n  mutation EditATask($input: EditATask!) {\n    editATask(input: $input) {\n      ...Task\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation DeleteTask($taskId: ID!) {\n    removeATask(taskId: $taskId)\n  }\n",
): (typeof documents)["\n  mutation DeleteTask($taskId: ID!) {\n    removeATask(taskId: $taskId)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment RelatedTask on RelatedTaskData {\n    _id\n    storyId\n    relation\n    status\n    taskType\n    title\n  }\n",
): (typeof documents)["\n  fragment RelatedTask on RelatedTaskData {\n    _id\n    storyId\n    relation\n    status\n    taskType\n    title\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query RelatedTasks($sourceId: ID!) {\n    getAllRelatedEntities(sourceId: $sourceId) {\n      ...RelatedTask\n    }\n  }\n",
): (typeof documents)["\n  query RelatedTasks($sourceId: ID!) {\n    getAllRelatedEntities(sourceId: $sourceId) {\n      ...RelatedTask\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation CreateNewTaskRelation($input: CreateTaskRelationshipInput!) {\n    createNewTaskRelation(input: $input) {\n      ...RelatedTask\n    }\n  }\n",
): (typeof documents)["\n  mutation CreateNewTaskRelation($input: CreateTaskRelationshipInput!) {\n    createNewTaskRelation(input: $input) {\n      ...RelatedTask\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetAllEntities($input: GetAllEntitiesInput!) {\n    getAllEntities(input: $input) {\n      storyId\n      status\n      taskType\n      title\n      _id\n    }\n  }\n",
): (typeof documents)["\n  query GetAllEntities($input: GetAllEntitiesInput!) {\n    getAllEntities(input: $input) {\n      storyId\n      status\n      taskType\n      title\n      _id\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation CreateTenant($input: CreateNewTenantInput!) {\n    createNewTenant(input: $input) {\n      ownerInfo {\n        _id\n        displayName\n        email\n        image\n        role\n      }\n    }\n  }\n",
): (typeof documents)["\n  mutation CreateTenant($input: CreateNewTenantInput!) {\n    createNewTenant(input: $input) {\n      ownerInfo {\n        _id\n        displayName\n        email\n        image\n        role\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation CreateNewTenantUser($input: CreateNewTenantUserInput!) {\n  createNewTenantUser(input: $input)\n}\n",
): (typeof documents)["\n  mutation CreateNewTenantUser($input: CreateNewTenantUserInput!) {\n  createNewTenantUser(input: $input)\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query TenantGlobalInfo($tenantId: String!) {\n    getATenantByTenantIdGlobal(tenantId: $tenantId) {\n      _id\n      tenantId\n      tenantName\n      description\n    }\n  }\n",
): (typeof documents)["\n  query TenantGlobalInfo($tenantId: String!) {\n    getATenantByTenantIdGlobal(tenantId: $tenantId) {\n      _id\n      tenantId\n      tenantName\n      description\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query TenantMetaInfo($tenantId: String!) {\n  getATenantByTenantIdGlobal(tenantId: $tenantId) {\n    tenantName\n    description\n    logo\n  }\n}\n",
): (typeof documents)["\n  query TenantMetaInfo($tenantId: String!) {\n  getATenantByTenantIdGlobal(tenantId: $tenantId) {\n    tenantName\n    description\n    logo\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n query GetEntitiesMetaInfoGlobal($input: GetEntitiesMetaInfoGlobalInput!) {\n  getEntitiesMetaInfoGlobal(input: $input) {\n      tenantInfo {\n      tenantName\n      description\n        primaryColor\n        logo\n        hubCover\n        banner\n      }\n    spaceInfo {\n      name\n      description\n      discoveryImage\n    }\n     roomInfo {\n      _id\n      slug\n      name\n      discoveryImage\n      description\n    }\n    meetInfo {\n      meetId\n      name\n      description\n      meetupType\n    }\n  }\n}\n",
): (typeof documents)["\n query GetEntitiesMetaInfoGlobal($input: GetEntitiesMetaInfoGlobalInput!) {\n  getEntitiesMetaInfoGlobal(input: $input) {\n      tenantInfo {\n      tenantName\n      description\n        primaryColor\n        logo\n        hubCover\n        banner\n      }\n    spaceInfo {\n      name\n      description\n      discoveryImage\n    }\n     roomInfo {\n      _id\n      slug\n      name\n      discoveryImage\n      description\n    }\n    meetInfo {\n      meetId\n      name\n      description\n      meetupType\n    }\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetATenantByTenantId($tenantId: String!) {\n    getATenantByTenantId(tenantId: $tenantId) {\n      tenantName\n      tenantId\n      description\n      logo\n      primaryColor\n      secondaryColor\n      replyToEmail\n      banner\n      hubCover\n      stripeAccountId\n      stripeAccountStatus\n      stripeChargesEnabled\n      stripePayoutsEnabled\n      stripeDetailsSubmitted\n      stripeOnboardingComplete\n    }\n  }\n",
): (typeof documents)["\n  query GetATenantByTenantId($tenantId: String!) {\n    getATenantByTenantId(tenantId: $tenantId) {\n      tenantName\n      tenantId\n      description\n      logo\n      primaryColor\n      secondaryColor\n      replyToEmail\n      banner\n      hubCover\n      stripeAccountId\n      stripeAccountStatus\n      stripeChargesEnabled\n      stripePayoutsEnabled\n      stripeDetailsSubmitted\n      stripeOnboardingComplete\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query TenantSummary($tenantId: String!) {\n    getATenantByTenantId(tenantId: $tenantId) {\n      tenantName\n    }\n  }\n",
): (typeof documents)["\n  query TenantSummary($tenantId: String!) {\n    getATenantByTenantId(tenantId: $tenantId) {\n      tenantName\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation EditATenant($input: EditTenant!) {\n    editATenant(input: $input) {\n      _id\n    }\n  }\n",
): (typeof documents)["\n  mutation EditATenant($input: EditTenant!) {\n    editATenant(input: $input) {\n      _id\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query ListUserTenantInfo($email: String!) {\n  listUserTenantInfo(email: $email) {\n    _id\n    banner\n    description\n    lastVisit\n    logo\n    tenantId\n    tenantName\n    tenantPackage\n    totalMembers\n    userRole\n  }\n}\n",
): (typeof documents)["\n  query ListUserTenantInfo($email: String!) {\n  listUserTenantInfo(email: $email) {\n    _id\n    banner\n    description\n    lastVisit\n    logo\n    tenantId\n    tenantName\n    tenantPackage\n    totalMembers\n    userRole\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nquery FilterUser($input: UserFilterInput!) {\n  filterUser(input: $input) {\n    users {\n      _id\n      createdAt\n      displayName\n      email\n      firstName\n      image\n      lastName\n      location\n      phoneNumber\n      role\n      isSupervisor\n    }\n    total\n    dynamicFilterServer\n    dynamicFilterClient\n  }\n}\n",
): (typeof documents)["\nquery FilterUser($input: UserFilterInput!) {\n  filterUser(input: $input) {\n    users {\n      _id\n      createdAt\n      displayName\n      email\n      firstName\n      image\n      lastName\n      location\n      phoneNumber\n      role\n      isSupervisor\n    }\n    total\n    dynamicFilterServer\n    dynamicFilterClient\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nmutation AcceptTenantInvite($token: String!) {\n  acceptTenantInvite(token: $token)\n}\n",
): (typeof documents)["\nmutation AcceptTenantInvite($token: String!) {\n  acceptTenantInvite(token: $token)\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nmutation AcceptSpaceInvite($token: String!) {\n  acceptSpaceInvite(token: $token)\n}\n",
): (typeof documents)["\nmutation AcceptSpaceInvite($token: String!) {\n  acceptSpaceInvite(token: $token)\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nquery getUsersForSpaceInviteList($input: UsersForSpaceInviteListInput!) {\n  getUsersForSpaceInviteList(input: $input) {\n    _id\n    displayName\n    email\n    firstName\n    image\n    lastName\n    role\n  }\n}\n",
): (typeof documents)["\nquery getUsersForSpaceInviteList($input: UsersForSpaceInviteListInput!) {\n  getUsersForSpaceInviteList(input: $input) {\n    _id\n    displayName\n    email\n    firstName\n    image\n    lastName\n    role\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nquery GetSupervisorsForSpaceInviteList($input: UsersForSpaceInviteListInput!) {\n  getSupervisorsForSpaceInviteList(input: $input) {\n    _id\n    displayName\n    email\n    firstName\n    image\n    lastName\n    role\n    isAlreadyIncluded\n  }\n}\n",
): (typeof documents)["\nquery GetSupervisorsForSpaceInviteList($input: UsersForSpaceInviteListInput!) {\n  getSupervisorsForSpaceInviteList(input: $input) {\n    _id\n    displayName\n    email\n    firstName\n    image\n    lastName\n    role\n    isAlreadyIncluded\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nmutation RemoveSupervisors($input: RemoveSupervisors!) {\n  removeSupervisors(input: $input) {\n    total\n    users {\n      _id\n      displayName\n      email\n      firstName\n      image\n      isSupervisor\n      lastName\n      phoneNumber\n      role\n    }\n  }\n}\n",
): (typeof documents)["\nmutation RemoveSupervisors($input: RemoveSupervisors!) {\n  removeSupervisors(input: $input) {\n    total\n    users {\n      _id\n      displayName\n      email\n      firstName\n      image\n      isSupervisor\n      lastName\n      phoneNumber\n      role\n    }\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query TenantEditTheme($tenantId: String!) {\n    getATenantByTenantIdGlobal(tenantId: $tenantId) {\n      _id\n    }\n  }\n",
): (typeof documents)["\n  query TenantEditTheme($tenantId: String!) {\n    getATenantByTenantIdGlobal(tenantId: $tenantId) {\n      _id\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation DisconnectStripeConnect {\n    disconnectStripeConnect {\n      success\n    }\n  }\n",
): (typeof documents)["\n  mutation DisconnectStripeConnect {\n    disconnectStripeConnect {\n      success\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query SpaceTree {\n    getSpaceTree {\n      _id\n      name\n      slug\n      spaceType\n      membersCount\n      hubSettingInfo {\n        settings {\n          spaceAccess\n        }\n      }\n      children {\n        _id\n        name\n        slug\n        membersCount\n        hubSettingInfo {\n          _id\n          settings{\n            spaceAccess\n          }\n        }\n      }\n    }\n  }\n",
): (typeof documents)["\n  query SpaceTree {\n    getSpaceTree {\n      _id\n      name\n      slug\n      spaceType\n      membersCount\n      hubSettingInfo {\n        settings {\n          spaceAccess\n        }\n      }\n      children {\n        _id\n        name\n        slug\n        membersCount\n        hubSettingInfo {\n          _id\n          settings{\n            spaceAccess\n          }\n        }\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query SpaceMessage(\n    $space: String!\n    $user: String\n    $nextToken: String\n    $prevToken: String\n    $order: MessageOrderType\n    $messageId: String\n    $room: String\n    $receiver: String\n    $mediaId: String\n    $parentId: String\n    $blogId: String\n    $meetId: String\n    $getPastMeetUp: Boolean\n    $meetFilter: MeetFilterInput\n    $hubMessageFilterType: HubMessageFilterTypeEnum\n    $channelId: ID\n  ) {\n    listMessagesForSpace(\n      input: {\n        limit: 20\n        order: $order\n        space: $space\n        userId: $user\n        nextToken: $nextToken\n        prevToken: $prevToken\n        messageId: $messageId\n        room: $room\n        receiverId: $receiver\n        mediaId: $mediaId\n        parentId: $parentId\n        blogId: $blogId\n        meetId: $meetId\n        getPastMeetUp: $getPastMeetUp\n        meetFilter: $meetFilter\n        hubMessageFilterType: $hubMessageFilterType\n        channelId: $channelId\n      }\n    ) {\n      nextToken\n      prevToken\n      isFirstPage\n      blogInfo {\n        _id\n        averageRatings\n        myRating\n        ratingsCount\n        totalRatings\n        type\n        title\n        description\n      }\n      mediaInfo {\n        _id\n        averageRatings\n        myRating\n        ratingsCount\n        totalRatings\n        type\n        mediaType\n        name\n        \n        description\n        image\n        thumbnail\n        customThumbnail\n        linkType\n        previewUrl\n      }\n\n      items {\n        ...Message\n      }\n    }\n  }\n",
): (typeof documents)["\n  query SpaceMessage(\n    $space: String!\n    $user: String\n    $nextToken: String\n    $prevToken: String\n    $order: MessageOrderType\n    $messageId: String\n    $room: String\n    $receiver: String\n    $mediaId: String\n    $parentId: String\n    $blogId: String\n    $meetId: String\n    $getPastMeetUp: Boolean\n    $meetFilter: MeetFilterInput\n    $hubMessageFilterType: HubMessageFilterTypeEnum\n    $channelId: ID\n  ) {\n    listMessagesForSpace(\n      input: {\n        limit: 20\n        order: $order\n        space: $space\n        userId: $user\n        nextToken: $nextToken\n        prevToken: $prevToken\n        messageId: $messageId\n        room: $room\n        receiverId: $receiver\n        mediaId: $mediaId\n        parentId: $parentId\n        blogId: $blogId\n        meetId: $meetId\n        getPastMeetUp: $getPastMeetUp\n        meetFilter: $meetFilter\n        hubMessageFilterType: $hubMessageFilterType\n        channelId: $channelId\n      }\n    ) {\n      nextToken\n      prevToken\n      isFirstPage\n      blogInfo {\n        _id\n        averageRatings\n        myRating\n        ratingsCount\n        totalRatings\n        type\n        title\n        description\n      }\n      mediaInfo {\n        _id\n        averageRatings\n        myRating\n        ratingsCount\n        totalRatings\n        type\n        mediaType\n        name\n        \n        description\n        image\n        thumbnail\n        customThumbnail\n        linkType\n        previewUrl\n      }\n\n      items {\n        ...Message\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query SpaceMessageGlobal(\n    $tenantId: String!\n    $space: String!\n    $user: String\n    $nextToken: String\n    $prevToken: String\n    $order: MessageOrderType\n    $messageId: String\n    $room: String\n    $receiver: String\n    $mediaId: String\n    $parentId: String\n    $blogId: String\n    $meetId: String\n    $getPastMeetUp: Boolean\n    $meetFilter: MeetFilterInput\n    $hubMessageFilterType: HubMessageFilterTypeEnum\n  ) {\n    listMessagesForSpaceGlobal(\n      input: {\n        limit: 20\n        order: $order\n        space: $space\n        tenantId: $tenantId\n        userId: $user\n        nextToken: $nextToken\n        prevToken: $prevToken\n        messageId: $messageId\n        room: $room\n        receiverId: $receiver\n        mediaId: $mediaId\n        parentId: $parentId\n        blogId: $blogId\n        meetId: $meetId\n        getPastMeetUp: $getPastMeetUp\n        meetFilter: $meetFilter\n        hubMessageFilterType: $hubMessageFilterType\n      }\n    ) {\n      nextToken\n      prevToken\n      isFirstPage\n      blogInfo {\n        _id\n        averageRatings\n        myRating\n        ratingsCount\n        totalRatings\n        type\n        title\n        description\n      }\n      mediaInfo {\n        _id\n        averageRatings\n        myRating\n        ratingsCount\n        totalRatings\n        type\n        mediaType\n        name\n        \n        description\n        image\n        thumbnail\n        customThumbnail\n        linkType\n        previewUrl\n      }\n\n      items {\n        ...Message\n      }\n    }\n  }\n",
): (typeof documents)["\n  query SpaceMessageGlobal(\n    $tenantId: String!\n    $space: String!\n    $user: String\n    $nextToken: String\n    $prevToken: String\n    $order: MessageOrderType\n    $messageId: String\n    $room: String\n    $receiver: String\n    $mediaId: String\n    $parentId: String\n    $blogId: String\n    $meetId: String\n    $getPastMeetUp: Boolean\n    $meetFilter: MeetFilterInput\n    $hubMessageFilterType: HubMessageFilterTypeEnum\n  ) {\n    listMessagesForSpaceGlobal(\n      input: {\n        limit: 20\n        order: $order\n        space: $space\n        tenantId: $tenantId\n        userId: $user\n        nextToken: $nextToken\n        prevToken: $prevToken\n        messageId: $messageId\n        room: $room\n        receiverId: $receiver\n        mediaId: $mediaId\n        parentId: $parentId\n        blogId: $blogId\n        meetId: $meetId\n        getPastMeetUp: $getPastMeetUp\n        meetFilter: $meetFilter\n        hubMessageFilterType: $hubMessageFilterType\n      }\n    ) {\n      nextToken\n      prevToken\n      isFirstPage\n      blogInfo {\n        _id\n        averageRatings\n        myRating\n        ratingsCount\n        totalRatings\n        type\n        title\n        description\n      }\n      mediaInfo {\n        _id\n        averageRatings\n        myRating\n        ratingsCount\n        totalRatings\n        type\n        mediaType\n        name\n        \n        description\n        image\n        thumbnail\n        customThumbnail\n        linkType\n        previewUrl\n      }\n\n      items {\n        ...Message\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  subscription OnSpaceMessage($space: String, $tenantId: String!) {\n    onCreateMessageBySpaceId(space: $space, tenantId: $tenantId) {\n      ...SubscriptionMessage\n    }\n  }\n",
): (typeof documents)["\n  subscription OnSpaceMessage($space: String, $tenantId: String!) {\n    onCreateMessageBySpaceId(space: $space, tenantId: $tenantId) {\n      ...SubscriptionMessage\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  subscription OnHubMessage($chatId: String!, $tenantId: String!) {\n    onCreateHomeMessage(chatId: $chatId, tenantId: $tenantId) {\n      ...SubscriptionMessage\n    }\n  }\n",
): (typeof documents)["\n  subscription OnHubMessage($chatId: String!, $tenantId: String!) {\n    onCreateHomeMessage(chatId: $chatId, tenantId: $tenantId) {\n      ...SubscriptionMessage\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  subscription OnRoomMessage($space: String!, $room: String!) {\n    onCreateMessageByRoom(space: $space, room: $room) {\n      ...SubscriptionMessage\n    }\n  }\n",
): (typeof documents)["\n  subscription OnRoomMessage($space: String!, $room: String!) {\n    onCreateMessageByRoom(space: $space, room: $room) {\n      ...SubscriptionMessage\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n query GetMessageIdFromMediaId($mediaId: String!) {\n  getMessageIdFromMediaId(mediaId: $mediaId)\n}\n",
): (typeof documents)["\n query GetMessageIdFromMediaId($mediaId: String!) {\n  getMessageIdFromMediaId(mediaId: $mediaId)\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation CreatePost($input: MessageInput) {\n    createMessage(input: $input) {\n      ...Message\n    }\n  }\n",
): (typeof documents)["\n  mutation CreatePost($input: MessageInput) {\n    createMessage(input: $input) {\n      ...Message\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation EditPost($input: EditMessageInput!) {\n    editAMessage(input: $input) {\n      ...Message\n    }\n  }\n",
): (typeof documents)["\n  mutation EditPost($input: EditMessageInput!) {\n    editAMessage(input: $input) {\n      ...Message\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation DeleteAMessage($messageId: String!) {\n    deleteAMessage(messageId: $messageId)\n  }\n",
): (typeof documents)["\n  mutation DeleteAMessage($messageId: String!) {\n    deleteAMessage(messageId: $messageId)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation ToggleReaction($input: AddEmojiInput!) {\n    toggleReaction: addEmojis(input: $input)\n  }\n",
): (typeof documents)["\n  mutation ToggleReaction($input: AddEmojiInput!) {\n    toggleReaction: addEmojis(input: $input)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query SearchMessage(\n    $space: String!\n    $user: String\n    $nextToken: String\n    $prevToken: String\n    $order: MessageOrderType\n    $messageId: String\n    $room: String\n    $receiver: String\n    $searchTerm: String\n    $fileType: String\n    $userId: String\n    $mediaType: MediaTypeEnum\n  ) {\n    listMessagesForSpace(\n      input: {\n        limit: 20\n        order: $order\n        space: $space\n        userId: $user\n        nextToken: $nextToken\n        prevToken: $prevToken\n        messageId: $messageId\n        room: $room\n        receiverId: $receiver\n        filter: {\n          searchTerm: $searchTerm\n          fileType: $fileType\n          userId: $userId\n          mediaType: $mediaType\n        }\n      }\n    ) {\n      items {\n        _id\n        content\n        createdAt\n        senderInfo {\n          _id\n          firstName\n          lastName\n          displayName\n          image\n        }\n      }\n    }\n  }\n",
): (typeof documents)["\n  query SearchMessage(\n    $space: String!\n    $user: String\n    $nextToken: String\n    $prevToken: String\n    $order: MessageOrderType\n    $messageId: String\n    $room: String\n    $receiver: String\n    $searchTerm: String\n    $fileType: String\n    $userId: String\n    $mediaType: MediaTypeEnum\n  ) {\n    listMessagesForSpace(\n      input: {\n        limit: 20\n        order: $order\n        space: $space\n        userId: $user\n        nextToken: $nextToken\n        prevToken: $prevToken\n        messageId: $messageId\n        room: $room\n        receiverId: $receiver\n        filter: {\n          searchTerm: $searchTerm\n          fileType: $fileType\n          userId: $userId\n          mediaType: $mediaType\n        }\n      }\n    ) {\n      items {\n        _id\n        content\n        createdAt\n        senderInfo {\n          _id\n          firstName\n          lastName\n          displayName\n          image\n        }\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment SubscriptionMessage on Message {\n    _id\n    space\n    content\n    plainContent\n    createdAt\n    mediaId\n    blogId\n    senderId\n    chatId\n    isPrivate\n    messageAsAdmin\n    privateMessageReceivers {\n      _id\n    }\n    senderInfo {\n      _id\n      displayName\n      firstName\n      lastName\n      isInMeet\n      image\n    }\n    receiverId\n    files {\n      ...Content\n    }\n    parentId\n    isPinned\n    totalReplies\n    links {\n      ...Content\n    }\n    spaceInfo {\n      slug\n      name\n      spaceType\n    }\n    roomInfo {\n      name\n      slug\n    }\n    meetInfo {\n      ...MeetupFragment\n    }\n    emojis {\n      ...EmojiFragment\n    }\n    channelId\n    tenantId\n    inheritance @client {\n      source\n      link\n      breadcrumb\n    }\n  }\n  fragment MessageFragment on Message {\n    _id\n    space\n    content\n    plainContent\n    createdAt\n    mediaId\n    blogId\n    senderId\n    chatId\n    isPrivate\n    messageAsAdmin\n    privateMessageReceivers{\n      _id\n    }\n    senderInfo {\n      _id\n      displayName\n      firstName\n      lastName\n      isInMeet\n      image\n    }\n    receiverId\n    receiverInfo {\n      _id\n      displayName\n      lastName\n      firstName\n    }\n    files {\n      ...Content\n    }\n    parentId\n    isPinned\n    totalReplies\n    links {\n      ...Content\n    }\n    spaceInfo {\n      slug\n      name\n      spaceType\n    }\n    roomInfo {\n      name\n      slug\n    }\n    meetInfo {\n     ...MeetupFragment\n    }\n    replySiblingParentId {\n      senderInfo {\n        displayName\n        firstName\n        lastName\n        isInMeet\n      }\n    }\n    emojis {\n      ...EmojiFragment\n    }\n    blogInfo {\n      _id\n      title\n    }\n    archiveInfo {\n      _id\n      archiveName\n    }\n    mediaInfo {\n      _id\n      name\n    }\n    chatInfo {\n      _id\n      chatUserName\n    }\n    channelId\n    tenantId\n    inheritance @client {\n      source\n      link\n      breadcrumb\n    }\n  }\n  fragment Message on Message {\n    ...MessageFragment\n    replies {\n      ...MessageFragment\n    }\n  }\n",
): (typeof documents)["\n  fragment SubscriptionMessage on Message {\n    _id\n    space\n    content\n    plainContent\n    createdAt\n    mediaId\n    blogId\n    senderId\n    chatId\n    isPrivate\n    messageAsAdmin\n    privateMessageReceivers {\n      _id\n    }\n    senderInfo {\n      _id\n      displayName\n      firstName\n      lastName\n      isInMeet\n      image\n    }\n    receiverId\n    files {\n      ...Content\n    }\n    parentId\n    isPinned\n    totalReplies\n    links {\n      ...Content\n    }\n    spaceInfo {\n      slug\n      name\n      spaceType\n    }\n    roomInfo {\n      name\n      slug\n    }\n    meetInfo {\n      ...MeetupFragment\n    }\n    emojis {\n      ...EmojiFragment\n    }\n    channelId\n    tenantId\n    inheritance @client {\n      source\n      link\n      breadcrumb\n    }\n  }\n  fragment MessageFragment on Message {\n    _id\n    space\n    content\n    plainContent\n    createdAt\n    mediaId\n    blogId\n    senderId\n    chatId\n    isPrivate\n    messageAsAdmin\n    privateMessageReceivers{\n      _id\n    }\n    senderInfo {\n      _id\n      displayName\n      firstName\n      lastName\n      isInMeet\n      image\n    }\n    receiverId\n    receiverInfo {\n      _id\n      displayName\n      lastName\n      firstName\n    }\n    files {\n      ...Content\n    }\n    parentId\n    isPinned\n    totalReplies\n    links {\n      ...Content\n    }\n    spaceInfo {\n      slug\n      name\n      spaceType\n    }\n    roomInfo {\n      name\n      slug\n    }\n    meetInfo {\n     ...MeetupFragment\n    }\n    replySiblingParentId {\n      senderInfo {\n        displayName\n        firstName\n        lastName\n        isInMeet\n      }\n    }\n    emojis {\n      ...EmojiFragment\n    }\n    blogInfo {\n      _id\n      title\n    }\n    archiveInfo {\n      _id\n      archiveName\n    }\n    mediaInfo {\n      _id\n      name\n    }\n    chatInfo {\n      _id\n      chatUserName\n    }\n    channelId\n    tenantId\n    inheritance @client {\n      source\n      link\n      breadcrumb\n    }\n  }\n  fragment Message on Message {\n    ...MessageFragment\n    replies {\n      ...MessageFragment\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment EmojiFragment on Emoji {\n    name\n    emoji\n    emojiCode\n    emojiCount\n    image\n    skinTone\n    userList {\n      userId {\n        _id\n        displayName\n        firstName\n        lastName\n      }\n    }\n  }\n",
): (typeof documents)["\n  fragment EmojiFragment on Emoji {\n    name\n    emoji\n    emojiCode\n    emojiCount\n    image\n    skinTone\n    userList {\n      userId {\n        _id\n        displayName\n        firstName\n        lastName\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment MeetupFragment on BasicMeetup {\n     meetId\n     startedTime\n      participants {\n        _id\n        displayName\n        firstName\n        image\n        lastName\n      }\n      description\n      name\n      meetupType\n      meetStatus\n      meetNowEndTime\n      slug\n      createdAt\n      _id\n      scheduleMeetMembers {\n          meetingJoinStatus\n        }\n        scheduleMessageSetting {\n          date\n          duration\n          time\n          durationUnit\n        }\n      isJoinable\n  }\n",
): (typeof documents)["\n  fragment MeetupFragment on BasicMeetup {\n     meetId\n     startedTime\n      participants {\n        _id\n        displayName\n        firstName\n        image\n        lastName\n      }\n      description\n      name\n      meetupType\n      meetStatus\n      meetNowEndTime\n      slug\n      createdAt\n      _id\n      scheduleMeetMembers {\n          meetingJoinStatus\n        }\n        scheduleMessageSetting {\n          date\n          duration\n          time\n          durationUnit\n        }\n      isJoinable\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query User($userId: String) {\n    getUserInfo(userId: $userId) {\n      _id\n      displayName\n      email\n      firstName\n      image\n      lastName\n      role\n      location\n      description\n      timeZone\n      postCount\n      phoneNumber\n      title\n      isInMeet\n    }\n  }\n",
): (typeof documents)["\n  query User($userId: String) {\n    getUserInfo(userId: $userId) {\n      _id\n      displayName\n      email\n      firstName\n      image\n      lastName\n      role\n      location\n      description\n      timeZone\n      postCount\n      phoneNumber\n      title\n      isInMeet\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query IdentifyUser($input: CheckUserExistenceInput!) {\n    checkUserExistence(input: $input)\n  }\n",
): (typeof documents)["\n  query IdentifyUser($input: CheckUserExistenceInput!) {\n    checkUserExistence(input: $input)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation UpdateUser($input: EditUser!) {\n    updateUser(input: $input)\n  }\n",
): (typeof documents)["\n  mutation UpdateUser($input: EditUser!) {\n    updateUser(input: $input)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation CreateInvite($input: [NewInviteInput!]!) {\n    createNewInvite(input: $input)\n  }\n",
): (typeof documents)["\n  mutation CreateInvite($input: [NewInviteInput!]!) {\n    createNewInvite(input: $input)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n mutation CreateSupervisorInvite($input: [NewInviteInput!]!) {\n  createSupervisorInvite(input: $input)\n}\n",
): (typeof documents)["\n mutation CreateSupervisorInvite($input: [NewInviteInput!]!) {\n  createSupervisorInvite(input: $input)\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation CreateTenantUser($input: CreateUserInput!) {\n    createNewUser(input: $input)\n  }\n",
): (typeof documents)["\n  mutation CreateTenantUser($input: CreateUserInput!) {\n    createNewUser(input: $input)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query SpaceRole($spaceId: String!) {\n    getMySpaceRole(spaceId: $spaceId)\n  }\n",
): (typeof documents)["\n  query SpaceRole($spaceId: String!) {\n    getMySpaceRole(spaceId: $spaceId)\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nmutation RemoveUsers($input: RemoveUsersInput!) {\n  removeUsers(input: $input)\n}\n",
): (typeof documents)["\nmutation RemoveUsers($input: RemoveUsersInput!) {\n  removeUsers(input: $input)\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query UserName($userId: String) {\n    getUserInfo(userId: $userId) {\n      firstName\n      lastName\n    }\n  }\n",
): (typeof documents)["\n  query UserName($userId: String) {\n    getUserInfo(userId: $userId) {\n      firstName\n      lastName\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  fragment ThreadFlow on ThreadSetting {\n    email\n    feedFlow\n    notification\n  }\n\n  fragment SoundSettings on soundSetting {\n    sound {\n      _id\n      soundName\n      url\n      soundType\n    }\n    isTurnedOn\n    soundPercentage\n  }\n\n  fragment SettingAccess on SettingsAccessControlType {\n    access\n    dashboard\n    market\n    monetize\n    participant\n    profile\n    root\n    blogs\n    spaces\n  }\n  fragment SpaceAccess on SpacesAccessControlType {\n    mySpace\n    root\n    spaceHub\n    recommendedSpaces\n  }\n  fragment LibraryAccess on  LibraryAccessControlType {\n     apps\n     canSendAdminMessage\n     isDirectAdmin\n        directMessages\n        meetups {\n          call\n          meet\n          meetNow\n          meeting\n          permalink\n          root\n        }\n        participants\n        rooms\n        shelves {\n          media\n          root\n          shelves\n        }\n        shareScreen\n        whisper\n        stream {\n          comments\n          content\n          mentions\n          messages\n          root\n          savedItems\n        }\n        toolBox {\n          board\n          notes\n          posts\n          root\n          tasks\n    }\n}\n \n",
): (typeof documents)["\n  fragment ThreadFlow on ThreadSetting {\n    email\n    feedFlow\n    notification\n  }\n\n  fragment SoundSettings on soundSetting {\n    sound {\n      _id\n      soundName\n      url\n      soundType\n    }\n    isTurnedOn\n    soundPercentage\n  }\n\n  fragment SettingAccess on SettingsAccessControlType {\n    access\n    dashboard\n    market\n    monetize\n    participant\n    profile\n    root\n    blogs\n    spaces\n  }\n  fragment SpaceAccess on SpacesAccessControlType {\n    mySpace\n    root\n    spaceHub\n    recommendedSpaces\n  }\n  fragment LibraryAccess on  LibraryAccessControlType {\n     apps\n     canSendAdminMessage\n     isDirectAdmin\n        directMessages\n        meetups {\n          call\n          meet\n          meetNow\n          meeting\n          permalink\n          root\n        }\n        participants\n        rooms\n        shelves {\n          media\n          root\n          shelves\n        }\n        shareScreen\n        whisper\n        stream {\n          comments\n          content\n          mentions\n          messages\n          root\n          savedItems\n        }\n        toolBox {\n          board\n          notes\n          posts\n          root\n          tasks\n    }\n}\n \n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: '\n  query UserProfile {\n    getControlSetting(spaceId: "home") {\n      soundControlSettings {\n        direct_message {\n          sound {\n            url\n          }\n          isTurnedOn\n          soundPercentage\n        }\n        direct_meet {\n          sound {\n            url\n          }\n          isTurnedOn\n          soundPercentage\n        }\n        meet_now {\n          sound {\n            url\n          }\n          isTurnedOn\n          soundPercentage\n        }\n        meetings {\n          sound {\n            url\n          }\n          isTurnedOn\n          soundPercentage\n        }\n      }\n      quietHours {\n        from\n        to\n      }\n    }\n  }\n',
): (typeof documents)['\n  query UserProfile {\n    getControlSetting(spaceId: "home") {\n      soundControlSettings {\n        direct_message {\n          sound {\n            url\n          }\n          isTurnedOn\n          soundPercentage\n        }\n        direct_meet {\n          sound {\n            url\n          }\n          isTurnedOn\n          soundPercentage\n        }\n        meet_now {\n          sound {\n            url\n          }\n          isTurnedOn\n          soundPercentage\n        }\n        meetings {\n          sound {\n            url\n          }\n          isTurnedOn\n          soundPercentage\n        }\n      }\n      quietHours {\n        from\n        to\n      }\n    }\n  }\n'];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: '\n  query UserNotificationSetting {\n    getControlSetting(spaceId: "home") {\n      notificationControlSetting{\n        activityUpdates\n        systemAlerts\n        remainders\n        promotional\n      }\n      streamControlSetting {\n        streams {\n          ...ThreadFlow\n        }\n        comments {\n          ...ThreadFlow\n        }\n        meetups {\n          ...ThreadFlow\n        }\n      }\n      soundControlSettings {\n        direct_message {\n          ...SoundSettings\n        }\n        direct_meet {\n          ...SoundSettings\n        }\n        meet_now {\n          ...SoundSettings\n        }\n        meetings {\n          ...SoundSettings\n        }\n      }\n      quietHours{\n        from\n        to\n      }\n    }\n  }\n',
): (typeof documents)['\n  query UserNotificationSetting {\n    getControlSetting(spaceId: "home") {\n      notificationControlSetting{\n        activityUpdates\n        systemAlerts\n        remainders\n        promotional\n      }\n      streamControlSetting {\n        streams {\n          ...ThreadFlow\n        }\n        comments {\n          ...ThreadFlow\n        }\n        meetups {\n          ...ThreadFlow\n        }\n      }\n      soundControlSettings {\n        direct_message {\n          ...SoundSettings\n        }\n        direct_meet {\n          ...SoundSettings\n        }\n        meet_now {\n          ...SoundSettings\n        }\n        meetings {\n          ...SoundSettings\n        }\n      }\n      quietHours{\n        from\n        to\n      }\n    }\n  }\n'];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query Ringtones {\n    getAllNotificationsSounds {\n      _id\n      soundName\n      url\n      soundType\n    }\n  }\n",
): (typeof documents)["\n  query Ringtones {\n    getAllNotificationsSounds {\n      _id\n      soundName\n      url\n      soundType\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation SetStreamFlow($input: EditAStreamControlSetting!) {\n    editAStreamControlSetting(input: $input) {\n      __typename\n    }\n  }\n",
): (typeof documents)["\n  mutation SetStreamFlow($input: EditAStreamControlSetting!) {\n    editAStreamControlSetting(input: $input) {\n      __typename\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  mutation SetSoundSettings($input: EditASoundControlSetting) {\n    editASoundControlSetting(input: $input) {\n      __typename\n    }\n  }\n",
): (typeof documents)["\n  mutation SetSoundSettings($input: EditASoundControlSetting) {\n    editASoundControlSetting(input: $input) {\n      __typename\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\n  query GetAllUsers($input: GetAllMembersOfASpaceInput!) {\n    getAllMembersOfASpace(input: $input) {\n      users {\n        member: userId {\n          _id\n          displayName\n          firstName\n          lastName\n        }\n      }\n    }\n  }\n",
): (typeof documents)["\n  query GetAllUsers($input: GetAllMembersOfASpaceInput!) {\n    getAllMembersOfASpace(input: $input) {\n      users {\n        member: userId {\n          _id\n          displayName\n          firstName\n          lastName\n        }\n      }\n    }\n  }\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nquery GetAllRecentAndFavoriteUsers($limit: Int) {\n  getAllRecentAndFavoriteUsers(limit: $limit) {\n    favoriteUsers {\n      _id\n      displayName\n      email\n      firstName\n      image\n      isInMeet\n      lastName\n    }\n    recentUsers {\n      _id\n      displayName\n      email\n      firstName\n      image\n      isInMeet\n      lastName\n    }\n  }\n}\n",
): (typeof documents)["\nquery GetAllRecentAndFavoriteUsers($limit: Int) {\n  getAllRecentAndFavoriteUsers(limit: $limit) {\n    favoriteUsers {\n      _id\n      displayName\n      email\n      firstName\n      image\n      isInMeet\n      lastName\n    }\n    recentUsers {\n      _id\n      displayName\n      email\n      firstName\n      image\n      isInMeet\n      lastName\n    }\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "\nquery ListRecentContacts($input: RecentContactsInput!) {\n  listRecentContacts(input: $input) {\n    nextToken\n    items {\n      messageType\n      createdAt\n      senderInfo {\n        _id\n        displayName\n        firstName\n        lastName\n        image\n      }\n      spaceInfo {\n        _id\n        slug\n      }\n      chatInfo {\n        _id\n      }\n      meetInfo {\n        _id\n        meetId\n        meetupType\n      }\n      roomInfo {\n        _id\n        slug\n      }\n      space\n    }\n  }\n}\n",
): (typeof documents)["\nquery ListRecentContacts($input: RecentContactsInput!) {\n  listRecentContacts(input: $input) {\n    nextToken\n    items {\n      messageType\n      createdAt\n      senderInfo {\n        _id\n        displayName\n        firstName\n        lastName\n        image\n      }\n      spaceInfo {\n        _id\n        slug\n      }\n      chatInfo {\n        _id\n      }\n      meetInfo {\n        _id\n        meetId\n        meetupType\n      }\n      roomInfo {\n        _id\n        slug\n      }\n      space\n    }\n  }\n}\n"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "query GetMyAccessInfoGlobal($input: GetMyAccessInfoInput!) {\n  getMyAccessInfoGlobal(input: $input) {\n    entityAccess {\n      library {\n        ...LibraryAccess\n      }\n      settings {\n        ...SettingAccess\n      }\n      spaces {\n        ...SpaceAccess\n      }\n    }\n    tenantAccess {\n      hubAccess {\n        library {\n          ...LibraryAccess\n        }\n        settings {\n          ...SettingAccess\n        }\n        spaces {\n          ...SpaceAccess\n        }\n      }\n      tenantSites\n    }\n  }\n}",
): (typeof documents)["query GetMyAccessInfoGlobal($input: GetMyAccessInfoInput!) {\n  getMyAccessInfoGlobal(input: $input) {\n    entityAccess {\n      library {\n        ...LibraryAccess\n      }\n      settings {\n        ...SettingAccess\n      }\n      spaces {\n        ...SpaceAccess\n      }\n    }\n    tenantAccess {\n      hubAccess {\n        library {\n          ...LibraryAccess\n        }\n        settings {\n          ...SettingAccess\n        }\n        spaces {\n          ...SpaceAccess\n        }\n      }\n      tenantSites\n    }\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "query GetARoleAccessInfoGlobal($input: GetARoleAccessInput!) {\n  getARoleAccessInfoGlobal(input: $input) {\n    entityAccess {\n      library {\n        ...LibraryAccess\n      }\n      settings {\n        ...SettingAccess\n      }\n      spaces {\n        ...SpaceAccess\n      }\n    }\n    tenantAccess {\n      hubAccess {\n        library {\n          ...LibraryAccess\n        }\n        settings {\n          ...SettingAccess\n        }\n        spaces {\n          ...SpaceAccess\n        }\n      }\n      tenantSites\n    }\n  }\n}",
): (typeof documents)["query GetARoleAccessInfoGlobal($input: GetARoleAccessInput!) {\n  getARoleAccessInfoGlobal(input: $input) {\n    entityAccess {\n      library {\n        ...LibraryAccess\n      }\n      settings {\n        ...SettingAccess\n      }\n      spaces {\n        ...SpaceAccess\n      }\n    }\n    tenantAccess {\n      hubAccess {\n        library {\n          ...LibraryAccess\n        }\n        settings {\n          ...SettingAccess\n        }\n        spaces {\n          ...SpaceAccess\n        }\n      }\n      tenantSites\n    }\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "mutation UpdateRoleAccessInfo($input: UpdateRoleAccessInput!) {\n  updateRoleAccessInfo(input: $input) {\n    entityAccess {\n      library {\n        ...LibraryAccess\n      }\n      settings {\n        ...SettingAccess\n      }\n      spaces {\n        ...SpaceAccess\n      }\n    }\n    tenantAccess {\n      hubAccess {\n        library {\n          ...LibraryAccess\n        }\n        settings {\n          ...SettingAccess\n        }\n        spaces {\n          ...SpaceAccess\n        }\n      }\n      tenantSites\n    }\n  }\n}",
): (typeof documents)["mutation UpdateRoleAccessInfo($input: UpdateRoleAccessInput!) {\n  updateRoleAccessInfo(input: $input) {\n    entityAccess {\n      library {\n        ...LibraryAccess\n      }\n      settings {\n        ...SettingAccess\n      }\n      spaces {\n        ...SpaceAccess\n      }\n    }\n    tenantAccess {\n      hubAccess {\n        library {\n          ...LibraryAccess\n        }\n        settings {\n          ...SettingAccess\n        }\n        spaces {\n          ...SpaceAccess\n        }\n      }\n      tenantSites\n    }\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "query GetRoleList($input: GetMyAccessInfoInput!) {\n  getRoleList(input: $input)\n}",
): (typeof documents)["query GetRoleList($input: GetMyAccessInfoInput!) {\n  getRoleList(input: $input)\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "query GetAllSupervisors($input: GetAllSupervisor!) {\n  getAllSupervisors(input: $input) {\n    total\n    users {\n      _id\n      displayName\n      email\n      firstName\n      image\n      isSupervisor\n      lastName\n      phoneNumber\n      role\n    }\n  }\n}",
): (typeof documents)["query GetAllSupervisors($input: GetAllSupervisor!) {\n  getAllSupervisors(input: $input) {\n    total\n    users {\n      _id\n      displayName\n      email\n      firstName\n      image\n      isSupervisor\n      lastName\n      phoneNumber\n      role\n    }\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "query GetAdminRoleSettings($input: GetAdminRoleSettings!) {\n  getAdminRoleSettings(input: $input) {\n    alias\n    profilePicture\n  }\n}",
): (typeof documents)["query GetAdminRoleSettings($input: GetAdminRoleSettings!) {\n  getAdminRoleSettings(input: $input) {\n    alias\n    profilePicture\n  }\n}"];
/**
 * The gql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function gql(
  source: "mutation UpdateAdminSettings($input: UpdateAdminSettings!) {\n  updateAdminSettings(input: $input) {\n    alias\n    profilePicture\n  }\n}",
): (typeof documents)["mutation UpdateAdminSettings($input: UpdateAdminSettings!) {\n  updateAdminSettings(input: $input) {\n    alias\n    profilePicture\n  }\n}"];

export function gql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> =
  TDocumentNode extends DocumentNode<infer TType, any> ? TType : never;
