"use client";
import ProfileFeed from "@atomic/pages/participants/details";
import useNavigation from "hooks/useNavigation";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import React from "react";
import routes from "routes";
// interface PageProps {
//   params: {
//     profile: string; // Ensure this matches your route structure
//     space: string;
//     room: string;
//     chat: string; // Include chat if needed
//   };
// }
const ParticipantDetails = () => {
  const params = useParams() as Params;
  const router = useRouter();
  const navigation = useNavigation();
  const searchParams = useSearchParams();
  const chatId = params?.chat || searchParams.get("chatId");
  const onBack = () => {
    const route = navigation.toSpace({
      page: routes.library.messages,
      extension: [
        chatId as string,
        "conversation",
        routes.library.participants,
      ],
    });
    router.push(route);
  };
  return (
    <ProfileFeed
      params={params}
      actionBarProps={{ onCustomBack: onBack }}
    />
  );
};

export default ParticipantDetails;
