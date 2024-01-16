/* eslint-disable */
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** The `AWSDateTime` scalar type provided by AWS AppSync, represents a valid ***extended*** [ISO 8601 DateTime](https://en.wikipedia.org/wiki/ISO_8601#Combined_date_and_time_representations) string. In other words, this scalar type accepts datetime strings of the form `YYYY-MM-DDThh:mm:ss.SSSZ`.  The scalar can also accept "negative years" of the form `-YYYY` which correspond to years before `0000`. For example, "**-2017-01-01T00:00Z**" and "**-9999-01-01T00:00Z**" are both valid datetime strings.  The field after the two digit seconds field is a nanoseconds field. It can accept between 1 and 9 digits. So, for example, "**1970-01-01T12:00:00.2Z**", "**1970-01-01T12:00:00.277Z**" and "**1970-01-01T12:00:00.123456789Z**" are all valid datetime strings.  The seconds and nanoseconds fields are optional (the seconds field must be specified if the nanoseconds field is to be used).  The [time zone offset](https://en.wikipedia.org/wiki/ISO_8601#Time_zone_designators) is compulsory for this scalar. The time zone offset must either be `Z` (representing the UTC time zone) or be in the format `±hh:mm:ss`. The seconds field in the timezone offset will be considered valid even though it is not part of the ISO 8601 standard. */
  AWSDateTime: { input: any; output: any; }
};

export type ActivateChallengeInput = {
  challengeId: Scalars['String']['input'];
  previousDefaultChallengeId?: InputMaybe<Scalars['String']['input']>;
};

export type AddNewBlogToSpaceArchiveInput = {
  archiveId: Scalars['String']['input'];
  spaceBlogId: Scalars['String']['input'];
};

export type AddOrRemoveBlogsToASpaceArchiveInput = {
  archiveId: Scalars['String']['input'];
  spaceBlogIds: Array<Scalars['String']['input']>;
};

export type AddOrRemovePlanCollectionInput = {
  collectionIds: Array<Scalars['String']['input']>;
  planId: Scalars['String']['input'];
};

export type AddOrRemoveRecipeFromCollectionInput = {
  addToTheseCollections?: InputMaybe<Array<Scalars['ID']['input']>>;
  isCollectionData?: InputMaybe<Scalars['Boolean']['input']>;
  recipes: Array<Scalars['ID']['input']>;
};

export type AddOrRemoveToBlogCollectionInput = {
  blogId: Scalars['String']['input'];
  collectionIds: Array<Scalars['String']['input']>;
};

export type AddRecipeFromUserInput = {
  data: CreateRecipe;
  isAddToTemporaryCompareList: Scalars['Boolean']['input'];
};

export type AddRecipeToUserCollectionInput = {
  collectionId?: InputMaybe<Scalars['ID']['input']>;
  recipe: Scalars['ID']['input'];
};

export type AddToLastModifiedBlogCollectionInput = {
  blogId: Scalars['String']['input'];
};

export type AddVersion = {
  description?: InputMaybe<Scalars['String']['input']>;
  errorIngredients?: InputMaybe<Array<ErrorIngredientInput>>;
  ingredients?: InputMaybe<Array<CreateIngredientData>>;
  postfixTitle: Scalars['String']['input'];
  recipeId: Scalars['ID']['input'];
  recipeInstructions?: InputMaybe<Array<Scalars['String']['input']>>;
  selectedImage?: InputMaybe<Scalars['String']['input']>;
  servingSize?: InputMaybe<Scalars['Float']['input']>;
};

export type Admin = {
  __typename?: 'Admin';
  _id: Scalars['ID']['output'];
  createdAt: Scalars['AWSDateTime']['output'];
  displayName?: Maybe<Scalars['String']['output']>;
  email: Scalars['String']['output'];
  firstName?: Maybe<Scalars['String']['output']>;
  image?: Maybe<Scalars['String']['output']>;
  lastName?: Maybe<Scalars['String']['output']>;
  location?: Maybe<Scalars['String']['output']>;
  notes?: Maybe<Scalars['String']['output']>;
  number?: Maybe<Scalars['String']['output']>;
  profilePicture?: Maybe<Scalars['String']['output']>;
  role?: Maybe<Scalars['ID']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

export type AdminCollection = {
  __typename?: 'AdminCollection';
  _id: Scalars['ID']['output'];
  children: Array<Scalars['ID']['output']>;
  collectionType: Scalars['String']['output'];
  name: Scalars['String']['output'];
};

export type Age = {
  months?: InputMaybe<Scalars['Boolean']['input']>;
  quantity?: InputMaybe<Scalars['Float']['input']>;
  years?: InputMaybe<Scalars['Boolean']['input']>;
};

export type AgeType = {
  __typename?: 'AgeType';
  months?: Maybe<Scalars['Boolean']['output']>;
  quantity?: Maybe<Scalars['Float']['output']>;
  years?: Maybe<Scalars['Boolean']['output']>;
};

export type AllWikiList = {
  __typename?: 'AllWikiList';
  healthWikiList: WikiListWithPagination;
  ingredientWikiList: WikiListWithPagination;
  nutrientWikiList: WikiListWithPagination;
};

export type Banner = {
  __typename?: 'Banner';
  _id: Scalars['ID']['output'];
  bannerName: Scalars['String']['output'];
  createdAt: Scalars['AWSDateTime']['output'];
  description: Scalars['String']['output'];
  domain: Scalars['String']['output'];
  link: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['AWSDateTime']['output']>;
};

export type BlendIngredientData = {
  __typename?: 'BlendIngredientData';
  _id: Scalars['ID']['output'];
  blendNutrients?: Maybe<Array<BlendNutrient>>;
  blendStatus?: Maybe<Scalars['String']['output']>;
  category?: Maybe<Scalars['String']['output']>;
  classType?: Maybe<Scalars['String']['output']>;
  collections?: Maybe<Array<Scalars['ID']['output']>>;
  description?: Maybe<Scalars['String']['output']>;
  featuredImage?: Maybe<Scalars['String']['output']>;
  gi?: Maybe<Scalars['Float']['output']>;
  gl?: Maybe<Scalars['Float']['output']>;
  images?: Maybe<Array<Scalars['String']['output']>>;
  ingredientName?: Maybe<Scalars['String']['output']>;
  ingredientType?: Maybe<Scalars['String']['output']>;
  netCarbs?: Maybe<Scalars['Float']['output']>;
  notBlendNutrients?: Maybe<Array<NutrientValue>>;
  portions?: Maybe<Array<BlendPortion>>;
  rxScore?: Maybe<Scalars['Float']['output']>;
  sourceName: Scalars['String']['output'];
  srcFoodReference?: Maybe<Ingredient>;
  varrient?: Maybe<Scalars['ID']['output']>;
};

export type BlendIngredientInfo = {
  ingredientId: Scalars['String']['input'];
  value?: InputMaybe<Scalars['Float']['input']>;
};

export enum BlendIngredientType {
  Balancer = 'BALANCER',
  Berry = 'BERRY',
  Fatty = 'FATTY',
  Flavor = 'FLAVOR',
  Flowering = 'FLOWERING',
  Fruity = 'FRUITY',
  Herbal = 'HERBAL',
  Leafy = 'LEAFY',
  Liquid = 'LIQUID',
  Rooty = 'ROOTY',
  Seasoning = 'SEASONING',
  TubeSquash = 'TUBE_SQUASH'
}

export type BlendNutrient = {
  __typename?: 'BlendNutrient';
  blendNutrientRefference?: Maybe<BlendNutrientData>;
  value?: Maybe<Scalars['String']['output']>;
};

export type BlendNutrientCategory = {
  __typename?: 'BlendNutrientCategory';
  _id: Scalars['ID']['output'];
  blendId: Scalars['String']['output'];
  categoryName: Scalars['String']['output'];
  featuredImage?: Maybe<Scalars['String']['output']>;
  images?: Maybe<Array<Scalars['String']['output']>>;
  isPublished: Scalars['Boolean']['output'];
  keywords?: Maybe<Array<Scalars['String']['output']>>;
  nutrientDescription: Scalars['String']['output'];
  rank: Scalars['Float']['output'];
  slug?: Maybe<Scalars['String']['output']>;
};

export type BlendNutrientData = {
  __typename?: 'BlendNutrientData';
  _id: Scalars['ID']['output'];
  altName?: Maybe<Scalars['String']['output']>;
  blendId?: Maybe<Scalars['String']['output']>;
  category?: Maybe<BlendNutrientCategory>;
  isBookmarked?: Maybe<Scalars['Boolean']['output']>;
  mapList?: Maybe<Array<Map>>;
  min_measure?: Maybe<Scalars['String']['output']>;
  nutrientName?: Maybe<Scalars['String']['output']>;
  parent?: Maybe<BlendNutrientData>;
  parentIsCategory?: Maybe<Scalars['Boolean']['output']>;
  rank?: Maybe<Scalars['Float']['output']>;
  related_sources?: Maybe<Array<BlendRelatedSource>>;
  showChildren?: Maybe<Scalars['Boolean']['output']>;
  status: Scalars['String']['output'];
  unitName?: Maybe<Scalars['String']['output']>;
  units?: Maybe<Scalars['String']['output']>;
  usePriorityForMap?: Maybe<Scalars['Boolean']['output']>;
};

export type BlendNutrientStats = {
  __typename?: 'BlendNutrientStats';
  attainment: Scalars['Float']['output'];
  dailyAverage: Scalars['Float']['output'];
  dailyRecomended: Scalars['Float']['output'];
  dateStats: Array<DateStat>;
  ingredientStats: Array<IngredientStatsForNutrient>;
  units?: Maybe<Scalars['String']['output']>;
  upperLimit: Scalars['Float']['output'];
};

export type BlendPortion = {
  __typename?: 'BlendPortion';
  _id?: Maybe<Scalars['String']['output']>;
  default?: Maybe<Scalars['Boolean']['output']>;
  measurement: Scalars['String']['output'];
  measurement2?: Maybe<Scalars['String']['output']>;
  meausermentWeight: Scalars['String']['output'];
  sourceId?: Maybe<Scalars['String']['output']>;
};

export type BlendRelatedSource = {
  __typename?: 'BlendRelatedSource';
  source?: Maybe<Scalars['String']['output']>;
  sourceId?: Maybe<Scalars['ID']['output']>;
  sourceNutrientName?: Maybe<Scalars['String']['output']>;
  units?: Maybe<Scalars['String']['output']>;
};

export type BlogCollection = {
  __typename?: 'BlogCollection';
  _id: Scalars['ID']['output'];
  blogs: Array<Scalars['ID']['output']>;
  collectionDataCount: Scalars['Float']['output'];
  createdAt: Scalars['AWSDateTime']['output'];
  description: Scalars['String']['output'];
  image?: Maybe<Scalars['String']['output']>;
  isDefault: Scalars['Boolean']['output'];
  memberId: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  slug: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['AWSDateTime']['output']>;
};

export type BlogCollectionsWithDefaultCollection = {
  __typename?: 'BlogCollectionsWithDefaultCollection';
  blogCollections: Array<BlogCollection>;
  defaultCollection?: Maybe<BlogCollection>;
};

export type BlogComment = {
  __typename?: 'BlogComment';
  _id: Scalars['ID']['output'];
  blogId: Scalars['ID']['output'];
  comment: Scalars['String']['output'];
  createdAt: Scalars['AWSDateTime']['output'];
  memberId: Member;
  updatedAt?: Maybe<Scalars['AWSDateTime']['output']>;
};

export type Bookmark = {
  __typename?: 'Bookmark';
  active?: Maybe<Scalars['Boolean']['output']>;
  customBookmarkName?: Maybe<Scalars['String']['output']>;
  ingredientId?: Maybe<BookmarkIngredient>;
  link?: Maybe<Scalars['String']['output']>;
  nutrientId?: Maybe<BookmarkNutrient>;
};

export type BookmarkIngredient = {
  __typename?: 'BookmarkIngredient';
  _id: Scalars['ID']['output'];
  ingredientName: Scalars['String']['output'];
  portions?: Maybe<Array<BlendPortion>>;
};

export type BookmarkNutrient = {
  __typename?: 'BookmarkNutrient';
  _id: Scalars['ID']['output'];
  nutrientName: Scalars['String']['output'];
};

export type Brand = {
  __typename?: 'Brand';
  _id: Scalars['ID']['output'];
  brandDescription?: Maybe<Scalars['String']['output']>;
  brandIcon?: Maybe<Scalars['String']['output']>;
  brandImage?: Maybe<Scalars['String']['output']>;
  brandName: Scalars['String']['output'];
  brandUrl?: Maybe<Scalars['String']['output']>;
  canonicalURL?: Maybe<Scalars['String']['output']>;
  isPublished?: Maybe<Scalars['Boolean']['output']>;
  keywords?: Maybe<Array<Scalars['String']['output']>>;
  metaDesc?: Maybe<Scalars['String']['output']>;
  siteMap?: Maybe<Scalars['String']['output']>;
  slug?: Maybe<Scalars['String']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

export type CalorieInfo = {
  __typename?: 'CalorieInfo';
  value?: Maybe<Scalars['Float']['output']>;
};

export type CalorieInput = {
  dri: Scalars['Float']['input'];
  goal?: InputMaybe<Scalars['Float']['input']>;
};

export type CalorieType = {
  __typename?: 'CalorieType';
  dri?: Maybe<Scalars['Float']['output']>;
  goal?: Maybe<Scalars['Float']['output']>;
};

export enum Category {
  Energy = 'ENERGY',
  Mineral = 'MINERAL',
  Vitamin = 'VITAMIN'
}

export type CategoryPercentage = {
  __typename?: 'CategoryPercentage';
  _id: Scalars['ID']['output'];
  count?: Maybe<Scalars['Float']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  percentage?: Maybe<Scalars['Float']['output']>;
};

export type Challenge = {
  __typename?: 'Challenge';
  _id?: Maybe<Scalars['ID']['output']>;
  assignDate: Scalars['AWSDateTime']['output'];
  date?: Maybe<Scalars['String']['output']>;
  dayName?: Maybe<Scalars['String']['output']>;
  disabled?: Maybe<Scalars['Boolean']['output']>;
  formattedDate?: Maybe<Scalars['String']['output']>;
  images?: Maybe<Array<ImageWithHash>>;
  posts: Array<ChallengePost>;
};

export type ChallengeAndChallengeDocs = {
  __typename?: 'ChallengeAndChallengeDocs';
  challenge?: Maybe<Array<Challenge>>;
  challengeInfo?: Maybe<ChallengeInfo>;
};

export type ChallengeAndSingleChallengeDoc = {
  __typename?: 'ChallengeAndSingleChallengeDoc';
  challenge?: Maybe<Challenge>;
  challengeInfo?: Maybe<ChallengeInfo>;
  prevPost?: Maybe<PrevPost>;
};

export type ChallengeInfo = {
  __typename?: 'ChallengeInfo';
  _id?: Maybe<Scalars['ID']['output']>;
  blendScore?: Maybe<Scalars['Float']['output']>;
  challengeId?: Maybe<Scalars['ID']['output']>;
  challengeName?: Maybe<Scalars['String']['output']>;
  currentStreak?: Maybe<Scalars['Float']['output']>;
  days?: Maybe<Scalars['Float']['output']>;
  daysRemaining?: Maybe<Scalars['Float']['output']>;
  endDate?: Maybe<Scalars['String']['output']>;
  longestStreak?: Maybe<Scalars['Float']['output']>;
  memberInfo?: Maybe<Member>;
  sharedWith?: Maybe<Array<SharedWith>>;
  startDate?: Maybe<Scalars['String']['output']>;
  topIngredients?: Maybe<Array<TopIngredientData>>;
  totalChallengePosts?: Maybe<Scalars['Float']['output']>;
  viewOnly?: Maybe<Scalars['Boolean']['output']>;
};

export type ChallengeInfoForId = {
  __typename?: 'ChallengeInfoForId';
  challengeName?: Maybe<Scalars['String']['output']>;
  memberInfo?: Maybe<Member>;
  sharedWith?: Maybe<Array<SharedWith>>;
  topIngredients?: Maybe<Array<TopIngredientData>>;
};

export type ChallengePost = {
  __typename?: 'ChallengePost';
  _id?: Maybe<Scalars['ID']['output']>;
  consumedSize?: Maybe<Scalars['Float']['output']>;
  docId?: Maybe<Scalars['ID']['output']>;
  images: Array<ImageWithHash>;
  ingredients?: Maybe<Array<IngredientData>>;
  name?: Maybe<Scalars['String']['output']>;
  note?: Maybe<Scalars['String']['output']>;
  recipeBlendCategory: RecipeCategory;
  servingSize?: Maybe<Scalars['Float']['output']>;
  servings?: Maybe<Scalars['Float']['output']>;
};

export type ChangeCompareInput = {
  recipeId: Scalars['String']['input'];
};

export type ChangeDefaultVersionInput = {
  isTurnedOff?: InputMaybe<Scalars['Boolean']['input']>;
  recipeId: Scalars['String']['input'];
  versionId: Scalars['String']['input'];
};

export type ChangeRecipeRatingInput = {
  rating: Scalars['Float']['input'];
  recipeId: Scalars['String']['input'];
};

export type CollectionInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  image?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  recipes?: InputMaybe<Array<Scalars['ID']['input']>>;
  slug?: InputMaybe<Scalars['String']['input']>;
};

export type CollectionType = {
  __typename?: 'CollectionType';
  _id?: Maybe<Scalars['ID']['output']>;
  accepted?: Maybe<Scalars['Boolean']['output']>;
  creatorInfo?: Maybe<Member>;
  description?: Maybe<Scalars['String']['output']>;
  image?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  recipes?: Maybe<Array<ProfileRecipe>>;
  slug?: Maybe<Scalars['String']['output']>;
  totalRecipes?: Maybe<Scalars['Float']['output']>;
};

export type CollectionsAndTheme = {
  __typename?: 'CollectionsAndTheme';
  collections: Array<SimpleCollection>;
  themes?: Maybe<Array<Scalars['String']['output']>>;
};

export type Comment = {
  __typename?: 'Comment';
  _id: Scalars['ID']['output'];
  comment: Scalars['String']['output'];
  createdAt: Scalars['AWSDateTime']['output'];
  updatedAt?: Maybe<Scalars['AWSDateTime']['output']>;
  userId: Member;
};

export type CompareBlendIngredientData = {
  __typename?: 'CompareBlendIngredientData';
  _id: Scalars['ID']['output'];
  category?: Maybe<Scalars['String']['output']>;
  commentsCount?: Maybe<Scalars['Float']['output']>;
  featuredImage?: Maybe<Scalars['String']['output']>;
  hasInCompare?: Maybe<Scalars['Boolean']['output']>;
  image?: Maybe<Scalars['String']['output']>;
  isPublished?: Maybe<Scalars['Boolean']['output']>;
  portions?: Maybe<Array<BlendPortion>>;
  publishDate?: Maybe<Scalars['AWSDateTime']['output']>;
  publishedBy: Scalars['String']['output'];
  status?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  wikiDescription?: Maybe<Scalars['String']['output']>;
  wikiTitle?: Maybe<Scalars['String']['output']>;
};

export type Configuiration = {
  __typename?: 'Configuiration';
  _id: Scalars['ID']['output'];
  activity?: Maybe<Scalars['String']['output']>;
  age?: Maybe<AgeType>;
  allergies?: Maybe<Array<Scalars['String']['output']>>;
  dieteryLifeStyle?: Maybe<Scalars['String']['output']>;
  gender?: Maybe<Scalars['String']['output']>;
  heightInCentimeters?: Maybe<Scalars['Float']['output']>;
  meditcation?: Maybe<Array<Scalars['String']['output']>>;
  preExistingMedicalConditions?: Maybe<Array<Scalars['String']['output']>>;
  pregnantOrLactating?: Maybe<Scalars['String']['output']>;
  weightInKilograms?: Maybe<Scalars['Float']['output']>;
  whyBlending?: Maybe<Array<Scalars['String']['output']>>;
};

export type CopyAChallengePostInput = {
  assignDate: Scalars['String']['input'];
  docId: Scalars['String']['input'];
  postId: Scalars['String']['input'];
};

/**  challenge_post */
export type CreateChallengePost = {
  assignDate: Scalars['String']['input'];
  post: CreateChallengePostInput;
};

export type CreateChallengePostInput = {
  consumedSize?: InputMaybe<Scalars['Float']['input']>;
  images: Array<ImageWithHashInput>;
  ingredients?: InputMaybe<Array<CreateIngredientData>>;
  name: Scalars['String']['input'];
  note?: InputMaybe<Scalars['String']['input']>;
  recipeBlendCategory: Scalars['ID']['input'];
  recipeImage?: InputMaybe<Scalars['String']['input']>;
  servingSize?: InputMaybe<Scalars['Float']['input']>;
  servings?: InputMaybe<Scalars['Float']['input']>;
};

/**  Recipe comment compare and category */
export type CreateComment = {
  comment: Scalars['String']['input'];
  recipeId: Scalars['ID']['input'];
};

export type CreateEditBlogCollection = {
  description?: InputMaybe<Scalars['String']['input']>;
  image?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
};

export type CreateEditChallengePost = {
  _id: Scalars['ID']['input'];
  consumedSize?: InputMaybe<Scalars['Float']['input']>;
  docId: Scalars['ID']['input'];
  images: Array<ImageWithHashInput>;
  ingredients?: InputMaybe<Array<CreateIngredientData>>;
  name: Scalars['String']['input'];
  note?: InputMaybe<Scalars['String']['input']>;
  recipeBlendCategory: Scalars['ID']['input'];
  recipeImage?: InputMaybe<Scalars['String']['input']>;
  servingSize?: InputMaybe<Scalars['Float']['input']>;
  servings?: InputMaybe<Scalars['Float']['input']>;
};

export type CreateEditComment = {
  comment?: InputMaybe<Scalars['String']['input']>;
};

export type CreateEditConfiguration = {
  activity?: InputMaybe<Scalars['String']['input']>;
  age?: InputMaybe<Age>;
  allergies?: InputMaybe<Array<Scalars['String']['input']>>;
  dieteryLifeStyle?: InputMaybe<Scalars['String']['input']>;
  gender?: InputMaybe<Scalars['String']['input']>;
  heightInCentimeters?: InputMaybe<Scalars['Float']['input']>;
  meditcation?: InputMaybe<Array<Scalars['String']['input']>>;
  preExistingMedicalConditions?: InputMaybe<Array<Scalars['String']['input']>>;
  pregnantOrLactating?: InputMaybe<Scalars['String']['input']>;
  weightInKilograms?: InputMaybe<Scalars['Float']['input']>;
  whyBlending?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type CreateEditDailyGoal = {
  bmi?: InputMaybe<Scalars['Float']['input']>;
  calories?: InputMaybe<CalorieInput>;
  goals: Array<GoalInput>;
};

export type CreateEditNewBlogComment = {
  comment: Scalars['String']['input'];
};

export type CreateEditPlan = {
  description?: InputMaybe<Scalars['String']['input']>;
  endDateString?: InputMaybe<Scalars['String']['input']>;
  image?: InputMaybe<ImageWithHashInput>;
  planData?: InputMaybe<Array<CreatePlanData>>;
  planName?: InputMaybe<Scalars['String']['input']>;
  startDateString?: InputMaybe<Scalars['String']['input']>;
};

export type CreateEditPlanCollection = {
  description?: InputMaybe<Scalars['String']['input']>;
  image?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
};

export type CreateEditPlanComment = {
  comment: Scalars['String']['input'];
};

export type CreateEditRecipe = {
  author?: InputMaybe<Array<Scalars['String']['input']>>;
  cookTime?: InputMaybe<Scalars['String']['input']>;
  datePublished?: InputMaybe<Scalars['String']['input']>;
  favicon?: InputMaybe<Scalars['String']['input']>;
  foodCategories?: InputMaybe<Array<Scalars['String']['input']>>;
  image?: InputMaybe<Array<Image>>;
  mainEntityOfPage?: InputMaybe<Scalars['String']['input']>;
  prepTime?: InputMaybe<Scalars['String']['input']>;
  recipeBlendCategory?: InputMaybe<Scalars['String']['input']>;
  recipeCuisines?: InputMaybe<Array<Scalars['String']['input']>>;
  recipeYield?: InputMaybe<Scalars['String']['input']>;
  seoCanonicalURL?: InputMaybe<Scalars['String']['input']>;
  seoKeywords?: InputMaybe<Array<Scalars['String']['input']>>;
  seoMetaDescription?: InputMaybe<Scalars['String']['input']>;
  seoSiteMapPriority?: InputMaybe<Scalars['Float']['input']>;
  seoSlug?: InputMaybe<Scalars['String']['input']>;
  seoTitle?: InputMaybe<Scalars['String']['input']>;
  servings?: InputMaybe<Scalars['Float']['input']>;
  totalTime?: InputMaybe<Scalars['String']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
};

export type CreateEditRecipeVersion = {
  description?: InputMaybe<Scalars['String']['input']>;
  errorIngredients?: InputMaybe<Array<ErrorIngredientInput>>;
  ingredients?: InputMaybe<Array<CreateIngredientData>>;
  postfixTitle?: InputMaybe<Scalars['String']['input']>;
  recipeInstructions?: InputMaybe<Array<Scalars['String']['input']>>;
  selectedImage?: InputMaybe<Scalars['String']['input']>;
  servingSize?: InputMaybe<Scalars['Float']['input']>;
};

export type CreateEditSpace = {
  createdBy?: InputMaybe<Scalars['ID']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  facilitators?: InputMaybe<Array<FacilitatorInput>>;
  guests?: InputMaybe<Array<FacilitatorInput>>;
  isEnabledJoin?: InputMaybe<Scalars['Boolean']['input']>;
  isPublishedToDiscovery?: InputMaybe<Scalars['Boolean']['input']>;
  meetupSolutions?: InputMaybe<MeetupSolutionsInput>;
  members?: InputMaybe<Array<FacilitatorInput>>;
  name?: InputMaybe<Scalars['String']['input']>;
  spaceImage?: InputMaybe<ImageWithHashInput>;
};

export type CreateEditSpaceBlog = {
  body?: InputMaybe<Scalars['String']['input']>;
  category?: InputMaybe<Scalars['String']['input']>;
  coverImage?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  isPublished?: InputMaybe<Scalars['Boolean']['input']>;
  keywords?: InputMaybe<Array<Scalars['String']['input']>>;
  mediaLength?: InputMaybe<Scalars['Float']['input']>;
  mediaUrl?: InputMaybe<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
};

export type CreateEditSpaceEvent = {
  createdAtStringType?: InputMaybe<Scalars['String']['input']>;
  createdBy?: InputMaybe<Scalars['ID']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  duration?: InputMaybe<Scalars['Float']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  spaceId?: InputMaybe<Scalars['ID']['input']>;
  tickets?: InputMaybe<Array<EventTicket>>;
};

export type CreateEditSpaceRoom = {
  description?: InputMaybe<Scalars['String']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

export type CreateEditUser = {
  bio?: InputMaybe<Scalars['String']['input']>;
  blenderManufacturer?: InputMaybe<Scalars['String']['input']>;
  createdAt?: InputMaybe<Scalars['AWSDateTime']['input']>;
  displayName?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  image?: InputMaybe<Scalars['String']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  location?: InputMaybe<Scalars['String']['input']>;
  myCart?: InputMaybe<Array<Scalars['String']['input']>>;
  orderHistoty?: InputMaybe<Array<Scalars['String']['input']>>;
  provider?: InputMaybe<Scalars['String']['input']>;
  recentViewedProducts?: InputMaybe<Array<Scalars['String']['input']>>;
  yourBlender?: InputMaybe<Scalars['String']['input']>;
};

export type CreateEditUserChallenge = {
  challengeId: Scalars['ID']['input'];
  challengeName?: InputMaybe<Scalars['String']['input']>;
  days?: InputMaybe<Scalars['Float']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  endDate?: InputMaybe<Scalars['String']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  notification?: InputMaybe<Scalars['Boolean']['input']>;
  startDate?: InputMaybe<Scalars['String']['input']>;
};

export type CreateEditUserNote = {
  body?: InputMaybe<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
};

export type CreateEditWikiComment = {
  comment: Scalars['String']['input'];
};

export type CreateGroceryIngredients = {
  ingredientId: Scalars['ID']['input'];
  quantity?: InputMaybe<Scalars['Float']['input']>;
  selectedPortion?: InputMaybe<Scalars['String']['input']>;
};

export type CreateIngredientData = {
  comment?: InputMaybe<Scalars['String']['input']>;
  ingredientId: Scalars['ID']['input'];
  originalIngredientName: Scalars['String']['input'];
  quantityString: Scalars['String']['input'];
  selectedPortionName: Scalars['String']['input'];
  weightInGram: Scalars['Float']['input'];
};

export type CreateNewBlogCollection = {
  description?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  slug: Scalars['String']['input'];
};

export type CreateNewBlogComment = {
  blogId: Scalars['ID']['input'];
  comment: Scalars['String']['input'];
};

export type CreateNewCollection = {
  collection: CollectionInput;
};

export type CreateNewCollectionAndShare = {
  newCollectionData: CollectionInput;
  shareTo: Array<ShareTo>;
  sharedBy: Scalars['ID']['input'];
};

export type CreateNewGroceries = {
  ingredients?: InputMaybe<Array<CreateGroceryIngredients>>;
};

export type CreateNewNote = {
  body: Scalars['String']['input'];
  recipeId: Scalars['ID']['input'];
  title: Scalars['String']['input'];
};

export type CreateNewPantry = {
  ingredients?: InputMaybe<Array<CreateGroceryIngredients>>;
  isStaple?: InputMaybe<Scalars['Boolean']['input']>;
};

/**  Plan */
export type CreateNewPlan = {
  description: Scalars['String']['input'];
  endDateString?: InputMaybe<Scalars['String']['input']>;
  image?: InputMaybe<ImageWithHashInput>;
  planData: Array<CreatePlanData>;
  planName: Scalars['String']['input'];
  startDateString?: InputMaybe<Scalars['String']['input']>;
};

/**  plan_collection */
export type CreateNewPlanCollection = {
  description?: InputMaybe<Scalars['String']['input']>;
  image: Scalars['String']['input'];
  name: Scalars['String']['input'];
  slug: Scalars['String']['input'];
};

/**  Plan Comment */
export type CreateNewPlanComment = {
  comment: Scalars['String']['input'];
  planId: Scalars['ID']['input'];
};

export type CreateNewPlanRating = {
  planId: Scalars['ID']['input'];
  rating: Scalars['Float']['input'];
};

export type CreateNewShareCollectionLink = {
  collectionId: Scalars['ID']['input'];
  isSharedCollection?: InputMaybe<Scalars['Boolean']['input']>;
  shareTo: Array<ShareTo>;
  sharedBy: Scalars['ID']['input'];
};

/**  helper */
export type CreateNewShareLink = {
  shareData?: InputMaybe<ShareData>;
  shareTo: Array<Scalars['String']['input']>;
};

export type CreateNewSpaceArchive = {
  archiveName: Scalars['String']['input'];
  icon?: InputMaybe<Scalars['String']['input']>;
  spaceBlogs?: InputMaybe<Array<Scalars['ID']['input']>>;
  spaceId: Scalars['ID']['input'];
};

export type CreateNewSpaceBlog = {
  archiveId?: InputMaybe<Scalars['ID']['input']>;
  body?: InputMaybe<Scalars['String']['input']>;
  category?: InputMaybe<Scalars['String']['input']>;
  coverImage?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  isPublished?: InputMaybe<Scalars['Boolean']['input']>;
  keywords?: InputMaybe<Array<Scalars['String']['input']>>;
  mediaLength?: InputMaybe<Scalars['Float']['input']>;
  mediaUrl?: InputMaybe<Scalars['String']['input']>;
  spaceId: Scalars['ID']['input'];
  title: Scalars['String']['input'];
  type?: InputMaybe<Scalars['String']['input']>;
};

export type CreateNewSpaceRoom = {
  createdBy?: InputMaybe<Scalars['ID']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  isActive?: InputMaybe<Scalars['Boolean']['input']>;
  name: Scalars['String']['input'];
  spaceId: Scalars['ID']['input'];
};

export type CreatePlanData = {
  day: Scalars['Float']['input'];
  recipes: Array<Scalars['ID']['input']>;
};

export type CreatePlanner = {
  assignDate: Scalars['String']['input'];
  recipe: Scalars['ID']['input'];
};

export type CreateRecipe = {
  adminId?: InputMaybe<Scalars['ID']['input']>;
  author?: InputMaybe<Array<Scalars['String']['input']>>;
  brandName?: InputMaybe<Scalars['String']['input']>;
  collection?: InputMaybe<Scalars['ID']['input']>;
  cookTime?: InputMaybe<Scalars['String']['input']>;
  datePublished?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  errorIngredients?: InputMaybe<Array<ErrorIngredientInput>>;
  favicon?: InputMaybe<Scalars['String']['input']>;
  foodCategories?: InputMaybe<Array<Scalars['String']['input']>>;
  image?: InputMaybe<Array<Image>>;
  ingredients?: InputMaybe<Array<CreateIngredientData>>;
  mainEntityOfPage?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  prepTime?: InputMaybe<Scalars['String']['input']>;
  recipeBlendCategory?: InputMaybe<Scalars['String']['input']>;
  recipeCuisines?: InputMaybe<Array<Scalars['String']['input']>>;
  recipeIngredients?: InputMaybe<Array<Scalars['String']['input']>>;
  recipeInstructions?: InputMaybe<Array<Scalars['String']['input']>>;
  recipeYield?: InputMaybe<Scalars['String']['input']>;
  seoCanonicalURL?: InputMaybe<Scalars['String']['input']>;
  seoKeywords?: InputMaybe<Array<Scalars['String']['input']>>;
  seoMetaDescription?: InputMaybe<Scalars['String']['input']>;
  seoSiteMapPriority?: InputMaybe<Scalars['Float']['input']>;
  seoSlug?: InputMaybe<Scalars['String']['input']>;
  seoTitle?: InputMaybe<Scalars['String']['input']>;
  servingSize?: InputMaybe<Scalars['Float']['input']>;
  servings?: InputMaybe<Scalars['Float']['input']>;
  totalTime?: InputMaybe<Scalars['String']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
};

/**  Space Event */
export type CreateSpaceEvent = {
  createdAtStringType?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  duration?: InputMaybe<Scalars['Float']['input']>;
  name: Scalars['String']['input'];
  spaceId?: InputMaybe<Scalars['ID']['input']>;
  tickets?: InputMaybe<Array<EventTicket>>;
};

export type CreateUserChallenge = {
  challengeName: Scalars['String']['input'];
  days: Scalars['Float']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  endDate: Scalars['String']['input'];
  notification?: InputMaybe<Scalars['Boolean']['input']>;
  startDate: Scalars['String']['input'];
};

export type CreateWikiComment = {
  comment: Scalars['String']['input'];
  entityId: Scalars['ID']['input'];
  type: Scalars['String']['input'];
};

export type DataType = {
  __typename?: 'DataType';
  GeneralBlog?: Maybe<Array<GeneralBlog>>;
  Plan?: Maybe<Array<Plan>>;
  Recipe?: Maybe<Array<Recipe>>;
  Wiki?: Maybe<Array<WikiList>>;
  collectionType?: Maybe<Scalars['String']['output']>;
};

export type DateDocPostId = {
  __typename?: 'DateDocPostId';
  date: Scalars['String']['output'];
  docId: Scalars['ID']['output'];
  postId: Scalars['ID']['output'];
};

export type DateStat = {
  __typename?: 'DateStat';
  assignDate: Scalars['AWSDateTime']['output'];
  totalAmount: Scalars['Float']['output'];
};

export type DeleteAChallengePostInput = {
  docId: Scalars['String']['input'];
  postId: Scalars['String']['input'];
};

export type DeleteBlogCollectionInput = {
  collectionId: Scalars['String']['input'];
};

export type DeletePlannerInput = {
  plannerId: Scalars['String']['input'];
  recipeId: Scalars['String']['input'];
};

export type DeleteSomeFromListInput = {
  groceryIngredients?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  pantryIngredients?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  stapleIngredients?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

/**   Grocery */
export type EditAListItemInput = {
  ingredient: CreateGroceryIngredients;
  listType: Scalars['String']['input'];
};

export type EditBlogCollection = {
  editId: Scalars['String']['input'];
  editableObject: CreateEditBlogCollection;
};

export type EditBlogComment = {
  editId: Scalars['String']['input'];
  editableObject: CreateEditNewBlogComment;
};

export type EditChallengePost = {
  assignDate: Scalars['String']['input'];
  post: CreateEditChallengePost;
};

export type EditCollection = {
  collectionId: Scalars['String']['input'];
  isSharedCollection?: InputMaybe<Scalars['Boolean']['input']>;
  newName: Scalars['String']['input'];
};

export type EditComment = {
  editId: Scalars['ID']['input'];
  editableObject: CreateEditComment;
  recipeId?: InputMaybe<Scalars['ID']['input']>;
};

export type EditConfiguration = {
  editId: Scalars['String']['input'];
  editableObject: CreateEditConfiguration;
};

export type EditPlan = {
  editId: Scalars['String']['input'];
  editableObject: CreateEditPlan;
};

export type EditPlanCollection = {
  editId: Scalars['String']['input'];
  editableObject: CreateEditPlanCollection;
};

export type EditPlanComment = {
  editId: Scalars['String']['input'];
  editableObject: CreateEditPlanComment;
};

export type EditRecipe = {
  editId: Scalars['String']['input'];
  editableObject: CreateEditRecipe;
};

export type EditRecipeVersion = {
  editId: Scalars['String']['input'];
  editableObject: CreateEditRecipeVersion;
  recipeId: Scalars['String']['input'];
  turnedOn?: InputMaybe<Scalars['Boolean']['input']>;
};

export type EditSpace = {
  editId: Scalars['String']['input'];
  editableObject: CreateEditSpace;
};

export type EditSpaceArchiveNameOrIconInput = {
  archiveId: Scalars['String']['input'];
  archiveName?: InputMaybe<Scalars['String']['input']>;
  icon?: InputMaybe<Scalars['String']['input']>;
};

export type EditSpaceBlog = {
  archiveId?: InputMaybe<Scalars['String']['input']>;
  editId: Scalars['String']['input'];
  editableObject: CreateEditSpaceBlog;
};

export type EditSpaceEvent = {
  editId: Scalars['String']['input'];
  editableObject: CreateEditSpaceEvent;
};

export type EditSpaceRoom = {
  editId: Scalars['String']['input'];
  editableObject: CreateEditSpaceRoom;
};

export type EditUser = {
  editId: Scalars['String']['input'];
  editableObject: CreateEditUser;
};

export type EditUserNote = {
  editableObject: CreateEditUserNote;
  noteId: Scalars['ID']['input'];
  recipeId: Scalars['ID']['input'];
};

export type EditWikiComment = {
  editId: Scalars['ID']['input'];
  editableObject: CreateEditWikiComment;
};

export type EditedRecipe = {
  __typename?: 'EditedRecipe';
  isNew: Scalars['Boolean']['output'];
  status: Scalars['String']['output'];
};

export type ErrorIngredient = {
  __typename?: 'ErrorIngredient';
  errorString: Scalars['String']['output'];
  ingredientId?: Maybe<Scalars['ID']['output']>;
  qaId: Scalars['ID']['output'];
};

export type ErrorIngredientInput = {
  errorString: Scalars['String']['input'];
  ingredientId?: InputMaybe<Scalars['ID']['input']>;
  qaId: Scalars['ID']['input'];
};

export type EventTicket = {
  meetups?: InputMaybe<Array<Scalars['String']['input']>>;
  name: Scalars['String']['input'];
  price?: InputMaybe<Scalars['Float']['input']>;
  quantity?: InputMaybe<Scalars['Float']['input']>;
  rooms?: InputMaybe<Array<Scalars['ID']['input']>>;
};

export type EventTicketType = {
  __typename?: 'EventTicketType';
  _id: Scalars['String']['output'];
  meetups?: Maybe<Array<Scalars['String']['output']>>;
  name: Scalars['String']['output'];
  price?: Maybe<Scalars['Float']['output']>;
  quantity?: Maybe<Scalars['Float']['output']>;
  rooms?: Maybe<Array<SimpleSpaceRoom>>;
};

export type FacilitatorInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  invitedBy?: InputMaybe<Scalars['ID']['input']>;
  message: Scalars['String']['input'];
  userId?: InputMaybe<Scalars['ID']['input']>;
};

export type FilterBlogInput = {
  author?: InputMaybe<Array<Scalars['ID']['input']>>;
  collections?: InputMaybe<Array<Scalars['ID']['input']>>;
  publishers?: InputMaybe<Array<Publisher>>;
  searchTerm?: InputMaybe<Scalars['String']['input']>;
};

export type FilterBlogWithAccessories = {
  currentDate: Scalars['String']['input'];
  data: FilterBlogInput;
  limit?: InputMaybe<Scalars['Float']['input']>;
  page?: InputMaybe<Scalars['Float']['input']>;
};

export type FilterPlan = {
  collectionsIds: Array<Scalars['ID']['input']>;
  excludeIngredientIds: Array<Scalars['ID']['input']>;
  includeIngredientIds: Array<Scalars['ID']['input']>;
  nutrientFilters: Array<NutrientFilterForRecipe>;
  nutrientMatrix: Array<NutrientMatrix>;
  searchTerm?: InputMaybe<Scalars['String']['input']>;
};

export type FilterPlanInput = {
  data: FilterPlan;
  limit?: InputMaybe<Scalars['Float']['input']>;
  page?: InputMaybe<Scalars['Float']['input']>;
};

export type FilterRecipe = {
  blendTypes?: InputMaybe<Array<Scalars['ID']['input']>>;
  collectionsIds?: InputMaybe<Array<Scalars['ID']['input']>>;
  excludeIngredientIds?: InputMaybe<Array<Scalars['ID']['input']>>;
  includeIngredientIds?: InputMaybe<Array<Scalars['ID']['input']>>;
  nutrientFilters?: InputMaybe<Array<NutrientFilterForRecipe>>;
  nutrientMatrix?: InputMaybe<Array<NutrientMatrix>>;
};

export type FilterRecipeInput = {
  data: FilterRecipe;
  limit?: InputMaybe<Scalars['Float']['input']>;
  page?: InputMaybe<Scalars['Float']['input']>;
};

export type FilterType = {
  __typename?: 'FilterType';
  filterType?: Maybe<Scalars['String']['output']>;
  values?: Maybe<Array<FilterValue>>;
};

export type FilterValue = {
  __typename?: 'FilterValue';
  label?: Maybe<Scalars['String']['output']>;
  value?: Maybe<Scalars['ID']['output']>;
};

export type FilterWikiInput = {
  BlendIngredientType?: InputMaybe<Array<BlendIngredientType>>;
  excludeWikiIds?: InputMaybe<Array<Scalars['ID']['input']>>;
  healthCategory?: InputMaybe<Array<HealthCategoryFilter>>;
  includeWikiIds?: InputMaybe<Array<Scalars['ID']['input']>>;
  nutrientCategory?: InputMaybe<Array<NutrientCategoryFilter>>;
  nutrientFilters?: InputMaybe<Array<NutrientFilterForRecipe>>;
  nutrientMatrix?: InputMaybe<Array<NutrientMatrix>>;
  searchTerm?: InputMaybe<Scalars['String']['input']>;
  wikiType?: InputMaybe<Array<WikiType>>;
};

export type FilterWikiInputWithAccessories = {
  data: FilterWikiInput;
  limit?: InputMaybe<Scalars['Float']['input']>;
  page?: InputMaybe<Scalars['Float']['input']>;
};

export type GalleryImage = {
  __typename?: 'GalleryImage';
  assignDate: Scalars['AWSDateTime']['output'];
  images: Array<Scalars['String']['output']>;
};

export type GeneralBlog = {
  __typename?: 'GeneralBlog';
  _id: Scalars['ID']['output'];
  blogCollections?: Maybe<Array<Scalars['ID']['output']>>;
  body: Scalars['String']['output'];
  brand?: Maybe<Brand>;
  category?: Maybe<Scalars['String']['output']>;
  collections?: Maybe<Array<Scalars['ID']['output']>>;
  commentsCount?: Maybe<Scalars['Float']['output']>;
  coverImage?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['AWSDateTime']['output'];
  createdBy?: Maybe<Admin>;
  description?: Maybe<Scalars['String']['output']>;
  hasInCollection?: Maybe<Scalars['Boolean']['output']>;
  isPublished?: Maybe<Scalars['Boolean']['output']>;
  keywords: Array<Scalars['String']['output']>;
  mediaLength?: Maybe<Scalars['Float']['output']>;
  mediaUrl?: Maybe<Scalars['String']['output']>;
  publishDate?: Maybe<Scalars['AWSDateTime']['output']>;
  publishDateString?: Maybe<Scalars['String']['output']>;
  publisher: Scalars['String']['output'];
  slug: Scalars['String']['output'];
  title: Scalars['String']['output'];
  type: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['AWSDateTime']['output']>;
};

export type GeneralBlogCollectionWithPagination = {
  __typename?: 'GeneralBlogCollectionWithPagination';
  blogs: Array<GeneralBlog>;
  collectionInfo: BlogCollection;
  totalBlogs: Scalars['Float']['output'];
};

export type GeneralBlogWithPagination = {
  __typename?: 'GeneralBlogWithPagination';
  blogs: Array<GeneralBlog>;
  totalBlogs: Scalars['Float']['output'];
};

export type GetAGeneralBlogBySlugInput = {
  slug: Scalars['String']['input'];
};

export type GetAPlanInput = {
  planId: Scalars['String']['input'];
  token?: InputMaybe<Scalars['String']['input']>;
};

export type GetARecipeInput = {
  recipeId: Scalars['String']['input'];
  token?: InputMaybe<Scalars['String']['input']>;
};

export type GetASingleCollectionInput = {
  collectionId?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Float']['input']>;
  page?: InputMaybe<Scalars['Float']['input']>;
  singleRecipeCollectionId?: InputMaybe<Scalars['String']['input']>;
  slug: Scalars['String']['input'];
  token?: InputMaybe<Scalars['String']['input']>;
};

export type GetAllBlogsForACollectionInput = {
  limit?: InputMaybe<Scalars['Float']['input']>;
  page?: InputMaybe<Scalars['Float']['input']>;
  slug: Scalars['String']['input'];
};

export type GetAllComments = {
  recipeId: Scalars['ID']['input'];
};

export type GetAllGeneralBlogForClientInput = {
  categories?: InputMaybe<Array<Scalars['String']['input']>>;
  currentDate: Scalars['String']['input'];
  limit?: InputMaybe<Scalars['Float']['input']>;
  page?: InputMaybe<Scalars['Float']['input']>;
};

export type GetAllMembersOfASpaceInput = {
  forFacilitators?: InputMaybe<Scalars['Boolean']['input']>;
  limit?: InputMaybe<Scalars['Float']['input']>;
  page?: InputMaybe<Scalars['Float']['input']>;
  spaceId: Scalars['String']['input'];
};

export type GetAllMyCreatedRecipesInput = {
  limit?: InputMaybe<Scalars['Float']['input']>;
  page?: InputMaybe<Scalars['Float']['input']>;
};

export type GetAllPlansForACollectionInput = {
  limit?: InputMaybe<Scalars['Float']['input']>;
  page?: InputMaybe<Scalars['Float']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
};

/**  planner */
export type GetAllRecipesForPlanner = {
  limit: Scalars['Float']['input'];
  page: Scalars['Float']['input'];
  recipeBlendCategory?: InputMaybe<Scalars['String']['input']>;
  searchTerm: Scalars['String']['input'];
};

export type GetAllRelatedCategoryRecipesInput = {
  blendCategory: Scalars['String']['input'];
  limit?: InputMaybe<Scalars['Float']['input']>;
  page?: InputMaybe<Scalars['Float']['input']>;
};

export type GetChallengeInfoByIdInput = {
  challengeId?: InputMaybe<Scalars['String']['input']>;
  token: Scalars['String']['input'];
};

export type GetDaily = {
  __typename?: 'GetDaily';
  bmi: ValueUnit;
  calories: ValueUnit;
  nutrients: NutrientDaily;
};

export type GetIngredientsFromNutrition = {
  category: Scalars['String']['input'];
  nutritionID: Scalars['String']['input'];
};

export type GetMyNote = {
  recipeId: Scalars['ID']['input'];
};

/**  challenge */
export type GetMyThirtyDaysChallengeInput = {
  challengeId?: InputMaybe<Scalars['String']['input']>;
  startDate?: InputMaybe<Scalars['String']['input']>;
  token?: InputMaybe<Scalars['String']['input']>;
};

export type GetPlannerInsightsInput = {
  numberOfDays: Scalars['Float']['input'];
  recipeIds: Array<Scalars['String']['input']>;
};

export type GetPlansInput = {
  limit?: InputMaybe<Scalars['Float']['input']>;
  page?: InputMaybe<Scalars['Float']['input']>;
  searchTerm: Scalars['String']['input'];
};

export type GetQueriedRecipeInput = {
  limit?: InputMaybe<Scalars['Float']['input']>;
  page?: InputMaybe<Scalars['Float']['input']>;
};

export type GetQueuePlannerInput = {
  endDate: Scalars['String']['input'];
  startDate: Scalars['String']['input'];
};

export type GetRecipeCollectionInput = {
  collectionSlug: Scalars['String']['input'];
  widgetSlug: Scalars['String']['input'];
};

/**  widget */
export type GetWidgetCollectionBySlugForClientInput = {
  slug: Scalars['String']['input'];
  widgetSlug: Scalars['String']['input'];
};

export type GetWidgetCollectionsInput = {
  currentDate?: InputMaybe<Scalars['String']['input']>;
  widgetSlug: Scalars['String']['input'];
};

export type GetWikiListInput = {
  ids?: InputMaybe<Array<Scalars['String']['input']>>;
  limit?: InputMaybe<Scalars['Float']['input']>;
  page?: InputMaybe<Scalars['Float']['input']>;
};

export type GiGl = {
  __typename?: 'GiGl';
  netCarbs?: Maybe<Scalars['Float']['output']>;
  rxScore?: Maybe<Scalars['Float']['output']>;
  totalGL?: Maybe<Scalars['Float']['output']>;
  totalGi?: Maybe<Scalars['Float']['output']>;
};

export type GoalInput = {
  blendNutrientId: Scalars['ID']['input'];
  dri: Scalars['Float']['input'];
  goal?: InputMaybe<Scalars['Float']['input']>;
  percentage?: InputMaybe<Scalars['Float']['input']>;
  showPercentage: Scalars['Boolean']['input'];
};

export type Grocery = {
  __typename?: 'Grocery';
  ingredientId?: Maybe<GroceryIngredientType>;
  quantity?: Maybe<Scalars['Float']['output']>;
  selectedPortion?: Maybe<Scalars['String']['output']>;
};

export type GroceryIngredientType = {
  __typename?: 'GroceryIngredientType';
  _id: Scalars['ID']['output'];
  featuredImage?: Maybe<Scalars['String']['output']>;
  ingredientName?: Maybe<Scalars['String']['output']>;
  portions?: Maybe<Array<BlendPortion>>;
};

export type GuestFacilitator = {
  __typename?: 'GuestFacilitator';
  email: Scalars['String']['output'];
  invitedBy?: Maybe<Admin>;
  message: Scalars['String']['output'];
};

export enum HealthCategoryFilter {
  Cancers = 'CANCERS',
  CardiovascularDiseases = 'CARDIOVASCULAR_DISEASES',
  DigestiveDisorders = 'DIGESTIVE_DISORDERS',
  EyeAndEarConditions = 'EYE_AND_EAR_CONDITIONS',
  HormonalAndMetabolic = 'HORMONAL_AND_METABOLIC',
  InfectiousDiseases = 'INFECTIOUS_DISEASES',
  InflammatoryAndAutoimmune = 'INFLAMMATORY_AND_AUTOIMMUNE',
  MentalAndBehavioral = 'MENTAL_AND_BEHAVIORAL',
  MusculoskeletalDisorders = 'MUSCULOSKELETAL_DISORDERS',
  NeurologicalDisorders = 'NEUROLOGICAL_DISORDERS',
  OtherConditions = 'OTHER_CONDITIONS',
  ReproductiveAndUrinary = 'REPRODUCTIVE_AND_URINARY',
  RespiratoryDiseases = 'RESPIRATORY_DISEASES',
  SkinConditions = 'SKIN_CONDITIONS',
  TestCategory = 'TEST_CATEGORY'
}

export type HealthFilter = {
  healthCategory: Scalars['String']['input'];
  healthClass: Scalars['Float']['input'];
};

export type HealthImpact = {
  __typename?: 'HealthImpact';
  healthId: Scalars['ID']['output'];
  healthTopic: Scalars['String']['output'];
  score: Scalars['Float']['output'];
};

export type HealthWiki = {
  __typename?: 'HealthWiki';
  _id: Scalars['ID']['output'];
  author?: Maybe<Admin>;
  bodies?: Maybe<Scalars['String']['output']>;
  category?: Maybe<Scalars['String']['output']>;
  commentsCount?: Maybe<Scalars['Float']['output']>;
  foods?: Maybe<Array<IngredientHealthType>>;
  isPublished?: Maybe<Scalars['Boolean']['output']>;
  nutrientBookmarkList?: Maybe<Array<Bookmark>>;
  nutrients?: Maybe<Array<NutrientHealthType>>;
  publishedBy?: Maybe<Scalars['String']['output']>;
  relatedWikis: WikiListWithPagination;
  seoCanonicalURL?: Maybe<Scalars['String']['output']>;
  seoKeywords?: Maybe<Array<Scalars['String']['output']>>;
  seoMetaDescription?: Maybe<Scalars['String']['output']>;
  seoSiteMapPriority?: Maybe<Scalars['Float']['output']>;
  seoSlug?: Maybe<Scalars['String']['output']>;
  seoTitle?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  wikiCoverImages?: Maybe<Array<Scalars['String']['output']>>;
  wikiDescription?: Maybe<Scalars['String']['output']>;
  wikiFeatureImage?: Maybe<Scalars['String']['output']>;
  wikiTitle?: Maybe<Scalars['String']['output']>;
};

export type Image = {
  default: Scalars['Boolean']['input'];
  image: Scalars['String']['input'];
};

export type ImageType = {
  __typename?: 'ImageType';
  default: Scalars['Boolean']['output'];
  image: Scalars['String']['output'];
};

export type ImageWithHash = {
  __typename?: 'ImageWithHash';
  hash?: Maybe<Scalars['String']['output']>;
  url?: Maybe<Scalars['String']['output']>;
};

export type ImageWithHashInput = {
  hash: Scalars['String']['input'];
  url: Scalars['String']['input'];
};

export type Ingredient = {
  __typename?: 'Ingredient';
  _id: Scalars['ID']['output'];
  addedToBlend?: Maybe<Scalars['Boolean']['output']>;
  blendStatus?: Maybe<Scalars['String']['output']>;
  category?: Maybe<Scalars['String']['output']>;
  classType?: Maybe<Scalars['String']['output']>;
  collections?: Maybe<Array<Scalars['ID']['output']>>;
  description?: Maybe<Scalars['String']['output']>;
  featuredImage?: Maybe<Scalars['String']['output']>;
  images?: Maybe<Array<Scalars['String']['output']>>;
  ingredientId?: Maybe<Scalars['String']['output']>;
  ingredientName?: Maybe<Scalars['String']['output']>;
  ingredientType?: Maybe<Scalars['String']['output']>;
  nutrients?: Maybe<Array<NutrientValue>>;
  portions?: Maybe<Array<Portion>>;
  publication_date?: Maybe<Scalars['String']['output']>;
  source?: Maybe<Scalars['String']['output']>;
  sourceCategory?: Maybe<Scalars['String']['output']>;
  sourceId?: Maybe<Scalars['String']['output']>;
};

export type IngredientData = {
  __typename?: 'IngredientData';
  comment?: Maybe<Scalars['String']['output']>;
  ingredientId: BlendIngredientData;
  originalIngredientName?: Maybe<Scalars['String']['output']>;
  portions?: Maybe<Array<ReturnPortion>>;
  quantityString?: Maybe<Scalars['String']['output']>;
  selectedPortion?: Maybe<SelectedPortion>;
  weightInGram?: Maybe<Scalars['Float']['output']>;
};

export type IngredientFilter = {
  IngredientClass: Scalars['Float']['input'];
  ingredientCategory: Scalars['String']['input'];
};

export type IngredientForWiki = {
  __typename?: 'IngredientForWiki';
  ingredientId: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  portion: Portion;
  units: Scalars['String']['output'];
  value: Scalars['Float']['output'];
};

export type IngredientFromNutrition = {
  __typename?: 'IngredientFromNutrition';
  _id: Scalars['ID']['output'];
  author?: Maybe<Admin>;
  bodies?: Maybe<Scalars['String']['output']>;
  category?: Maybe<Scalars['String']['output']>;
  commentsCount?: Maybe<Scalars['Float']['output']>;
  healthImpacts?: Maybe<Array<HealthImpact>>;
  ingredients?: Maybe<Array<IngredientForWiki>>;
  isPublished?: Maybe<Scalars['Boolean']['output']>;
  nutrientBookmarkList?: Maybe<Array<Bookmark>>;
  publishedBy?: Maybe<Scalars['String']['output']>;
  relatedWikis: WikiListWithPagination;
  seoCanonicalURL?: Maybe<Scalars['String']['output']>;
  seoKeywords?: Maybe<Array<Scalars['String']['output']>>;
  seoMetaDescription?: Maybe<Scalars['String']['output']>;
  seoSiteMapPriority?: Maybe<Scalars['Float']['output']>;
  seoSlug?: Maybe<Scalars['String']['output']>;
  seoTitle?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  wikiCoverImages?: Maybe<Array<Scalars['String']['output']>>;
  wikiDescription?: Maybe<Scalars['String']['output']>;
  wikiFeatureImage?: Maybe<Scalars['String']['output']>;
  wikiTitle?: Maybe<Scalars['String']['output']>;
};

export type IngredientHealthType = {
  __typename?: 'IngredientHealthType';
  foodId: BlendIngredientData;
  score: Scalars['Float']['output'];
};

export type IngredientStats = {
  __typename?: 'IngredientStats';
  _id: Scalars['AWSDateTime']['output'];
  consumptionInGram: Scalars['Float']['output'];
  endDate?: Maybe<Scalars['AWSDateTime']['output']>;
};

export type IngredientStatsForNutrient = {
  __typename?: 'IngredientStatsForNutrient';
  _id: Scalars['ID']['output'];
  defaultPortion: BlendPortion;
  ingredientName: Scalars['String']['output'];
  totalAmount: Scalars['Float']['output'];
  units: Scalars['String']['output'];
};

export type IngredientStatsWithPortion = {
  __typename?: 'IngredientStatsWithPortion';
  category: Scalars['String']['output'];
  otherIngredients: Array<OtherIngredientStats>;
  portion: BlendPortion;
  stats: Array<IngredientStats>;
};

export type InviteInfoSharedWithAndTopIngredients = {
  __typename?: 'InviteInfoSharedWithAndTopIngredients';
  hasAccepted?: Maybe<Scalars['Boolean']['output']>;
  hasInvited?: Maybe<Scalars['Boolean']['output']>;
  invite: InviteInfo;
  isOwner?: Maybe<Scalars['Boolean']['output']>;
  sharedWith?: Maybe<Array<SharedWith>>;
  topIngredients?: Maybe<Array<TopIngredientData>>;
};

export type InviteToChallengeInput = {
  canInviteWithOthers: Scalars['Boolean']['input'];
  challengeId: Scalars['String']['input'];
  currentDate: Scalars['String']['input'];
  invitedWith: Array<Scalars['String']['input']>;
};

export type InviteToSpaceUser = {
  __typename?: 'InviteToSpaceUser';
  hasAccepted?: Maybe<Scalars['Boolean']['output']>;
  user: MemberProfileForRecipe;
};

export type JoinASpaceInput = {
  spaceId: Scalars['ID']['input'];
};

export type MacroMakeup = {
  __typename?: 'MacroMakeup';
  carbs: Scalars['Float']['output'];
  fats: Scalars['Float']['output'];
  protein: Scalars['Float']['output'];
};

export enum MatrixName {
  Calorie = 'CALORIE',
  Gi = 'GI',
  Gl = 'GL',
  NetCarbs = 'NET_CARBS'
}

export type MeetupSolutions = {
  __typename?: 'MeetupSolutions';
  broadCast: Scalars['Boolean']['output'];
  meet: Scalars['Boolean']['output'];
  meetings: Scalars['Boolean']['output'];
  webinars: Scalars['Boolean']['output'];
};

export type MeetupSolutionsInput = {
  broadCast: Scalars['Boolean']['input'];
  meet: Scalars['Boolean']['input'];
  meetings: Scalars['Boolean']['input'];
  webinars: Scalars['Boolean']['input'];
};

export type Member = {
  __typename?: 'Member';
  _id?: Maybe<Scalars['ID']['output']>;
  bio?: Maybe<Scalars['String']['output']>;
  blenderManufacturer?: Maybe<Scalars['String']['output']>;
  collections?: Maybe<Array<CollectionType>>;
  compareLength?: Maybe<Scalars['Float']['output']>;
  compareList?: Maybe<Array<Scalars['ID']['output']>>;
  configuration?: Maybe<Configuiration>;
  createdAt: Scalars['AWSDateTime']['output'];
  displayName?: Maybe<Scalars['String']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  facilitatorsAccess?: Maybe<Array<Scalars['String']['output']>>;
  firstName?: Maybe<Scalars['String']['output']>;
  image?: Maybe<Scalars['String']['output']>;
  isCreated?: Maybe<Scalars['Boolean']['output']>;
  lastModifiedCollection: Scalars['ID']['output'];
  lastName?: Maybe<Scalars['String']['output']>;
  location?: Maybe<Scalars['String']['output']>;
  myCart?: Maybe<Array<Scalars['String']['output']>>;
  orderHistoty?: Maybe<Array<Scalars['String']['output']>>;
  phone?: Maybe<Scalars['String']['output']>;
  provider: Scalars['String']['output'];
  recentViewedProducts?: Maybe<Array<Scalars['String']['output']>>;
  wikiCompareCount?: Maybe<Scalars['Float']['output']>;
  yourBlender?: Maybe<Scalars['String']['output']>;
};

export type MemberFacilitator = {
  __typename?: 'MemberFacilitator';
  email?: Maybe<Scalars['String']['output']>;
  invitedBy?: Maybe<Admin>;
  message: Scalars['String']['output'];
  userId?: Maybe<Member>;
};

export type MemberProfileForRecipe = {
  __typename?: 'MemberProfileForRecipe';
  _id: Scalars['ID']['output'];
  displayName?: Maybe<Scalars['String']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  firstName?: Maybe<Scalars['String']['output']>;
  image?: Maybe<Scalars['String']['output']>;
  lastName?: Maybe<Scalars['String']['output']>;
};

export type MergeOrReplacePlannerInput = {
  endDate?: InputMaybe<Scalars['String']['input']>;
  mergeOrReplace: MergerOrRemove;
  planId: Scalars['String']['input'];
  startDate: Scalars['String']['input'];
};

export enum MergerOrRemove {
  Merge = 'MERGE',
  Replace = 'REPLACE'
}

export type MovePlanner = {
  assignDate: Scalars['String']['input'];
  plannerId: Scalars['ID']['input'];
  recipeId: Scalars['ID']['input'];
};

export type Mutation = {
  __typename?: 'Mutation';
  acceptChallenge: Scalars['String']['output'];
  acceptRecipeShare: ShareNotificationsWithCount;
  /**  notification */
  acceptShareCollection: ShareNotificationsWithCount;
  activateChallenge: Scalars['String']['output'];
  addGroceryByPlanId: Scalars['String']['output'];
  /**  Grocery_list */
  addGroceryList: Scalars['String']['output'];
  /**   General Blog */
  addNewBlogCollection: BlogCollection;
  addNewBlogToSpaceArchive: Scalars['String']['output'];
  addNewPlanCollection: PlanCollection;
  addOrRemoveBlogsToASpaceArchive: Scalars['String']['output'];
  addOrRemovePlanCollection: PlanCollectionsWithDefaultCollection;
  addOrRemoveRecipeFromCollection: Array<CollectionType>;
  addOrRemoveToBlogCollection: BlogCollectionsWithDefaultCollection;
  /**  Wiki */
  addOrRemoveToWikiCompareList: Scalars['String']['output'];
  addPantryList: Scalars['String']['output'];
  addRecipeFromUser: ProfileRecipeDesc;
  /**   recipe collection */
  addRecipeToAUserCollection: Array<CollectionType>;
  addToGroceryFromPlanner: Scalars['String']['output'];
  addToLastModifiedBlogCollection: BlogCollection;
  addToLastModifiedCollection: CollectionType;
  /**  Plan_Collection */
  addToLastModifiedPlanCollection: PlanCollection;
  /**  Recipe_Version */
  addVersion: RecipeVersion;
  changeCompare: Scalars['Float']['output'];
  changeDefaultVersion: ProfileRecipeDesc;
  /**  Recipe */
  changeRecipeRating: ReturnRatingInfo;
  copyAChallengePost: Scalars['String']['output'];
  /**  Plan */
  createAPlan: Scalars['String']['output'];
  createBlogComment: BlogComment;
  /**  challenge_post */
  createChallengePost: ChallengeAndSingleChallengeDoc;
  createCollectionAndShare: Scalars['String']['output'];
  /**   Recipe comment and compare */
  createComment: RecipeComments;
  createNewCollection: CollectionType;
  /**  user_note */
  createNewNote: Array<UserNote>;
  /**   SpaceArchive */
  createNewSpaceArchive: SimpleSpaceArchive;
  /**   SpaceBlog */
  createNewSpaceBlog: SpaceBlog;
  /**  Space Event */
  createNewSpaceEvent: SimpleSpaceEvent;
  /**   SpaceRoom */
  createNewSpaceRoom: SimpleSpaceRoom;
  /**  user */
  createNewUser: Member;
  /**  Plan_Comment */
  createPlanComment: PlanComment;
  /**  planner */
  createPlanner: Planner;
  createShareCollectionLink: Scalars['String']['output'];
  /**  Helper */
  createShareLink: Scalars['String']['output'];
  /**   Space Invite */
  createSpaceInvite: Array<InviteToSpaceUser>;
  /**  Challenge */
  createUserChallenge: UserChallenge;
  createWikiComment: PopulatedWikiComment;
  deleteAChallengePost: DateDocPostId;
  deleteARecipe: Scalars['String']['output'];
  deleteBlogCollection: BlogCollectionsWithDefaultCollection;
  deleteCollection: Array<CollectionType>;
  deletePlan: Scalars['String']['output'];
  deletePlanCollection: PlanCollectionsWithDefaultCollection;
  deletePlanner: Scalars['String']['output'];
  deleteSomeFromList: Scalars['String']['output'];
  deleteSpaceArchive: Scalars['String']['output'];
  deleteSpaceBlog: Scalars['String']['output'];
  deleteSpaceEvent: Scalars['String']['output'];
  deleteUserChallenge: Scalars['String']['output'];
  editABlogCollection: BlogCollection;
  editAChallengePost: ChallengeAndSingleChallengeDoc;
  editACollection: Scalars['String']['output'];
  editAListItem: Scalars['String']['output'];
  editAPlanCollection: PlanCollection;
  editARecipe: Scalars['String']['output'];
  editASpace: Space;
  editASpaceBlog: SpaceBlog;
  editASpaceEvent: SimpleSpaceEvent;
  editASpaceRoom: Scalars['String']['output'];
  editAVersionOfRecipe: EditedRecipe;
  editBlogComment: BlogComment;
  editComment: RecipeComments;
  editConfigurationById: Scalars['String']['output'];
  editMyNote: Array<UserNote>;
  editPlanComment: PlanComment;
  editSpaceArchiveNameOrIcon: SimpleSpaceArchive;
  editUserById: Scalars['String']['output'];
  editUserChallenge: UserChallenge;
  editWikiComment: PopulatedWikiComment;
  emptyCompareList: Scalars['String']['output'];
  emptyWikiCompareList: Scalars['String']['output'];
  ingredientDesToName: Scalars['String']['output'];
  inviteToChallenge: Scalars['String']['output'];
  /**   Space */
  joinASpace: Scalars['String']['output'];
  mergeOrReplacePlanner: Scalars['String']['output'];
  moveAChallengePost: Scalars['String']['output'];
  movePlanner: Planner;
  rejectChallengeInvite: ShareNotificationsWithCount;
  rejectRecipeShare: ShareNotificationsWithCount;
  rejectShareCollection: ShareNotificationsWithCount;
  removeABlogComment: Scalars['String']['output'];
  removeAPlanComment: Scalars['Float']['output'];
  removeARecipeVersion: Scalars['String']['output'];
  removeAWikiComment: Scalars['String']['output'];
  removeComment: RecipeComments;
  removeMyNote: Array<UserNote>;
  removeRecipeFromACollection: Array<CollectionType>;
  shareGlobalChallenge: Scalars['String']['output'];
  sharePlan: Scalars['String']['output'];
  updateAPlan: Scalars['String']['output'];
  /**  DRI */
  updateDailyGoals: Scalars['String']['output'];
  updatePlanRating: ReturnRatingInfo;
};


export type MutationAcceptChallengeArgs = {
  inviteId: Scalars['String']['input'];
};


export type MutationAcceptRecipeShareArgs = {
  token: Scalars['String']['input'];
};


export type MutationAcceptShareCollectionArgs = {
  token: Scalars['String']['input'];
};


export type MutationActivateChallengeArgs = {
  input: ActivateChallengeInput;
};


export type MutationAddGroceryByPlanIdArgs = {
  planId: Scalars['String']['input'];
};


export type MutationAddGroceryListArgs = {
  input: CreateNewGroceries;
};


export type MutationAddNewBlogCollectionArgs = {
  input: CreateNewBlogCollection;
};


export type MutationAddNewBlogToSpaceArchiveArgs = {
  input: AddNewBlogToSpaceArchiveInput;
};


export type MutationAddNewPlanCollectionArgs = {
  input: CreateNewPlanCollection;
};


export type MutationAddOrRemoveBlogsToASpaceArchiveArgs = {
  input: AddOrRemoveBlogsToASpaceArchiveInput;
};


export type MutationAddOrRemovePlanCollectionArgs = {
  input?: InputMaybe<AddOrRemovePlanCollectionInput>;
};


export type MutationAddOrRemoveRecipeFromCollectionArgs = {
  input: AddOrRemoveRecipeFromCollectionInput;
};


export type MutationAddOrRemoveToBlogCollectionArgs = {
  input?: InputMaybe<AddOrRemoveToBlogCollectionInput>;
};


export type MutationAddOrRemoveToWikiCompareListArgs = {
  ingredientId: Scalars['String']['input'];
};


export type MutationAddPantryListArgs = {
  input: CreateNewPantry;
};


export type MutationAddRecipeFromUserArgs = {
  input?: InputMaybe<AddRecipeFromUserInput>;
};


export type MutationAddRecipeToAUserCollectionArgs = {
  input: AddRecipeToUserCollectionInput;
};


export type MutationAddToGroceryFromPlannerArgs = {
  recipeId: Scalars['String']['input'];
};


export type MutationAddToLastModifiedBlogCollectionArgs = {
  input?: InputMaybe<AddToLastModifiedBlogCollectionInput>;
};


export type MutationAddToLastModifiedCollectionArgs = {
  input: AddRecipeToUserCollectionInput;
};


export type MutationAddToLastModifiedPlanCollectionArgs = {
  planId: Scalars['String']['input'];
};


export type MutationAddVersionArgs = {
  input: AddVersion;
};


export type MutationChangeCompareArgs = {
  input?: InputMaybe<ChangeCompareInput>;
};


export type MutationChangeDefaultVersionArgs = {
  input?: InputMaybe<ChangeDefaultVersionInput>;
};


export type MutationChangeRecipeRatingArgs = {
  input?: InputMaybe<ChangeRecipeRatingInput>;
};


export type MutationCopyAChallengePostArgs = {
  input: CopyAChallengePostInput;
};


export type MutationCreateAPlanArgs = {
  input: CreateNewPlan;
};


export type MutationCreateBlogCommentArgs = {
  input: CreateNewBlogComment;
};


export type MutationCreateChallengePostArgs = {
  input: CreateChallengePost;
};


export type MutationCreateCollectionAndShareArgs = {
  input: CreateNewCollectionAndShare;
};


export type MutationCreateCommentArgs = {
  input: CreateComment;
};


export type MutationCreateNewCollectionArgs = {
  input: CreateNewCollection;
};


export type MutationCreateNewNoteArgs = {
  input: CreateNewNote;
};


export type MutationCreateNewSpaceArchiveArgs = {
  input: CreateNewSpaceArchive;
};


export type MutationCreateNewSpaceBlogArgs = {
  input: CreateNewSpaceBlog;
};


export type MutationCreateNewSpaceEventArgs = {
  input: CreateSpaceEvent;
};


export type MutationCreateNewSpaceRoomArgs = {
  input: CreateNewSpaceRoom;
};


export type MutationCreateNewUserArgs = {
  input: NewUserInput;
};


export type MutationCreatePlanCommentArgs = {
  input: CreateNewPlanComment;
};


export type MutationCreatePlannerArgs = {
  input: CreatePlanner;
};


export type MutationCreateShareCollectionLinkArgs = {
  input: CreateNewShareCollectionLink;
};


export type MutationCreateShareLinkArgs = {
  input: CreateNewShareLink;
};


export type MutationCreateSpaceInviteArgs = {
  input: SpaceInviteInput;
};


export type MutationCreateUserChallengeArgs = {
  input: CreateUserChallenge;
};


export type MutationCreateWikiCommentArgs = {
  input: CreateWikiComment;
};


export type MutationDeleteAChallengePostArgs = {
  input: DeleteAChallengePostInput;
};


export type MutationDeleteARecipeArgs = {
  recipeId: Scalars['String']['input'];
};


export type MutationDeleteBlogCollectionArgs = {
  input?: InputMaybe<DeleteBlogCollectionInput>;
};


export type MutationDeleteCollectionArgs = {
  input: RemoveACollectionInput;
};


export type MutationDeletePlanArgs = {
  planId: Scalars['String']['input'];
};


export type MutationDeletePlanCollectionArgs = {
  collectionId: Scalars['String']['input'];
};


export type MutationDeletePlannerArgs = {
  input: DeletePlannerInput;
};


export type MutationDeleteSomeFromListArgs = {
  input: DeleteSomeFromListInput;
};


export type MutationDeleteSpaceArchiveArgs = {
  archiveId: Scalars['String']['input'];
};


export type MutationDeleteSpaceBlogArgs = {
  spaceBlogId: Scalars['ID']['input'];
};


export type MutationDeleteSpaceEventArgs = {
  spaceEventId: Scalars['ID']['input'];
};


export type MutationDeleteUserChallengeArgs = {
  challengeId: Scalars['String']['input'];
};


export type MutationEditABlogCollectionArgs = {
  input: EditBlogCollection;
};


export type MutationEditAChallengePostArgs = {
  input: EditChallengePost;
};


export type MutationEditACollectionArgs = {
  input: EditCollection;
};


export type MutationEditAListItemArgs = {
  input: EditAListItemInput;
};


export type MutationEditAPlanCollectionArgs = {
  input: EditPlanCollection;
};


export type MutationEditARecipeArgs = {
  input: EditRecipe;
};


export type MutationEditASpaceArgs = {
  input: EditSpace;
};


export type MutationEditASpaceBlogArgs = {
  input: EditSpaceBlog;
};


export type MutationEditASpaceEventArgs = {
  input: EditSpaceEvent;
};


export type MutationEditASpaceRoomArgs = {
  input: EditSpaceRoom;
};


export type MutationEditAVersionOfRecipeArgs = {
  input: EditRecipeVersion;
};


export type MutationEditBlogCommentArgs = {
  input: EditBlogComment;
};


export type MutationEditCommentArgs = {
  input: EditComment;
};


export type MutationEditConfigurationByIdArgs = {
  input: EditConfiguration;
};


export type MutationEditMyNoteArgs = {
  input: EditUserNote;
};


export type MutationEditPlanCommentArgs = {
  input: EditPlanComment;
};


export type MutationEditSpaceArchiveNameOrIconArgs = {
  input?: InputMaybe<EditSpaceArchiveNameOrIconInput>;
};


export type MutationEditUserByIdArgs = {
  input: CreateEditUser;
};


export type MutationEditUserChallengeArgs = {
  input: CreateEditUserChallenge;
};


export type MutationEditWikiCommentArgs = {
  input: EditWikiComment;
};


export type MutationInviteToChallengeArgs = {
  input: InviteToChallengeInput;
};


export type MutationJoinASpaceArgs = {
  input?: InputMaybe<JoinASpaceInput>;
};


export type MutationMergeOrReplacePlannerArgs = {
  input?: InputMaybe<MergeOrReplacePlannerInput>;
};


export type MutationMoveAChallengePostArgs = {
  input?: InputMaybe<CopyAChallengePostInput>;
};


export type MutationMovePlannerArgs = {
  input: MovePlanner;
};


export type MutationRejectChallengeInviteArgs = {
  inviteId: Scalars['String']['input'];
};


export type MutationRejectRecipeShareArgs = {
  token: Scalars['String']['input'];
};


export type MutationRejectShareCollectionArgs = {
  token: Scalars['String']['input'];
};


export type MutationRemoveABlogCommentArgs = {
  input?: InputMaybe<RemoveABlogCommentInput>;
};


export type MutationRemoveAPlanCommentArgs = {
  commentId: Scalars['String']['input'];
};


export type MutationRemoveARecipeVersionArgs = {
  input?: InputMaybe<RemoveARecipeVersionInput>;
};


export type MutationRemoveAWikiCommentArgs = {
  commentId: Scalars['String']['input'];
};


export type MutationRemoveCommentArgs = {
  input: RemoveCommentInput;
};


export type MutationRemoveMyNoteArgs = {
  input: RemoveNote;
};


export type MutationRemoveRecipeFromACollectionArgs = {
  input: AddRecipeToUserCollectionInput;
};


export type MutationShareGlobalChallengeArgs = {
  challengeId: Scalars['String']['input'];
};


export type MutationSharePlanArgs = {
  planId: Scalars['String']['input'];
};


export type MutationUpdateAPlanArgs = {
  input: EditPlan;
};


export type MutationUpdateDailyGoalsArgs = {
  input: CreateEditDailyGoal;
};


export type MutationUpdatePlanRatingArgs = {
  input: CreateNewPlanRating;
};

export type MyShareData = {
  __typename?: 'MyShareData';
  _id?: Maybe<Scalars['ID']['output']>;
  entityId?: Maybe<ShareRecipe>;
};

export type NewUserInput = {
  email: Scalars['String']['input'];
  provider?: InputMaybe<Scalars['String']['input']>;
};

export enum NutrientCategoryFilter {
  Calorie = 'CALORIE',
  MacroNutrients = 'MACRO_NUTRIENTS',
  MicroNutrients = 'MICRO_NUTRIENTS',
  Mineral = 'MINERAL',
  Vitamin = 'VITAMIN'
}

export type NutrientDaily = {
  __typename?: 'NutrientDaily';
  Energy: Array<NutrientDailyDescription>;
  Minerals: Array<NutrientDailyDescription>;
  Vitamins: Array<NutrientDailyDescription>;
};

export type NutrientDailyDescription = {
  __typename?: 'NutrientDailyDescription';
  blendNutrientRef?: Maybe<Scalars['ID']['output']>;
  calorieGram?: Maybe<Scalars['Float']['output']>;
  data: ValueUnit;
  nutrientName: Scalars['String']['output'];
  percentage?: Maybe<Scalars['Float']['output']>;
  showPercentage?: Maybe<Scalars['Boolean']['output']>;
};

export type NutrientFilterForRecipe = {
  between: Scalars['Boolean']['input'];
  category: Category;
  greaterThan: Scalars['Boolean']['input'];
  lessThan: Scalars['Boolean']['input'];
  nutrientId: Scalars['ID']['input'];
  value: Scalars['Float']['input'];
  value1?: InputMaybe<Scalars['Float']['input']>;
  value2?: InputMaybe<Scalars['Float']['input']>;
};

export type NutrientHealthType = {
  __typename?: 'NutrientHealthType';
  nutrientId: BlendNutrientData;
  score: Scalars['Float']['output'];
};

export type NutrientMatrix = {
  between: Scalars['Boolean']['input'];
  greaterThan: Scalars['Boolean']['input'];
  lessThan: Scalars['Boolean']['input'];
  matrixName: MatrixName;
  value: Scalars['Float']['input'];
  value1?: InputMaybe<Scalars['Float']['input']>;
  value2?: InputMaybe<Scalars['Float']['input']>;
};

export type NutrientValue = {
  __typename?: 'NutrientValue';
  blendData?: Maybe<BlendNutrientData>;
  sourceId: Scalars['String']['output'];
  uniqueNutrientRefference: UniqueNutrient;
  value: Scalars['String']['output'];
};

export type NutrientsWithGiGl = {
  __typename?: 'NutrientsWithGiGl';
  giGl?: Maybe<GiGl>;
  notFoundIndexes?: Maybe<Array<Scalars['Float']['output']>>;
  nutrients: Scalars['String']['output'];
};

export type NutrientsWithGiGlForScrapper = {
  __typename?: 'NutrientsWithGiGlForScrapper';
  blendIngredients?: Maybe<Array<Processed>>;
  collections: Array<Scalars['String']['output']>;
  errorIngredients?: Maybe<Array<ErrorIngredient>>;
  giGl?: Maybe<GiGl>;
  isAlreadyInCompared: Scalars['Boolean']['output'];
  notFoundIndexes?: Maybe<Array<Scalars['Float']['output']>>;
  nutrients: Array<NutrientForScrapper>;
  recipeId?: Maybe<Scalars['String']['output']>;
};

export type NutritionFromIngredient = {
  __typename?: 'NutritionFromIngredient';
  author?: Maybe<Admin>;
  bodies?: Maybe<Scalars['String']['output']>;
  category?: Maybe<Scalars['String']['output']>;
  commentsCount?: Maybe<Scalars['Float']['output']>;
  hasInCompare?: Maybe<Scalars['Float']['output']>;
  healthImpacts?: Maybe<Array<HealthImpact>>;
  ingredientBookmarkList?: Maybe<Array<Bookmark>>;
  isPublished?: Maybe<Scalars['Boolean']['output']>;
  nutrientsAndGiGl?: Maybe<NutrientsWithGiGl>;
  portions?: Maybe<Array<BlendPortion>>;
  publishedBy?: Maybe<Scalars['String']['output']>;
  relatedWikis: WikiListWithPagination;
  seoCanonicalURL?: Maybe<Scalars['String']['output']>;
  seoKeywords?: Maybe<Array<Scalars['String']['output']>>;
  seoMetaDescription?: Maybe<Scalars['String']['output']>;
  seoSiteMapPriority?: Maybe<Scalars['Float']['output']>;
  seoSlug?: Maybe<Scalars['String']['output']>;
  seoTitle?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  wikiCoverImages?: Maybe<Array<Scalars['String']['output']>>;
  wikiDescription?: Maybe<Scalars['String']['output']>;
  wikiFeatureImage?: Maybe<Scalars['String']['output']>;
  wikiTitle?: Maybe<Scalars['String']['output']>;
};

export type OtherIngredientStats = {
  __typename?: 'OtherIngredientStats';
  _id: Scalars['ID']['output'];
  consumptionInGram: Scalars['Float']['output'];
  name: Scalars['String']['output'];
  portion: BlendPortion;
};

export type Plan = {
  __typename?: 'Plan';
  _id?: Maybe<Scalars['ID']['output']>;
  averageRating?: Maybe<Scalars['Float']['output']>;
  calorie?: Maybe<CalorieInfo>;
  collections?: Maybe<Array<Scalars['ID']['output']>>;
  commentsCount?: Maybe<Scalars['Float']['output']>;
  createdAt?: Maybe<Scalars['String']['output']>;
  description: Scalars['String']['output'];
  endDateString?: Maybe<Scalars['String']['output']>;
  gigl?: Maybe<GiGl>;
  image?: Maybe<ImageWithHash>;
  isGlobal?: Maybe<Scalars['Boolean']['output']>;
  memberId: Scalars['ID']['output'];
  myRating?: Maybe<Scalars['Float']['output']>;
  numberOfRating?: Maybe<Scalars['Float']['output']>;
  planCollections?: Maybe<Array<Scalars['ID']['output']>>;
  planCollectionsDescription?: Maybe<Array<PlanCollection>>;
  planData: Array<PlanData>;
  planName: Scalars['String']['output'];
  startDateString?: Maybe<Scalars['String']['output']>;
  totalRating?: Maybe<Scalars['Float']['output']>;
  totalViews?: Maybe<Scalars['Float']['output']>;
  updatedAt?: Maybe<Scalars['String']['output']>;
};

export type PlanAndRecipes = {
  __typename?: 'PlanAndRecipes';
  invitedBy?: Maybe<Member>;
  plan: Plan;
  recipeCount?: Maybe<Scalars['Float']['output']>;
  recipes?: Maybe<Array<Recipe>>;
};

export type PlanCollection = {
  __typename?: 'PlanCollection';
  _id: Scalars['ID']['output'];
  collectionDataCount: Scalars['Float']['output'];
  createdAt: Scalars['AWSDateTime']['output'];
  description: Scalars['String']['output'];
  image?: Maybe<Scalars['String']['output']>;
  memberId: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  plans: Array<Scalars['ID']['output']>;
  slug: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['AWSDateTime']['output']>;
};

export type PlanCollectionsWithDefaultCollection = {
  __typename?: 'PlanCollectionsWithDefaultCollection';
  defaultCollection?: Maybe<PlanCollection>;
  planCollections: Array<PlanCollection>;
};

export type PlanComment = {
  __typename?: 'PlanComment';
  _id: Scalars['ID']['output'];
  comment: Scalars['String']['output'];
  commentsCount?: Maybe<Scalars['Float']['output']>;
  createdAt: Scalars['AWSDateTime']['output'];
  memberId: Member;
  planId: Scalars['ID']['output'];
  updatedAt?: Maybe<Scalars['AWSDateTime']['output']>;
};

export type PlanData = {
  __typename?: 'PlanData';
  _id: Scalars['ID']['output'];
  day?: Maybe<Scalars['Float']['output']>;
  recipes?: Maybe<Array<Recipe>>;
};

export type PlanIngredientAndCategory = {
  __typename?: 'PlanIngredientAndCategory';
  macroMakeup: MacroMakeup;
  plan: Plan;
  recipeCategoriesPercentage?: Maybe<Array<CategoryPercentage>>;
  topIngredients?: Maybe<Array<TopIngredientData>>;
};

export type Planner = {
  __typename?: 'Planner';
  _id: Scalars['ID']['output'];
  createdAt: Scalars['AWSDateTime']['output'];
  formatedDate?: Maybe<Scalars['String']['output']>;
  memberId: Scalars['ID']['output'];
  recipes: Array<Scalars['ID']['output']>;
  updatedAt?: Maybe<Scalars['AWSDateTime']['output']>;
};

export type PlannerInsights = {
  __typename?: 'PlannerInsights';
  calorie?: Maybe<Scalars['Float']['output']>;
  macroMakeup?: Maybe<MacroMakeup>;
  netCarbs?: Maybe<Scalars['Float']['output']>;
  recipeCategoriesPercentage?: Maybe<Array<CategoryPercentage>>;
  rxScore?: Maybe<Scalars['Float']['output']>;
  topIngredients?: Maybe<Array<TopIngredientData>>;
};

export type PlannerRecipe = {
  __typename?: 'PlannerRecipe';
  recipes?: Maybe<Array<ProfileRecipe>>;
  totalRecipe: Scalars['Float']['output'];
};

export type PlannerWithRecipes = {
  __typename?: 'PlannerWithRecipes';
  ProfileRecipes: Array<ProfileRecipe>;
  _id?: Maybe<Scalars['ID']['output']>;
  createdAt?: Maybe<Scalars['AWSDateTime']['output']>;
  formatedDate: Scalars['String']['output'];
  memberId?: Maybe<Scalars['ID']['output']>;
  updatedAt?: Maybe<Scalars['AWSDateTime']['output']>;
};

export type PlannersIngredientAndCategory = {
  __typename?: 'PlannersIngredientAndCategory';
  calorie?: Maybe<Scalars['Float']['output']>;
  macroMakeup?: Maybe<MacroMakeup>;
  netCarbs?: Maybe<Scalars['Float']['output']>;
  planners: Array<PlannerWithRecipes>;
  recipeCategoriesPercentage?: Maybe<Array<CategoryPercentage>>;
  rxScore?: Maybe<Scalars['Float']['output']>;
  topIngredients?: Maybe<Array<TopIngredientData>>;
};

export type PlansWithTotal = {
  __typename?: 'PlansWithTotal';
  plans: Array<Plan>;
  totalPlans?: Maybe<Scalars['Float']['output']>;
};

export type PopulatedAdmin = {
  __typename?: 'PopulatedAdmin';
  _id: Scalars['ID']['output'];
  createdAt: Scalars['AWSDateTime']['output'];
  displayName?: Maybe<Scalars['String']['output']>;
  email: Scalars['String']['output'];
  firstName?: Maybe<Scalars['String']['output']>;
  image?: Maybe<Scalars['String']['output']>;
  lastName?: Maybe<Scalars['String']['output']>;
  location?: Maybe<Scalars['String']['output']>;
  notes?: Maybe<Scalars['String']['output']>;
  number?: Maybe<Scalars['String']['output']>;
  profilePicture?: Maybe<Scalars['String']['output']>;
  role?: Maybe<Role>;
  title?: Maybe<Scalars['String']['output']>;
};

export type PopulatedSpaceArchive = {
  __typename?: 'PopulatedSpaceArchive';
  _id: Scalars['ID']['output'];
  archiveName: Scalars['String']['output'];
  blogsCount: Scalars['Float']['output'];
  createdBy?: Maybe<Member>;
  icon?: Maybe<Scalars['String']['output']>;
  spaceBlogs?: Maybe<Array<SpaceBlog>>;
  spaceId: Space;
};

export type PopulatedWikiComment = {
  __typename?: 'PopulatedWikiComment';
  _id: Scalars['ID']['output'];
  comment: Scalars['String']['output'];
  createdAt: Scalars['AWSDateTime']['output'];
  entityId: Scalars['ID']['output'];
  type: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['AWSDateTime']['output']>;
  userId: Member;
};

export type Portion = {
  __typename?: 'Portion';
  _id?: Maybe<Scalars['String']['output']>;
  default: Scalars['Boolean']['output'];
  measurement: Scalars['String']['output'];
  measurement2?: Maybe<Scalars['String']['output']>;
  meausermentWeight: Scalars['String']['output'];
  sourceId?: Maybe<Scalars['String']['output']>;
};

export type PrevPost = {
  __typename?: 'PrevPost';
  postId?: Maybe<Scalars['ID']['output']>;
  prevPostDate: Scalars['String']['output'];
};

export type Processed = {
  __typename?: 'Processed';
  comment?: Maybe<Scalars['String']['output']>;
  db_name?: Maybe<Scalars['String']['output']>;
  featuredImage?: Maybe<Scalars['String']['output']>;
  ingredientId: Scalars['ID']['output'];
  name?: Maybe<Scalars['String']['output']>;
  originalIngredientName?: Maybe<Scalars['String']['output']>;
  quantity?: Maybe<Scalars['Float']['output']>;
  quantityString?: Maybe<Scalars['String']['output']>;
  selectedPortionName?: Maybe<Scalars['String']['output']>;
  userIngredient?: Maybe<Scalars['String']['output']>;
  weightInGram?: Maybe<Scalars['Float']['output']>;
};

export type ProfileRecipe = {
  __typename?: 'ProfileRecipe';
  _id: Scalars['String']['output'];
  addedToCompare?: Maybe<Scalars['Boolean']['output']>;
  allRecipes?: Maybe<Scalars['Boolean']['output']>;
  defaultVersion?: Maybe<RecipeVersion>;
  isMatch?: Maybe<Scalars['Boolean']['output']>;
  isTemp?: Maybe<Scalars['Boolean']['output']>;
  myRecipes?: Maybe<Scalars['Boolean']['output']>;
  notes?: Maybe<Scalars['Float']['output']>;
  personalRating?: Maybe<Scalars['Float']['output']>;
  recipeId?: Maybe<SimpleRecipe>;
  tags?: Maybe<Array<Scalars['String']['output']>>;
  userCollections?: Maybe<Array<Scalars['ID']['output']>>;
  versionCount?: Maybe<Scalars['Float']['output']>;
};

export type ProfileRecipeDesc = {
  __typename?: 'ProfileRecipeDesc';
  addedToCompare?: Maybe<Scalars['Boolean']['output']>;
  allRecipes?: Maybe<Scalars['Boolean']['output']>;
  defaultVersion?: Maybe<RecipeVersion>;
  isMatch?: Maybe<Scalars['Boolean']['output']>;
  myRecipes?: Maybe<Scalars['Boolean']['output']>;
  notes?: Maybe<Scalars['Float']['output']>;
  personalRating?: Maybe<Scalars['Float']['output']>;
  recipeId?: Maybe<Recipe2>;
  sharedBy?: Maybe<ShareBy>;
  tags?: Maybe<Array<Scalars['String']['output']>>;
  turnedOffVersions?: Maybe<Array<RecipeVersion>>;
  turnedOnVersions?: Maybe<Array<RecipeVersion>>;
  userCollections?: Maybe<Array<Scalars['ID']['output']>>;
  versionsCount?: Maybe<Scalars['Float']['output']>;
};

export type Publisher = {
  categories: Array<Scalars['String']['input']>;
  publisher: Scalars['String']['input'];
};

export type Query = {
  __typename?: 'Query';
  deleteSpaceRoom: Scalars['String']['output'];
  /**   General Blog */
  filterBlog: GeneralBlogWithPagination;
  /**  Wiki */
  filterHealthByCategoryAndClassForWiki: Array<SimpleHealthData>;
  filterIngredientByCategoryAndClass: Array<BlendIngredientData>;
  /**  Blend Ingredient */
  filterIngredientByCategoryAndClassForWiki: Array<BlendIngredientData>;
  filterPlans: PlansWithTotal;
  /**  Recipe */
  filterRecipe: RecipesWithPagination;
  filterWiki: WikiListWithPagination;
  getAChallengeGallery: Array<GalleryImage>;
  getAGeneralBlogBySlug: GeneralBlog;
  getAHealthWiki: HealthWiki;
  getAPlan: PlanIngredientAndCategory;
  getARecipe: ProfileRecipeDesc;
  getARecipeVersion: RecipeVersion;
  getASingleCollection: CollectionType;
  getASpaceArchiveById: PopulatedSpaceArchive;
  getASpaceBlogById: SpaceBlog;
  getASpaceEvent: SpaceEvent;
  /**  User */
  getAllAdmin: Array<PopulatedAdmin>;
  /**  Blend_Nutrient */
  getAllBlendNutrientCategories: Array<BlendNutrientCategory>;
  getAllBlendNutrients: Array<BlendNutrientData>;
  getAllBlendNutrientsForWiki: Array<BlendNutrientData>;
  getAllBlogCollections: BlogCollectionsWithDefaultCollection;
  getAllBlogsForACollection: GeneralBlogCollectionWithPagination;
  /**  Recipe comments category and compare */
  getAllCategories: Array<RecipeCategory>;
  /**  Recipe collection */
  getAllCollectionsWithRecipes: Array<ShowAllCollection>;
  getAllCommentsForABlog: Array<BlogComment>;
  /**  Plan_Comment */
  getAllCommentsForAPlan: Array<PlanComment>;
  getAllCommentsForARecipe: RecipeComments;
  getAllData?: Maybe<Scalars['String']['output']>;
  getAllGeneralBlogForClient: GeneralBlogWithPagination;
  getAllGlobalPlans: PlansWithTotal;
  getAllIngredientsBasedOnNutrition: IngredientFromNutrition;
  getAllIngredientsDataBasedOnNutrition: Array<IngredientForWiki>;
  getAllLatestRecipes: RecipesWithPagination;
  getAllMembersOfASpace: UsersWithPagination;
  getAllMyCreatedRecipes: CollectionType;
  /**  Plan_Collection */
  getAllPlanCollection: PlanCollectionsWithDefaultCollection;
  getAllPlansForACollection: PlansWithTotal;
  getAllPopularPlans: PlansWithTotal;
  getAllPopularRecipes: RecipesWithPagination;
  getAllRecentPlans: PlansWithTotal;
  /**  planner */
  getAllRecipesForPlanner: PlannerRecipe;
  getAllRecommendedPlans: PlansWithTotal;
  getAllRecommendedRecipes: RecipesWithPagination;
  getAllRelatedCategoryRecipes: RecipesWithPagination;
  /**   SpaceArchive */
  getAllSpaceArchives: Array<SimpleSpaceArchive>;
  /**   SpaceBlog */
  getAllSpaceBlogs: Array<SpaceBlog>;
  getAllSpaceEventSuggestions: Array<SimpleSpaceEvent>;
  /**   Space Event */
  getAllSpaceEventsForASpace: Array<SimpleSpaceEvent>;
  /**   SpaceRoom */
  getAllSpaceRooms: Array<SpaceRoom>;
  /**   Space */
  getAllSpaces: Array<Space>;
  getAllUsers: Array<Member>;
  /**  Recipe Versions */
  getAllVersions: ProfileRecipeDesc;
  getAllWikiCommentsForAWikiEntity: Array<PopulatedWikiComment>;
  getBlendNutrientsBasedOnCategory: Array<BlendNutrientData>;
  getBlendNutritionBasedIngredientsWiki: NutritionFromIngredient;
  getChallengeInfoById: ChallengeInfoForId;
  getCompareList: Array<ProfileRecipe>;
  getDailyByUserId: GetDaily;
  /**  DRI */
  getDailyGoals: ReturnDailyGoal;
  getDefaultPortion: Scalars['Float']['output'];
  getEntityWidget: WidgetForClient;
  /**  Plan */
  getIngredientsFromARecipe: Array<IngredientData>;
  getInviteChallengeInfo: InviteInfoSharedWithAndTopIngredients;
  getLastModifiedCollection: CollectionType;
  getLastSevenDaysChallenge: ChallengeAndChallengeDocs;
  /**  Challenge */
  getMyChallengeList: Array<UserChallenge>;
  /**  Grocery_List */
  getMyGroceryList: Array<Grocery>;
  /**  User_note */
  getMyNotesForARecipe: Array<UserNote>;
  getMyRecentRecipes: CollectionType;
  getMySpaceEvents: Array<SimpleSpaceEvent>;
  getMySpaces: Array<Space>;
  getMyThirtyDaysChallenge: ChallengeAndChallengeDocs;
  getNutrientsListAndGiGlByIngredients: NutrientsWithGiGl;
  getNutrientsListAndGiGlByIngredientsForScrappingPanel: NutrientsWithGiGlForScrapper;
  getNutritionBasedOnRecipe: Array<NutrientValue>;
  getPantryList: Array<Grocery>;
  getPlanShareInfo: PlanAndRecipes;
  getPlanWidget: WidgetForClient;
  getPlannerByDates: PlannersIngredientAndCategory;
  getPlannerInsights: PlannerInsights;
  getQueuePlanner: PlannerRecipe;
  getRecipeCollection: WidgetCollectionForClient;
  getRecipeWidget: WidgetForClient;
  /**   Notification */
  getShareNotification: ShareNotificationsWithCount;
  getSharedWithMeCollections: Array<CollectionType>;
  getSpaceById: Space;
  /**   Space Invite */
  getSpaceInviteInfo: SpaceInvite;
  getSpaceRoomById: SpaceRoom;
  getStapleList: Array<Grocery>;
  getUserCollectionsAndThemes: CollectionsAndTheme;
  getWidgetCollectionBySlugForClient: WidgetCollectionForClient;
  getWidgetCollections: WidgetForClient;
  /**  Widget */
  getWidgetTypeBySlug: Scalars['String']['output'];
  getWidgetsForClient: WidgetForClient;
  getWikiCompareList: Array<CompareBlendIngredientData>;
  getWikiList: AllWikiList;
  searchBlendIngredientsForGrocery: Array<GroceryIngredientType>;
  /**  parsing */
  searchInScrappedRecipeFromUser: NutrientsWithGiGlForScrapper;
  searchIngredients: Array<Ingredient>;
  searchRecipes: RecipesWithPagination;
  searchUser: Array<Member>;
  testGetIngredientsStats: IngredientStatsWithPortion;
  testGetNutrientsStats: BlendNutrientStats;
};


export type QueryDeleteSpaceRoomArgs = {
  spaceRoomId: Scalars['ID']['input'];
};


export type QueryFilterBlogArgs = {
  input: FilterBlogWithAccessories;
};


export type QueryFilterHealthByCategoryAndClassForWikiArgs = {
  input: HealthFilter;
};


export type QueryFilterIngredientByCategoryAndClassArgs = {
  input: IngredientFilter;
};


export type QueryFilterIngredientByCategoryAndClassForWikiArgs = {
  input: IngredientFilter;
};


export type QueryFilterPlansArgs = {
  input: FilterPlanInput;
};


export type QueryFilterRecipeArgs = {
  input: FilterRecipeInput;
};


export type QueryFilterWikiArgs = {
  input?: InputMaybe<FilterWikiInputWithAccessories>;
};


export type QueryGetAGeneralBlogBySlugArgs = {
  input: GetAGeneralBlogBySlugInput;
};


export type QueryGetAHealthWikiArgs = {
  wikiHealthId: Scalars['ID']['input'];
};


export type QueryGetAPlanArgs = {
  input: GetAPlanInput;
};


export type QueryGetARecipeArgs = {
  input: GetARecipeInput;
};


export type QueryGetARecipeVersionArgs = {
  versionId: Scalars['String']['input'];
};


export type QueryGetASingleCollectionArgs = {
  input: GetASingleCollectionInput;
};


export type QueryGetASpaceArchiveByIdArgs = {
  spaceArchiveId: Scalars['ID']['input'];
};


export type QueryGetASpaceBlogByIdArgs = {
  spaceBlogId: Scalars['ID']['input'];
};


export type QueryGetASpaceEventArgs = {
  spaceEventId: Scalars['ID']['input'];
};


export type QueryGetAllBlogsForACollectionArgs = {
  input: GetAllBlogsForACollectionInput;
};


export type QueryGetAllCommentsForABlogArgs = {
  blogId: Scalars['String']['input'];
};


export type QueryGetAllCommentsForAPlanArgs = {
  planId: Scalars['String']['input'];
};


export type QueryGetAllCommentsForARecipeArgs = {
  input: GetAllComments;
};


export type QueryGetAllGeneralBlogForClientArgs = {
  input: GetAllGeneralBlogForClientInput;
};


export type QueryGetAllGlobalPlansArgs = {
  input: GetPlansInput;
};


export type QueryGetAllIngredientsBasedOnNutritionArgs = {
  input: GetIngredientsFromNutrition;
};


export type QueryGetAllIngredientsDataBasedOnNutritionArgs = {
  input: GetIngredientsFromNutrition;
};


export type QueryGetAllLatestRecipesArgs = {
  input: GetQueriedRecipeInput;
};


export type QueryGetAllMembersOfASpaceArgs = {
  input: GetAllMembersOfASpaceInput;
};


export type QueryGetAllMyCreatedRecipesArgs = {
  input: GetAllMyCreatedRecipesInput;
};


export type QueryGetAllPlansForACollectionArgs = {
  input?: InputMaybe<GetAllPlansForACollectionInput>;
};


export type QueryGetAllPopularPlansArgs = {
  input: GetPlansInput;
};


export type QueryGetAllPopularRecipesArgs = {
  input: GetQueriedRecipeInput;
};


export type QueryGetAllRecentPlansArgs = {
  input: GetPlansInput;
};


export type QueryGetAllRecipesForPlannerArgs = {
  input: GetAllRecipesForPlanner;
};


export type QueryGetAllRecommendedPlansArgs = {
  input: GetPlansInput;
};


export type QueryGetAllRecommendedRecipesArgs = {
  input: GetQueriedRecipeInput;
};


export type QueryGetAllRelatedCategoryRecipesArgs = {
  input: GetAllRelatedCategoryRecipesInput;
};


export type QueryGetAllSpaceArchivesArgs = {
  spaceId: Scalars['String']['input'];
};


export type QueryGetAllSpaceBlogsArgs = {
  spaceId: Scalars['ID']['input'];
};


export type QueryGetAllSpaceEventsForASpaceArgs = {
  spaceId: Scalars['ID']['input'];
};


export type QueryGetAllSpaceRoomsArgs = {
  spaceId: Scalars['ID']['input'];
};


export type QueryGetAllVersionsArgs = {
  recipeId: Scalars['String']['input'];
};


export type QueryGetAllWikiCommentsForAWikiEntityArgs = {
  entityId: Scalars['String']['input'];
};


export type QueryGetBlendNutrientsBasedOnCategoryArgs = {
  nutrientCategoryId: Scalars['String']['input'];
};


export type QueryGetBlendNutritionBasedIngredientsWikiArgs = {
  ingredientsInfo: Array<BlendIngredientInfo>;
};


export type QueryGetChallengeInfoByIdArgs = {
  input: GetChallengeInfoByIdInput;
};


export type QueryGetDefaultPortionArgs = {
  ingredientId: Scalars['String']['input'];
};


export type QueryGetEntityWidgetArgs = {
  input: GetWidgetCollectionsInput;
};


export type QueryGetIngredientsFromARecipeArgs = {
  recipeId: Scalars['String']['input'];
};


export type QueryGetInviteChallengeInfoArgs = {
  inviteId: Scalars['String']['input'];
};


export type QueryGetLastSevenDaysChallengeArgs = {
  startDate?: InputMaybe<Scalars['String']['input']>;
};


export type QueryGetMyNotesForARecipeArgs = {
  input: GetMyNote;
};


export type QueryGetMyRecentRecipesArgs = {
  input: GetQueriedRecipeInput;
};


export type QueryGetMyThirtyDaysChallengeArgs = {
  input: GetMyThirtyDaysChallengeInput;
};


export type QueryGetNutrientsListAndGiGlByIngredientsArgs = {
  ingredientsInfo: Array<BlendIngredientInfo>;
};


export type QueryGetNutrientsListAndGiGlByIngredientsForScrappingPanelArgs = {
  ingredientsInfo: Array<BlendIngredientInfo>;
};


export type QueryGetNutritionBasedOnRecipeArgs = {
  ingredientsInfo: Array<BlendIngredientInfo>;
};


export type QueryGetPlanShareInfoArgs = {
  planShareId: Scalars['String']['input'];
};


export type QueryGetPlanWidgetArgs = {
  input: GetWidgetCollectionsInput;
};


export type QueryGetPlannerByDatesArgs = {
  input: GetQueuePlannerInput;
};


export type QueryGetPlannerInsightsArgs = {
  input: GetPlannerInsightsInput;
};


export type QueryGetQueuePlannerArgs = {
  input: GetQueuePlannerInput;
};


export type QueryGetRecipeCollectionArgs = {
  input: GetRecipeCollectionInput;
};


export type QueryGetRecipeWidgetArgs = {
  input: GetWidgetCollectionsInput;
};


export type QueryGetSpaceByIdArgs = {
  spaceId: Scalars['ID']['input'];
};


export type QueryGetSpaceInviteInfoArgs = {
  spaceRoomId: Scalars['ID']['input'];
};


export type QueryGetSpaceRoomByIdArgs = {
  spaceRoomId: Scalars['ID']['input'];
};


export type QueryGetWidgetCollectionBySlugForClientArgs = {
  input: GetWidgetCollectionBySlugForClientInput;
};


export type QueryGetWidgetCollectionsArgs = {
  input: GetWidgetCollectionsInput;
};


export type QueryGetWidgetTypeBySlugArgs = {
  slug: Scalars['String']['input'];
};


export type QueryGetWidgetsForClientArgs = {
  slug: Scalars['String']['input'];
};


export type QueryGetWikiListArgs = {
  input?: InputMaybe<GetWikiListInput>;
};


export type QuerySearchBlendIngredientsForGroceryArgs = {
  searchTerm: Scalars['String']['input'];
};


export type QuerySearchInScrappedRecipeFromUserArgs = {
  input: SearchInScrappedRecipeFromUserInput;
};


export type QuerySearchIngredientsArgs = {
  searchTerm: Scalars['String']['input'];
};


export type QuerySearchRecipesArgs = {
  input: SearchRecipesInput;
};


export type QuerySearchUserArgs = {
  input?: InputMaybe<SearchUserInput>;
};


export type QueryTestGetIngredientsStatsArgs = {
  input?: InputMaybe<TestGetIngredientsStatsInput>;
};


export type QueryTestGetNutrientsStatsArgs = {
  input?: InputMaybe<TestGetNutrientsStatsInput>;
};

export type Recipe = {
  __typename?: 'Recipe';
  _id: Scalars['ID']['output'];
  addedToCompare?: Maybe<Scalars['Boolean']['output']>;
  author?: Maybe<Array<Scalars['String']['output']>>;
  averageRating?: Maybe<Scalars['Float']['output']>;
  brand?: Maybe<Brand>;
  collections?: Maybe<Array<Scalars['ID']['output']>>;
  commentsCount?: Maybe<Scalars['Float']['output']>;
  cookTime?: Maybe<Scalars['String']['output']>;
  datePublished?: Maybe<Scalars['String']['output']>;
  defaultVersion?: Maybe<RecipeVersion>;
  description?: Maybe<Scalars['String']['output']>;
  discovery?: Maybe<Scalars['Boolean']['output']>;
  favicon?: Maybe<Scalars['String']['output']>;
  foodCategories?: Maybe<Array<Scalars['String']['output']>>;
  image?: Maybe<Array<ImageType>>;
  ingredients?: Maybe<Array<IngredientData>>;
  isMatch?: Maybe<Scalars['Boolean']['output']>;
  mainEntityOfPage?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  notes?: Maybe<Scalars['Float']['output']>;
  numberOfRating?: Maybe<Scalars['Float']['output']>;
  originalVersion?: Maybe<RecipeVersion>;
  prepTime?: Maybe<Scalars['String']['output']>;
  recipeBlendCategory?: Maybe<RecipeCategory>;
  recipeCuisines?: Maybe<Array<Scalars['String']['output']>>;
  recipeIngredients?: Maybe<Array<Scalars['String']['output']>>;
  recipeInstructions?: Maybe<Array<Scalars['String']['output']>>;
  recipeYield?: Maybe<Scalars['String']['output']>;
  scrappedByAdmin?: Maybe<Scalars['Boolean']['output']>;
  seoCanonicalURL?: Maybe<Scalars['String']['output']>;
  seoKeywords?: Maybe<Array<Scalars['String']['output']>>;
  seoMetaDescription?: Maybe<Scalars['String']['output']>;
  seoSiteMapPriority?: Maybe<Scalars['Float']['output']>;
  seoSlug?: Maybe<Scalars['String']['output']>;
  seoTitle?: Maybe<Scalars['String']['output']>;
  servingSize?: Maybe<Scalars['Float']['output']>;
  servings?: Maybe<Scalars['Float']['output']>;
  token?: Maybe<Scalars['ID']['output']>;
  totalRating?: Maybe<Scalars['Float']['output']>;
  totalTime?: Maybe<Scalars['String']['output']>;
  totalViews?: Maybe<Scalars['Float']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  userCollections?: Maybe<Array<Scalars['ID']['output']>>;
  userId?: Maybe<MemberProfileForRecipe>;
};

export type Recipe2 = {
  __typename?: 'Recipe2';
  _id: Scalars['ID']['output'];
  author?: Maybe<Array<Scalars['String']['output']>>;
  averageRating?: Maybe<Scalars['Float']['output']>;
  brand?: Maybe<Brand>;
  collections?: Maybe<Array<Scalars['ID']['output']>>;
  cookTime?: Maybe<Scalars['String']['output']>;
  datePublished?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  discovery?: Maybe<Scalars['Boolean']['output']>;
  favicon?: Maybe<Scalars['String']['output']>;
  foodCategories?: Maybe<Array<Scalars['String']['output']>>;
  image?: Maybe<Array<ImageType>>;
  mainEntityOfPage?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  numberOfRating?: Maybe<Scalars['Float']['output']>;
  originalVersion?: Maybe<RecipeVersion>;
  prepTime?: Maybe<Scalars['String']['output']>;
  recipeBlendCategory?: Maybe<RecipeCategory>;
  recipeCuisines?: Maybe<Array<Scalars['String']['output']>>;
  recipeIngredients?: Maybe<Array<Scalars['String']['output']>>;
  recipeInstructions?: Maybe<Array<Scalars['String']['output']>>;
  recipeYield?: Maybe<Scalars['String']['output']>;
  scrappedByAdmin?: Maybe<Scalars['Boolean']['output']>;
  seoCanonicalURL?: Maybe<Scalars['String']['output']>;
  seoKeywords?: Maybe<Array<Scalars['String']['output']>>;
  seoMetaDescription?: Maybe<Scalars['String']['output']>;
  seoSiteMapPriority?: Maybe<Scalars['Float']['output']>;
  seoSlug?: Maybe<Scalars['String']['output']>;
  seoTitle?: Maybe<Scalars['String']['output']>;
  servingSize?: Maybe<Scalars['Float']['output']>;
  servings?: Maybe<Scalars['Float']['output']>;
  token?: Maybe<Scalars['ID']['output']>;
  totalRating?: Maybe<Scalars['Float']['output']>;
  totalTime?: Maybe<Scalars['String']['output']>;
  totalViews?: Maybe<Scalars['Float']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  userId?: Maybe<MemberProfileForRecipe>;
};

export type RecipeCategory = {
  __typename?: 'RecipeCategory';
  _id: Scalars['ID']['output'];
  canonicalURL?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  icon?: Maybe<Scalars['String']['output']>;
  image?: Maybe<Scalars['String']['output']>;
  isPublished?: Maybe<Scalars['Boolean']['output']>;
  keywords?: Maybe<Array<Scalars['String']['output']>>;
  metaDesc?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  siteMap?: Maybe<Scalars['String']['output']>;
  slug?: Maybe<Scalars['String']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

export type RecipeComments = {
  __typename?: 'RecipeComments';
  comments: Array<Comment>;
  recipe?: Maybe<Recipe>;
};

export type RecipeVersion = {
  __typename?: 'RecipeVersion';
  _id?: Maybe<Scalars['ID']['output']>;
  calorie?: Maybe<CalorieInfo>;
  createdBy?: Maybe<MemberProfileForRecipe>;
  description?: Maybe<Scalars['String']['output']>;
  errorIngredients?: Maybe<Array<ErrorIngredient>>;
  gigl?: Maybe<GiGl>;
  ingredients?: Maybe<Array<IngredientData>>;
  postfixTitle?: Maybe<Scalars['String']['output']>;
  recipeId?: Maybe<Scalars['ID']['output']>;
  recipeInstructions?: Maybe<Array<Scalars['String']['output']>>;
  selectedImage?: Maybe<Scalars['String']['output']>;
  servingSize?: Maybe<Scalars['Float']['output']>;
};

export type RecipesWithPagination = {
  __typename?: 'RecipesWithPagination';
  recipes?: Maybe<Array<ProfileRecipe>>;
  totalRecipes: Scalars['Float']['output'];
};

export type RelatedSource = {
  __typename?: 'RelatedSource';
  source?: Maybe<Scalars['String']['output']>;
  sourceId?: Maybe<Scalars['String']['output']>;
  sourceNutrientName?: Maybe<Scalars['String']['output']>;
  units?: Maybe<Scalars['String']['output']>;
};

export type RemoveABlogCommentInput = {
  commentId: Scalars['String']['input'];
};

export type RemoveACollectionInput = {
  collectionId?: InputMaybe<Scalars['ID']['input']>;
  isSharedCollection?: InputMaybe<Scalars['Boolean']['input']>;
};

export type RemoveARecipeVersionInput = {
  isTurnedOn: Scalars['Boolean']['input'];
  recipeId: Scalars['String']['input'];
  versionId: Scalars['String']['input'];
};

export type RemoveCommentInput = {
  commentId: Scalars['ID']['input'];
  recipeId: Scalars['ID']['input'];
};

export type RemoveNote = {
  noteId: Scalars['ID']['input'];
  recipeId: Scalars['ID']['input'];
};

export type ReturnDailyGoal = {
  __typename?: 'ReturnDailyGoal';
  bmi?: Maybe<Scalars['Float']['output']>;
  calories?: Maybe<CalorieType>;
  goals?: Maybe<Scalars['String']['output']>;
  memberId: Scalars['ID']['output'];
};

export type ReturnPortion = {
  __typename?: 'ReturnPortion';
  default: Scalars['Boolean']['output'];
  gram: Scalars['Float']['output'];
  name: Scalars['String']['output'];
  quantity?: Maybe<Scalars['Float']['output']>;
};

export type ReturnRatingInfo = {
  __typename?: 'ReturnRatingInfo';
  averageRating: Scalars['Float']['output'];
  myRating: Scalars['Float']['output'];
  numberOfRating: Scalars['Float']['output'];
};

export type Role = {
  __typename?: 'Role';
  Admin?: Maybe<RoleType>;
  All?: Maybe<RoleType>;
  Blend?: Maybe<RoleType>;
  Dashboard?: Maybe<RoleType>;
  Shop?: Maybe<RoleType>;
  Space?: Maybe<RoleType>;
  Users?: Maybe<RoleType>;
  Wiki?: Maybe<RoleType>;
  _id: Scalars['ID']['output'];
  createdAt?: Maybe<Scalars['AWSDateTime']['output']>;
  roleName?: Maybe<Scalars['String']['output']>;
};

export type RoleType = {
  __typename?: 'RoleType';
  create: Scalars['Boolean']['output'];
  delete: Scalars['Boolean']['output'];
  edit: Scalars['Boolean']['output'];
  view: Scalars['Boolean']['output'];
};

export type SearchInScrappedRecipeFromUserInput = {
  isClient?: InputMaybe<Scalars['Boolean']['input']>;
  recipeIngredients?: InputMaybe<Array<Scalars['String']['input']>>;
  url?: InputMaybe<Scalars['String']['input']>;
};

export type SearchRecipesInput = {
  limit?: InputMaybe<Scalars['Float']['input']>;
  page?: InputMaybe<Scalars['Float']['input']>;
  searchTerm: Scalars['String']['input'];
};

export type SearchUserInput = {
  limit?: InputMaybe<Scalars['Float']['input']>;
  searchText: Scalars['String']['input'];
};

export type SelectedPortion = {
  __typename?: 'SelectedPortion';
  gram: Scalars['Float']['output'];
  name: Scalars['String']['output'];
  quantity: Scalars['Float']['output'];
};

export type ShareBy = {
  __typename?: 'ShareBy';
  _id?: Maybe<Scalars['ID']['output']>;
  displayName?: Maybe<Scalars['String']['output']>;
  email: Scalars['String']['output'];
  firstName?: Maybe<Scalars['String']['output']>;
  image?: Maybe<Scalars['String']['output']>;
  lastName?: Maybe<Scalars['String']['output']>;
};

export type ShareData = {
  recipeId: Scalars['ID']['input'];
  turnedOnVersions: Array<Scalars['String']['input']>;
  version: Scalars['String']['input'];
};

export type ShareNotification = {
  __typename?: 'ShareNotification';
  _id: Scalars['ID']['output'];
  createdAt: Scalars['AWSDateTime']['output'];
  image?: Maybe<Scalars['String']['output']>;
  shareData?: Maybe<MyShareData>;
  sharedBy?: Maybe<ShareBy>;
  type: Scalars['String']['output'];
};

export type ShareNotificationsWithCount = {
  __typename?: 'ShareNotificationsWithCount';
  shareNotifications: Array<ShareNotification>;
  totalNotification?: Maybe<Scalars['Float']['output']>;
};

export type ShareRecipe = {
  __typename?: 'ShareRecipe';
  _id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};

export type ShareTo = {
  canContribute: Scalars['Boolean']['input'];
  canShareWithOthers: Scalars['Boolean']['input'];
  shareToEmail: Scalars['String']['input'];
};

export type SharedWith = {
  __typename?: 'SharedWith';
  blendScore?: Maybe<Scalars['Float']['output']>;
  canInviteWithOthers?: Maybe<Scalars['Boolean']['output']>;
  memberId: Member;
};

export type ShowAllCollection = {
  __typename?: 'ShowAllCollection';
  _id?: Maybe<Scalars['ID']['output']>;
  canContribute?: Maybe<Scalars['Boolean']['output']>;
  canShareWithOther?: Maybe<Scalars['Boolean']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  image?: Maybe<Scalars['String']['output']>;
  isShared?: Maybe<Scalars['Boolean']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  personalizedName?: Maybe<Scalars['String']['output']>;
  recipes?: Maybe<Array<ProfileRecipe>>;
  sharedBy?: Maybe<Member>;
  slug?: Maybe<Scalars['String']['output']>;
};

export type SimpleCollection = {
  __typename?: 'SimpleCollection';
  _id: Scalars['ID']['output'];
  canContribute?: Maybe<Scalars['Boolean']['output']>;
  canShareWithOther?: Maybe<Scalars['Boolean']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  image?: Maybe<Scalars['String']['output']>;
  isShared?: Maybe<Scalars['Boolean']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  personalizedName?: Maybe<Scalars['String']['output']>;
  recipes?: Maybe<Array<Scalars['ID']['output']>>;
  sharedBy?: Maybe<Member>;
  slug?: Maybe<Scalars['String']['output']>;
};

export type SimpleEventTicket = {
  __typename?: 'SimpleEventTicket';
  _id: Scalars['String']['output'];
  meetups?: Maybe<Array<Scalars['String']['output']>>;
  name: Scalars['String']['output'];
  price?: Maybe<Scalars['Float']['output']>;
  quantity?: Maybe<Scalars['Float']['output']>;
  rooms?: Maybe<Array<Scalars['ID']['output']>>;
};

export type SimpleHealthData = {
  __typename?: 'SimpleHealthData';
  _id: Scalars['ID']['output'];
  aliases?: Maybe<Array<Scalars['String']['output']>>;
  category: Scalars['String']['output'];
  class?: Maybe<Scalars['String']['output']>;
  collections?: Maybe<Array<Scalars['ID']['output']>>;
  createdAt?: Maybe<Scalars['AWSDateTime']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  featuredImage?: Maybe<Scalars['String']['output']>;
  foodCount?: Maybe<Scalars['Float']['output']>;
  healthTopic: Scalars['String']['output'];
  imageCount?: Maybe<Scalars['Float']['output']>;
  images?: Maybe<Array<Scalars['String']['output']>>;
  isPublished?: Maybe<Scalars['Boolean']['output']>;
  nutrientCount?: Maybe<Scalars['Float']['output']>;
  source?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
};

export type SimpleRecipe = {
  __typename?: 'SimpleRecipe';
  _id: Scalars['ID']['output'];
  addedToCompare?: Maybe<Scalars['Boolean']['output']>;
  author?: Maybe<Array<Scalars['String']['output']>>;
  averageRating?: Maybe<Scalars['Float']['output']>;
  brand?: Maybe<Brand>;
  collections?: Maybe<Array<Scalars['ID']['output']>>;
  commentsCount?: Maybe<Scalars['Float']['output']>;
  cookTime?: Maybe<Scalars['String']['output']>;
  datePublished?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  discovery?: Maybe<Scalars['Boolean']['output']>;
  favicon?: Maybe<Scalars['String']['output']>;
  foodCategories?: Maybe<Array<Scalars['String']['output']>>;
  image?: Maybe<Array<ImageType>>;
  ingredients?: Maybe<Array<IngredientData>>;
  mainEntityOfPage?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  notes?: Maybe<Scalars['Float']['output']>;
  numberOfRating?: Maybe<Scalars['Float']['output']>;
  originalVersion?: Maybe<RecipeVersion>;
  prepTime?: Maybe<Scalars['String']['output']>;
  recipeBlendCategory?: Maybe<RecipeCategory>;
  recipeCuisines?: Maybe<Array<Scalars['String']['output']>>;
  recipeIngredients?: Maybe<Array<Scalars['String']['output']>>;
  recipeInstructions?: Maybe<Array<Scalars['String']['output']>>;
  recipeYield?: Maybe<Scalars['String']['output']>;
  scrappedByAdmin?: Maybe<Scalars['Boolean']['output']>;
  seoCanonicalURL?: Maybe<Scalars['String']['output']>;
  seoKeywords?: Maybe<Array<Scalars['String']['output']>>;
  seoMetaDescription?: Maybe<Scalars['String']['output']>;
  seoSiteMapPriority?: Maybe<Scalars['Float']['output']>;
  seoSlug?: Maybe<Scalars['String']['output']>;
  seoTitle?: Maybe<Scalars['String']['output']>;
  servingSize?: Maybe<Scalars['Float']['output']>;
  servings?: Maybe<Scalars['Float']['output']>;
  totalRating?: Maybe<Scalars['Float']['output']>;
  totalTime?: Maybe<Scalars['String']['output']>;
  totalViews?: Maybe<Scalars['Float']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  userCollections?: Maybe<Array<Scalars['ID']['output']>>;
  userId?: Maybe<MemberProfileForRecipe>;
  versionCount?: Maybe<Scalars['Float']['output']>;
};

export type SimpleSpaceArchive = {
  __typename?: 'SimpleSpaceArchive';
  _id: Scalars['ID']['output'];
  archiveName: Scalars['String']['output'];
  blogsCount: Scalars['Float']['output'];
  createdBy?: Maybe<Scalars['ID']['output']>;
  icon?: Maybe<Scalars['String']['output']>;
  spaceBlogs?: Maybe<Array<Scalars['ID']['output']>>;
  spaceId: Scalars['ID']['output'];
};

export type SimpleSpaceEvent = {
  __typename?: 'SimpleSpaceEvent';
  _id: Scalars['ID']['output'];
  createdAtDateType?: Maybe<Scalars['AWSDateTime']['output']>;
  createdAtStringType?: Maybe<Scalars['String']['output']>;
  createdBy?: Maybe<Scalars['ID']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  duration?: Maybe<Scalars['Float']['output']>;
  name: Scalars['String']['output'];
  spaceId?: Maybe<Scalars['ID']['output']>;
  tickets?: Maybe<Array<SimpleEventTicket>>;
};

export type SimpleSpaceRoom = {
  __typename?: 'SimpleSpaceRoom';
  _id: Scalars['ID']['output'];
  createdAt: Scalars['AWSDateTime']['output'];
  createdBy?: Maybe<Scalars['ID']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  isActive?: Maybe<Scalars['Boolean']['output']>;
  name: Scalars['String']['output'];
  spaceId: Scalars['ID']['output'];
  updatedAt: Scalars['AWSDateTime']['output'];
};

export type Space = {
  __typename?: 'Space';
  _id: Scalars['ID']['output'];
  createdAt: Scalars['AWSDateTime']['output'];
  createdAtDateType?: Maybe<Scalars['AWSDateTime']['output']>;
  createdAtStringType?: Maybe<Scalars['String']['output']>;
  createdBy?: Maybe<Admin>;
  description: Scalars['String']['output'];
  duration?: Maybe<Scalars['Float']['output']>;
  facilitators: Array<UserFacilitator>;
  guests: Array<GuestFacilitator>;
  isEnabledJoin?: Maybe<Scalars['Boolean']['output']>;
  isPublishedToDiscovery?: Maybe<Scalars['Boolean']['output']>;
  meetupSolutions: MeetupSolutions;
  members: Array<MemberFacilitator>;
  name: Scalars['String']['output'];
  slug: Scalars['String']['output'];
  spaceImage?: Maybe<ImageWithHash>;
  spaceType: SpaceType;
  tickets?: Maybe<Array<EventTicketType>>;
};

export type SpaceBlog = {
  __typename?: 'SpaceBlog';
  _id: Scalars['ID']['output'];
  author: Member;
  body?: Maybe<Scalars['String']['output']>;
  category?: Maybe<Scalars['String']['output']>;
  coverImage?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['AWSDateTime']['output'];
  description?: Maybe<Scalars['String']['output']>;
  isPublished?: Maybe<Scalars['Boolean']['output']>;
  keywords?: Maybe<Array<Scalars['String']['output']>>;
  mediaLength?: Maybe<Scalars['Float']['output']>;
  mediaUrl?: Maybe<Scalars['String']['output']>;
  slug: Scalars['String']['output'];
  spaceId: Space;
  title: Scalars['String']['output'];
  type?: Maybe<Scalars['String']['output']>;
  updatedAt: Scalars['AWSDateTime']['output'];
};

export type SpaceEvent = {
  __typename?: 'SpaceEvent';
  _id: Scalars['ID']['output'];
  createdAtDateType?: Maybe<Scalars['AWSDateTime']['output']>;
  createdAtStringType?: Maybe<Scalars['String']['output']>;
  createdBy?: Maybe<Scalars['ID']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  duration?: Maybe<Scalars['Float']['output']>;
  name: Scalars['String']['output'];
  spaceId?: Maybe<Scalars['ID']['output']>;
  tickets?: Maybe<Array<EventTicketType>>;
};

export type SpaceInvite = {
  __typename?: 'SpaceInvite';
  _id: Scalars['ID']['output'];
  createdAt: Scalars['AWSDateTime']['output'];
  createdBy?: Maybe<Scalars['ID']['output']>;
  inviteTo: Array<InviteToSpaceUser>;
  message?: Maybe<Scalars['String']['output']>;
  notFoundEmails?: Maybe<Array<Scalars['String']['output']>>;
  spaceRoomId: Scalars['ID']['output'];
  updatedAt: Scalars['AWSDateTime']['output'];
};

/**  Space Invite */
export type SpaceInviteInput = {
  createdBy?: InputMaybe<Scalars['ID']['input']>;
  inviteTo: Array<Scalars['String']['input']>;
  message?: InputMaybe<Scalars['String']['input']>;
  spaceRoomId: Scalars['ID']['input'];
};

export type SpaceRoom = {
  __typename?: 'SpaceRoom';
  _id: Scalars['ID']['output'];
  createdAt: Scalars['AWSDateTime']['output'];
  createdBy?: Maybe<Member>;
  description?: Maybe<Scalars['String']['output']>;
  isActive?: Maybe<Scalars['Boolean']['output']>;
  name: Scalars['String']['output'];
  spaceId: Scalars['ID']['output'];
  updatedAt: Scalars['AWSDateTime']['output'];
};

export enum SpaceType {
  Community = 'COMMUNITY',
  Event = 'EVENT',
  Provider = 'PROVIDER',
  Work = 'WORK'
}

export type TestGetIngredientsStatsInput = {
  currentDate: Scalars['String']['input'];
  ingredientId: Scalars['String']['input'];
  type?: InputMaybe<Scalars['String']['input']>;
};

export type TestGetNutrientsStatsInput = {
  currentDate: Scalars['String']['input'];
  nutrientId: Scalars['String']['input'];
  type?: InputMaybe<Scalars['String']['input']>;
};

export type Theme = {
  __typename?: 'Theme';
  _id: Scalars['ID']['output'];
  createdAt: Scalars['AWSDateTime']['output'];
  description?: Maybe<Scalars['String']['output']>;
  domain?: Maybe<Scalars['String']['output']>;
  link?: Maybe<Scalars['String']['output']>;
  style?: Maybe<Scalars['String']['output']>;
  themeName: Scalars['String']['output'];
  thumbnailImage?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['AWSDateTime']['output']>;
  viewPorts: Array<Scalars['String']['output']>;
};

export type TopIngredientData = {
  __typename?: 'TopIngredientData';
  _id: Scalars['ID']['output'];
  count?: Maybe<Scalars['Float']['output']>;
  featuredImage?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
};

export type UniqueNutrient = {
  __typename?: 'UniqueNutrient';
  _id?: Maybe<Scalars['ID']['output']>;
  category?: Maybe<Scalars['String']['output']>;
  mapTo?: Maybe<Scalars['ID']['output']>;
  max?: Maybe<Scalars['String']['output']>;
  min?: Maybe<Scalars['String']['output']>;
  nutrient?: Maybe<Scalars['String']['output']>;
  nutrientId?: Maybe<Scalars['String']['output']>;
  parentNutrient?: Maybe<UniqueNutrient>;
  publication_date?: Maybe<Scalars['String']['output']>;
  rank?: Maybe<Scalars['Float']['output']>;
  related_sources?: Maybe<Array<RelatedSource>>;
  unitName?: Maybe<Scalars['String']['output']>;
  units?: Maybe<Scalars['String']['output']>;
};

export type UserChallenge = {
  __typename?: 'UserChallenge';
  _id: Scalars['ID']['output'];
  canInviteWithOthers?: Maybe<Scalars['Boolean']['output']>;
  challengeName: Scalars['String']['output'];
  days: Scalars['Float']['output'];
  description: Scalars['String']['output'];
  endDateString: Scalars['String']['output'];
  hasCreatedByMe?: Maybe<Scalars['Boolean']['output']>;
  isActive?: Maybe<Scalars['Boolean']['output']>;
  memberId: Scalars['String']['output'];
  notification: Scalars['Boolean']['output'];
  startDateString: Scalars['String']['output'];
  startingDate?: Maybe<Scalars['String']['output']>;
};

export type UserFacilitator = {
  __typename?: 'UserFacilitator';
  email?: Maybe<Scalars['String']['output']>;
  invitedBy?: Maybe<Admin>;
  message: Scalars['String']['output'];
  userId?: Maybe<Member>;
};

export type UserNote = {
  __typename?: 'UserNote';
  _id: Scalars['ID']['output'];
  body: Scalars['String']['output'];
  createdAt: Scalars['AWSDateTime']['output'];
  recipeId: Scalars['ID']['output'];
  title: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['AWSDateTime']['output']>;
  userId: Scalars['ID']['output'];
};

export type UsersWithPagination = {
  __typename?: 'UsersWithPagination';
  total: Scalars['Float']['output'];
  users?: Maybe<Array<Member>>;
};

export type ValueUnit = {
  __typename?: 'ValueUnit';
  units?: Maybe<Scalars['String']['output']>;
  upperLimit?: Maybe<Scalars['Float']['output']>;
  value?: Maybe<Scalars['Float']['output']>;
  value2?: Maybe<Scalars['String']['output']>;
};

export type WidgetCollectionForClient = {
  __typename?: 'WidgetCollectionForClient';
  _id: Scalars['ID']['output'];
  banner?: Maybe<Scalars['String']['output']>;
  bannerLink?: Maybe<Scalars['String']['output']>;
  collectionData?: Maybe<AdminCollection>;
  data?: Maybe<DataType>;
  displayName?: Maybe<Scalars['String']['output']>;
  expiryDate?: Maybe<Scalars['String']['output']>;
  filter?: Maybe<FilterType>;
  icon?: Maybe<Scalars['String']['output']>;
  publishDate?: Maybe<Scalars['String']['output']>;
  showTabMenu?: Maybe<Scalars['Boolean']['output']>;
  slug?: Maybe<Scalars['String']['output']>;
  theme?: Maybe<Theme>;
};

export type WidgetForClient = {
  __typename?: 'WidgetForClient';
  _id: Scalars['ID']['output'];
  bannerId?: Maybe<Banner>;
  slug: Scalars['String']['output'];
  widgetCollections?: Maybe<Array<WidgetCollectionForClient>>;
  widgetName?: Maybe<Scalars['String']['output']>;
  widgetType?: Maybe<Scalars['String']['output']>;
};

export type WikiListWithPagination = {
  __typename?: 'WikiListWithPagination';
  total?: Maybe<Scalars['Float']['output']>;
  wikiList: Array<WikiList>;
};

export enum WikiType {
  Health = 'HEALTH',
  Ingredient = 'INGREDIENT',
  Nutrient = 'NUTRIENT'
}

export type InviteInfo = {
  __typename?: 'inviteInfo';
  challengeId: ChallengeInfo;
  invitedBy: Member;
};

export type Map = {
  __typename?: 'map';
  nutrientName?: Maybe<Scalars['String']['output']>;
  rank?: Maybe<Scalars['Float']['output']>;
  srcUniqueNutrientId?: Maybe<Scalars['ID']['output']>;
};

export type NutrientForScrapper = {
  __typename?: 'nutrientForScrapper';
  name?: Maybe<Scalars['String']['output']>;
  units?: Maybe<Scalars['String']['output']>;
  value?: Maybe<Scalars['Float']['output']>;
};

export type WikiList = {
  __typename?: 'wikiList';
  _id: Scalars['ID']['output'];
  author?: Maybe<Admin>;
  category?: Maybe<Scalars['String']['output']>;
  collections?: Maybe<Array<Scalars['ID']['output']>>;
  commentsCount?: Maybe<Scalars['Float']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  hasInCompare?: Maybe<Scalars['Boolean']['output']>;
  image?: Maybe<Scalars['String']['output']>;
  isPublished?: Maybe<Scalars['Boolean']['output']>;
  portions?: Maybe<Array<Portion>>;
  publishDate?: Maybe<Scalars['AWSDateTime']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  wikiDescription?: Maybe<Scalars['String']['output']>;
  wikiTitle?: Maybe<Scalars['String']['output']>;
};

export type CreateArchiveMutationVariables = Exact<{
  data: CreateNewSpaceArchive;
}>;


export type CreateArchiveMutation = { __typename?: 'Mutation', createNewSpaceArchive: { __typename?: 'SimpleSpaceArchive', _id: string } };

export type GetArchivesQueryVariables = Exact<{
  spaceId: Scalars['String']['input'];
}>;


export type GetArchivesQuery = { __typename?: 'Query', getAllSpaceArchives: Array<{ __typename?: 'SimpleSpaceArchive', _id: string, archiveName: string }> };

export type GetArchiveQueryVariables = Exact<{
  archiveId: Scalars['ID']['input'];
}>;


export type GetArchiveQuery = { __typename?: 'Query', getASpaceArchiveById: { __typename?: 'PopulatedSpaceArchive', archiveName: string, spaceBlogs?: Array<{ __typename?: 'SpaceBlog', _id: string, slug: string, title: string, body?: string | null, description?: string | null, author: { __typename?: 'Member', displayName?: string | null, image?: string | null } }> | null } };

export type SpaceBlogFragment = { __typename?: 'SpaceBlog', _id: string, slug: string, title: string, body?: string | null, description?: string | null, author: { __typename?: 'Member', displayName?: string | null, image?: string | null } };

export type CreateBlogMutationVariables = Exact<{
  space: Scalars['ID']['input'];
  archive: Scalars['ID']['input'];
  title: Scalars['String']['input'];
  body?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
}>;


export type CreateBlogMutation = { __typename?: 'Mutation', createNewSpaceBlog: { __typename?: 'SpaceBlog', _id: string, slug: string, title: string, body?: string | null, description?: string | null, author: { __typename?: 'Member', displayName?: string | null, image?: string | null } } };

export type EditBlogMutationVariables = Exact<{
  blog: Scalars['String']['input'];
  archive?: InputMaybe<Scalars['String']['input']>;
  data: CreateEditSpaceBlog;
}>;


export type EditBlogMutation = { __typename?: 'Mutation', editASpaceBlog: { __typename?: 'SpaceBlog', _id: string, slug: string, title: string, body?: string | null, description?: string | null, author: { __typename?: 'Member', displayName?: string | null, image?: string | null } } };

export type DeleteSpaceBlogMutationVariables = Exact<{
  id: Scalars['ID']['input'];
}>;


export type DeleteSpaceBlogMutation = { __typename?: 'Mutation', deleteSpaceBlog: string };

export type SpaceBlogsQueryVariables = Exact<{
  spaceId: Scalars['ID']['input'];
}>;


export type SpaceBlogsQuery = { __typename?: 'Query', getAllSpaceBlogs: Array<{ __typename?: 'SpaceBlog', _id: string, slug: string, title: string, body?: string | null, description?: string | null, author: { __typename?: 'Member', displayName?: string | null, image?: string | null } }> };

export type EventFragment = { __typename?: 'SimpleSpaceEvent', _id: string, name: string, description?: string | null, createdAtStringType?: string | null, duration?: number | null, tickets?: Array<{ __typename?: 'SimpleEventTicket', price?: number | null }> | null };

export type CreateEventMutationVariables = Exact<{
  data: CreateSpaceEvent;
}>;


export type CreateEventMutation = { __typename?: 'Mutation', createNewSpaceEvent: { __typename?: 'SimpleSpaceEvent', _id: string, name: string, description?: string | null, spaceId?: string | null, createdAtStringType?: string | null, createdAtDateType?: any | null, duration?: number | null, createdBy?: string | null, tickets?: Array<{ __typename?: 'SimpleEventTicket', _id: string, name: string }> | null } };

export type EventsQueryVariables = Exact<{ [key: string]: never; }>;


export type EventsQuery = { __typename?: 'Query', getAllSpaceEventSuggestions: Array<{ __typename?: 'SimpleSpaceEvent', _id: string, name: string, description?: string | null, createdAtStringType?: string | null, duration?: number | null, tickets?: Array<{ __typename?: 'SimpleEventTicket', price?: number | null }> | null }> };

export type SpaceEventsQueryVariables = Exact<{
  spaceId: Scalars['ID']['input'];
}>;


export type SpaceEventsQuery = { __typename?: 'Query', getAllSpaceEventsForASpace: Array<{ __typename?: 'SimpleSpaceEvent', _id: string, name: string, description?: string | null, createdAtStringType?: string | null, duration?: number | null, tickets?: Array<{ __typename?: 'SimpleEventTicket', price?: number | null }> | null }> };

export type GetAllMembersQueryVariables = Exact<{
  spaceId: Scalars['String']['input'];
  page: Scalars['Float']['input'];
}>;


export type GetAllMembersQuery = { __typename?: 'Query', getAllMembersOfASpace: { __typename?: 'UsersWithPagination', total: number, users?: Array<{ __typename?: 'Member', _id?: string | null, image?: string | null, firstName?: string | null, lastName?: string | null, email?: string | null, displayName?: string | null }> | null } };

export type RoomFragment = { __typename?: 'SpaceRoom', _id: string, name: string, description?: string | null };

export type GetAllRoomsQueryVariables = Exact<{
  spaceId: Scalars['ID']['input'];
}>;


export type GetAllRoomsQuery = { __typename?: 'Query', getAllSpaceRooms: Array<{ __typename?: 'SpaceRoom', _id: string, name: string, description?: string | null }> };

export type CreateRoomMutationVariables = Exact<{
  data: CreateNewSpaceRoom;
}>;


export type CreateRoomMutation = { __typename?: 'Mutation', createNewSpaceRoom: { __typename?: 'SimpleSpaceRoom', _id: string } };

export type InviteRoomMutationVariables = Exact<{
  data: SpaceInviteInput;
}>;


export type InviteRoomMutation = { __typename?: 'Mutation', createSpaceInvite: Array<{ __typename?: 'InviteToSpaceUser', hasAccepted?: boolean | null, user: { __typename?: 'MemberProfileForRecipe', _id: string, displayName?: string | null, image?: string | null, firstName?: string | null, lastName?: string | null, email?: string | null } }> };

export type GetRoomInvitesQueryVariables = Exact<{
  room: Scalars['ID']['input'];
}>;


export type GetRoomInvitesQuery = { __typename?: 'Query', getSpaceInviteInfo: { __typename?: 'SpaceInvite', _id: string, inviteTo: Array<{ __typename?: 'InviteToSpaceUser', hasAccepted?: boolean | null, user: { __typename?: 'MemberProfileForRecipe', _id: string, displayName?: string | null, image?: string | null, firstName?: string | null, lastName?: string | null, email?: string | null } }> } };

export type SpaceFragment = { __typename?: 'Space', _id: string, name: string, isEnabledJoin?: boolean | null, isPublishedToDiscovery?: boolean | null, members: Array<{ __typename?: 'MemberFacilitator', email?: string | null }>, facilitators: Array<{ __typename?: 'UserFacilitator', email?: string | null }>, spaceImage?: { __typename?: 'ImageWithHash', hash?: string | null, url?: string | null } | null };

export type SpaceQueryVariables = Exact<{
  spaceId: Scalars['ID']['input'];
}>;


export type SpaceQuery = { __typename?: 'Query', getSpaceById: { __typename?: 'Space', _id: string, name: string, isEnabledJoin?: boolean | null, isPublishedToDiscovery?: boolean | null, members: Array<{ __typename?: 'MemberFacilitator', email?: string | null }>, facilitators: Array<{ __typename?: 'UserFacilitator', email?: string | null }>, spaceImage?: { __typename?: 'ImageWithHash', hash?: string | null, url?: string | null } | null } };

export type EditSpaceMutationVariables = Exact<{
  data: EditSpace;
}>;


export type EditSpaceMutation = { __typename?: 'Mutation', editASpace: { __typename?: 'Space', _id: string, name: string, isEnabledJoin?: boolean | null, isPublishedToDiscovery?: boolean | null, members: Array<{ __typename?: 'MemberFacilitator', email?: string | null }>, facilitators: Array<{ __typename?: 'UserFacilitator', email?: string | null }>, spaceImage?: { __typename?: 'ImageWithHash', hash?: string | null, url?: string | null } | null } };

export type GetAllSpacesQueryVariables = Exact<{ [key: string]: never; }>;


export type GetAllSpacesQuery = { __typename?: 'Query', getAllSpaces: Array<{ __typename?: 'Space', _id: string, name: string, isEnabledJoin?: boolean | null, isPublishedToDiscovery?: boolean | null, members: Array<{ __typename?: 'MemberFacilitator', email?: string | null }>, facilitators: Array<{ __typename?: 'UserFacilitator', email?: string | null }>, spaceImage?: { __typename?: 'ImageWithHash', hash?: string | null, url?: string | null } | null }> };

export type GetMySpacesQueryVariables = Exact<{ [key: string]: never; }>;


export type GetMySpacesQuery = { __typename?: 'Query', getMySpaces: Array<{ __typename?: 'Space', _id: string, name: string, isEnabledJoin?: boolean | null, isPublishedToDiscovery?: boolean | null, members: Array<{ __typename?: 'MemberFacilitator', email?: string | null }>, facilitators: Array<{ __typename?: 'UserFacilitator', email?: string | null }>, spaceImage?: { __typename?: 'ImageWithHash', hash?: string | null, url?: string | null } | null }> };

export type JoinSpaceMutationVariables = Exact<{
  spaceId: Scalars['ID']['input'];
}>;


export type JoinSpaceMutation = { __typename?: 'Mutation', joinASpace: string };

export type GetSpaceEmbedQueryVariables = Exact<{
  spaceId: Scalars['ID']['input'];
}>;


export type GetSpaceEmbedQuery = { __typename?: 'Query', getSpaceById: { __typename?: 'Space', _id: string, name: string } };

export const SpaceBlogFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SpaceBlog"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SpaceBlog"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"image"}}]}}]}}]} as unknown as DocumentNode<SpaceBlogFragment, unknown>;
export const EventFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"Event"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SimpleSpaceEvent"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"createdAtStringType"}},{"kind":"Field","name":{"kind":"Name","value":"tickets"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"price"}}]}},{"kind":"Field","name":{"kind":"Name","value":"duration"}}]}}]} as unknown as DocumentNode<EventFragment, unknown>;
export const RoomFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"Room"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SpaceRoom"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}}]} as unknown as DocumentNode<RoomFragment, unknown>;
export const SpaceFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"Space"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Space"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"members"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"email"}}]}},{"kind":"Field","name":{"kind":"Name","value":"facilitators"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"email"}}]}},{"kind":"Field","name":{"kind":"Name","value":"spaceImage"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"hash"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"isEnabledJoin"}},{"kind":"Field","name":{"kind":"Name","value":"isPublishedToDiscovery"}}]}}]} as unknown as DocumentNode<SpaceFragment, unknown>;
export const CreateArchiveDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateArchive"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreateNewSpaceArchive"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createNewSpaceArchive"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}}]}}]}}]} as unknown as DocumentNode<CreateArchiveMutation, CreateArchiveMutationVariables>;
export const GetArchivesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetArchives"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"spaceId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getAllSpaceArchives"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"spaceId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"spaceId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"archiveName"}}]}}]}}]} as unknown as DocumentNode<GetArchivesQuery, GetArchivesQueryVariables>;
export const GetArchiveDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetArchive"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"archiveId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getASpaceArchiveById"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"spaceArchiveId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"archiveId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"archiveName"}},{"kind":"Field","name":{"kind":"Name","value":"spaceBlogs"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"SpaceBlog"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SpaceBlog"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SpaceBlog"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"image"}}]}}]}}]} as unknown as DocumentNode<GetArchiveQuery, GetArchiveQueryVariables>;
export const CreateBlogDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateBlog"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"space"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"archive"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"title"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"body"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"description"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createNewSpaceBlog"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"spaceId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"space"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"title"},"value":{"kind":"Variable","name":{"kind":"Name","value":"title"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"body"},"value":{"kind":"Variable","name":{"kind":"Name","value":"body"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"description"},"value":{"kind":"Variable","name":{"kind":"Name","value":"description"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"archiveId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"archive"}}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"SpaceBlog"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SpaceBlog"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SpaceBlog"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"image"}}]}}]}}]} as unknown as DocumentNode<CreateBlogMutation, CreateBlogMutationVariables>;
export const EditBlogDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"EditBlog"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"blog"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"archive"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreateEditSpaceBlog"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"editASpaceBlog"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"editId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"blog"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"archiveId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"archive"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"editableObject"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"SpaceBlog"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SpaceBlog"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SpaceBlog"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"image"}}]}}]}}]} as unknown as DocumentNode<EditBlogMutation, EditBlogMutationVariables>;
export const DeleteSpaceBlogDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"DeleteSpaceBlog"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"deleteSpaceBlog"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"spaceBlogId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}]}]}}]} as unknown as DocumentNode<DeleteSpaceBlogMutation, DeleteSpaceBlogMutationVariables>;
export const SpaceBlogsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"SpaceBlogs"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"spaceId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getAllSpaceBlogs"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"spaceId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"spaceId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"SpaceBlog"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"SpaceBlog"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SpaceBlog"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"body"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"author"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"image"}}]}}]}}]} as unknown as DocumentNode<SpaceBlogsQuery, SpaceBlogsQueryVariables>;
export const CreateEventDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateEvent"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreateSpaceEvent"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createNewSpaceEvent"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"spaceId"}},{"kind":"Field","name":{"kind":"Name","value":"createdAtStringType"}},{"kind":"Field","name":{"kind":"Name","value":"createdAtDateType"}},{"kind":"Field","name":{"kind":"Name","value":"duration"}},{"kind":"Field","name":{"kind":"Name","value":"tickets"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}},{"kind":"Field","name":{"kind":"Name","value":"createdBy"}}]}}]}}]} as unknown as DocumentNode<CreateEventMutation, CreateEventMutationVariables>;
export const EventsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Events"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getAllSpaceEventSuggestions"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Event"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"Event"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SimpleSpaceEvent"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"createdAtStringType"}},{"kind":"Field","name":{"kind":"Name","value":"tickets"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"price"}}]}},{"kind":"Field","name":{"kind":"Name","value":"duration"}}]}}]} as unknown as DocumentNode<EventsQuery, EventsQueryVariables>;
export const SpaceEventsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"SpaceEvents"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"spaceId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getAllSpaceEventsForASpace"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"spaceId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"spaceId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Event"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"Event"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SimpleSpaceEvent"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"createdAtStringType"}},{"kind":"Field","name":{"kind":"Name","value":"tickets"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"price"}}]}},{"kind":"Field","name":{"kind":"Name","value":"duration"}}]}}]} as unknown as DocumentNode<SpaceEventsQuery, SpaceEventsQueryVariables>;
export const GetAllMembersDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetAllMembers"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"spaceId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"page"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Float"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getAllMembersOfASpace"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"spaceId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"spaceId"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"page"},"value":{"kind":"Variable","name":{"kind":"Name","value":"page"}}},{"kind":"ObjectField","name":{"kind":"Name","value":"limit"},"value":{"kind":"IntValue","value":"5"}}]}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"users"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"image"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"email"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}}]}},{"kind":"Field","name":{"kind":"Name","value":"total"}}]}}]}}]} as unknown as DocumentNode<GetAllMembersQuery, GetAllMembersQueryVariables>;
export const GetAllRoomsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetAllRooms"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"spaceId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getAllSpaceRooms"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"spaceId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"spaceId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"description"}}]}}]}}]} as unknown as DocumentNode<GetAllRoomsQuery, GetAllRoomsQueryVariables>;
export const CreateRoomDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"CreateRoom"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"CreateNewSpaceRoom"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createNewSpaceRoom"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}}]}}]}}]} as unknown as DocumentNode<CreateRoomMutation, CreateRoomMutationVariables>;
export const InviteRoomDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"InviteRoom"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SpaceInviteInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"createSpaceInvite"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"image"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"email"}}]}},{"kind":"Field","name":{"kind":"Name","value":"hasAccepted"}}]}}]}}]} as unknown as DocumentNode<InviteRoomMutation, InviteRoomMutationVariables>;
export const GetRoomInvitesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetRoomInvites"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"room"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getSpaceInviteInfo"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"spaceRoomId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"room"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"inviteTo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"user"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"displayName"}},{"kind":"Field","name":{"kind":"Name","value":"image"}},{"kind":"Field","name":{"kind":"Name","value":"firstName"}},{"kind":"Field","name":{"kind":"Name","value":"lastName"}},{"kind":"Field","name":{"kind":"Name","value":"email"}}]}},{"kind":"Field","name":{"kind":"Name","value":"hasAccepted"}}]}},{"kind":"Field","name":{"kind":"Name","value":"_id"}}]}}]}}]} as unknown as DocumentNode<GetRoomInvitesQuery, GetRoomInvitesQueryVariables>;
export const SpaceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Space"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"spaceId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getSpaceById"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"spaceId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"spaceId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Space"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"Space"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Space"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"members"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"email"}}]}},{"kind":"Field","name":{"kind":"Name","value":"facilitators"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"email"}}]}},{"kind":"Field","name":{"kind":"Name","value":"spaceImage"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"hash"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"isEnabledJoin"}},{"kind":"Field","name":{"kind":"Name","value":"isPublishedToDiscovery"}}]}}]} as unknown as DocumentNode<SpaceQuery, SpaceQueryVariables>;
export const EditSpaceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"EditSpace"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"EditSpace"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"editASpace"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Space"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"Space"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Space"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"members"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"email"}}]}},{"kind":"Field","name":{"kind":"Name","value":"facilitators"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"email"}}]}},{"kind":"Field","name":{"kind":"Name","value":"spaceImage"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"hash"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"isEnabledJoin"}},{"kind":"Field","name":{"kind":"Name","value":"isPublishedToDiscovery"}}]}}]} as unknown as DocumentNode<EditSpaceMutation, EditSpaceMutationVariables>;
export const GetAllSpacesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetAllSpaces"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getAllSpaces"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Space"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"Space"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Space"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"members"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"email"}}]}},{"kind":"Field","name":{"kind":"Name","value":"facilitators"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"email"}}]}},{"kind":"Field","name":{"kind":"Name","value":"spaceImage"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"hash"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"isEnabledJoin"}},{"kind":"Field","name":{"kind":"Name","value":"isPublishedToDiscovery"}}]}}]} as unknown as DocumentNode<GetAllSpacesQuery, GetAllSpacesQueryVariables>;
export const GetMySpacesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetMySpaces"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getMySpaces"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"Space"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"Space"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Space"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"members"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"email"}}]}},{"kind":"Field","name":{"kind":"Name","value":"facilitators"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"email"}}]}},{"kind":"Field","name":{"kind":"Name","value":"spaceImage"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"hash"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"isEnabledJoin"}},{"kind":"Field","name":{"kind":"Name","value":"isPublishedToDiscovery"}}]}}]} as unknown as DocumentNode<GetMySpacesQuery, GetMySpacesQueryVariables>;
export const JoinSpaceDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"JoinSpace"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"spaceId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"joinASpace"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"ObjectValue","fields":[{"kind":"ObjectField","name":{"kind":"Name","value":"spaceId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"spaceId"}}}]}}]}]}}]} as unknown as DocumentNode<JoinSpaceMutation, JoinSpaceMutationVariables>;
export const GetSpaceEmbedDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetSpaceEmbed"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"spaceId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"getSpaceById"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"spaceId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"spaceId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"_id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}}]} as unknown as DocumentNode<GetSpaceEmbedQuery, GetSpaceEmbedQueryVariables>;