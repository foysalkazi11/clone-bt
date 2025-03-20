"use client";
import ProfileFeed from "@atomic/pages/participants/details";
import useNavigation from "hooks/useNavigation";
import { useParams, useRouter } from "next/navigation";
import React from "react";
import routes from "routes";

const ParticipantDetails = (props: PageProps) => {
  const params = useParams();
  const router = useRouter();
  const navigation = useNavigation();
  const onCustomBack = () => {
    let route = navigation.toSpace({
      page: routes.library.participants,
      keepContext: true,
    });
    router.push(route);
  };
  return (
    <ProfileFeed params={props?.params} actionBarProps={{ onCustomBack }} />
  );
};

export default ParticipantDetails;
