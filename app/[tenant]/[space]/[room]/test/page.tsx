"use client";

import AvatarGrid from "@atomic/atoms/Avatar/AvatarGrid.component";
import { ChatFragment } from "@type/graphql";
import React from "react";

const AvatarTest = () => {
  return (
    <div className="mt-50 ml-50">
      <AvatarGrid size={50} participants={USERLIST} placement="left" />
    </div>
  );
};

const USERLIST: ChatFragment["userList"] = [
  {
    _id: "66e91c04ce7f1072e9884c8c",
    displayName: "Wahid",
    email: "wahidhauqee@gmail.com",
    __typename: "UserProfile",
  },
  {
    _id: "66ea3f0f0461c0482b957ea1",
    displayName: "braun.gabriel",
    email: "braun.gabriel@gmail.com",
    __typename: "UserProfile",
  },
  {
    _id: "66eabed2b0ae701534a3a4b1",
    displayName: "Abir Azim Badhon Badhon",
    email: "azim35-1713@diu.edu.bd",
    __typename: "UserProfile",
  },
  {
    _id: "66e929795462c773c390065e",
    displayName: "Faysal Kazi",
    email: "azim35-1713@diu.edu.bd",
    __typename: "UserProfile",
  },
  {
    _id: "66e91c04ce7f1072e9884c8c",
    displayName: "Wahid",
    email: "wahidhauqee@gmail.com",
    __typename: "UserProfile",
  },
  {
    _id: "66ea3f0f0461c0482b957ea1",
    displayName: "braun.gabriel",
    email: "braun.gabriel@gmail.com",
    __typename: "UserProfile",
  },
  {
    _id: "66eabed2b0ae701534a3a4b1",
    displayName: "Abir Azim Badhon Badhon",
    email: "azim35-1713@diu.edu.bd",
    __typename: "UserProfile",
  },
  {
    _id: "66e929795462c773c390065e",
    displayName: "Faysal Kazi",
    email: "azim35-1713@diu.edu.bd",
    __typename: "UserProfile",
  },
];

export default AvatarTest;
