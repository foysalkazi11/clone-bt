"use client";
import ProfileFeed from "@atomic/pages/participants/details";
import useNavigation from "hooks/useNavigation";
import { useParams, useRouter } from "next/navigation";
import React, { use } from "react";
import routes from "routes";
import { EMPTY_PARAMS_PROMISE } from "utils/emptyParamsPromise";

const ParticipantDetails = (props: AppPageProps) => {
  const params = use(props?.params ?? EMPTY_PARAMS_PROMISE) as { profile: string; space: string; room: string };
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
    <ProfileFeed params={params} actionBarProps={{ onCustomBack }} />
  );
};

export default ParticipantDetails;
