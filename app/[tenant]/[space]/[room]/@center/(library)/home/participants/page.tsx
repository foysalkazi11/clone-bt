"use client";
import ParticipantsPage from "@atomic/pages/participants";
import { faClose, faUserCircle } from "@fortawesome/pro-light-svg-icons";
import useNavigation from "hooks/useNavigation";
import { useRouter } from "next/navigation";
import React from "react";
import routes from "routes";

const ParticipantsHub = () => {
  const router = useRouter();
  const navigate = useNavigation();
  return (
    <ParticipantsPage
      icon={faUserCircle}
      actionBarProps={{
        backIconProps: {
          icon: faClose,
          variant: "outline",
          iconColor: undefined,
          onClick: () => {
            router.push(
              navigate.toSpace({
                page: routes.library.stream,
                keepContext: true,
              }),
            );
          },
        },
        onCustomBack: () => {
          router.push(
            navigate.toSpace({
              page: routes.library.stream,
              keepContext: true,
            }),
          );
        },
      }}
    />
  );
};

export default ParticipantsHub;
