import { RoleType } from "@type/graphql";

export const USER_TYPE = [
  {
    id: "Admin",
    value: RoleType.Admin,
  },
  {
    id: "Organizer",
    value: RoleType.Organizer,
  },
  {
    id: "User",
    value: RoleType.User,
  },
];
const USERS = [
  {
    _id: "61ed7f01ef5676642dfbe96d",
    displayName: "Wahid",
    email: "wahidhoquee@gmail.com",
    __typename: "Member",
  },
  {
    _id: "6294a347d647a144cb217d9a",
    displayName: "WahidHauqee",
    email: "wahidhauqee@gmail.com",
    __typename: "Member",
  },
  {
    _id: "65253541d502c3235247407e",
    displayName: "Julfiq",
    email: "jalyqa@finews.biz",
    __typename: "Member",
  },
  {
    _id: "6527bba6cd8816f57ca1df59",
    displayName: "darocow488",
    email: "darocow488@locawin.com",
    __typename: "Member",
  },
  {
    _id: "6527d5a5cd8816f57ca20aae",
    displayName: "myxuhaqa",
    email: "myxuhaqa@finews.biz",
    __typename: "Member",
  },
];

export default USERS;
