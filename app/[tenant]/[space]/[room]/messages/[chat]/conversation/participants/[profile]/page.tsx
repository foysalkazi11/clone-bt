"use client";
import ProfileFeed from "@atomic/pages/participants/details";
import useNavigation from "hooks/useNavigation";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import React, { use } from "react";
import routes from "routes";
// interface PageProps {
//   params: {
//     profile: string; // Ensure this matches your route structure
//     space: string;
//     room: string;
//     chat: string; // Include chat if needed
//   };
// }
const ParticipantDetails = (props: AppPageProps) => {
  const params = useParams();
  const router = useRouter();
  const navigation = useNavigation();
  const searchParams = useSearchParams();
  const chatId = params?.chat || searchParams.get("chatId");
  const onBack = () => {
    let route = navigation.toSpace({
      page: routes.library.messages,
      extension: [
        chatId as string,
        "conversation",
        routes.library.participants,
      ],
    });
    router.push(route);
  };
  const resolvedParams = props?.params != null ? use(props.params) : undefined;
  return (
    <ProfileFeed
      params={resolvedParams}
      actionBarProps={{ onCustomBack: onBack }}
    />
  );
};

export default ParticipantDetails;
