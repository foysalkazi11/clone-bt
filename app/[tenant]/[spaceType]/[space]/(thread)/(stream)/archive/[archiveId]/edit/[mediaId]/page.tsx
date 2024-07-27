"use client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Options from "@atomic/molecules/Options.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faTimes } from "@fortawesome/pro-light-svg-icons";
import useNavigation from "hooks/useNavigation";
import { useRouter } from "next/navigation";
import React from "react";

const ContentEdit = ({ params, searchParams }: PageProps) => {
  const router = useRouter();
  const { archiveId, mediaId } = params;
  const { toSpace } = useNavigation();
  return (
    <div>
      <Actionbar title="Edit Info">
        <IconButton
          variant="outline"
          icon={faTimes}
          onClick={() =>
            router.push(
              `${toSpace({ page: "archive", extension: [archiveId, "details", mediaId] })}`,
            )
          }
        />
      </Actionbar>
    </div>
  );
};

export default ContentEdit;
