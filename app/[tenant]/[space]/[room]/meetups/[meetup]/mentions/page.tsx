"use client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceThread from "@atomic/organism/Threads/Space/SpaceThread.component";
import Mentions from "@atomic/pages/mentions/page";
import { faSearch } from "@fortawesome/pro-light-svg-icons";
import { useRouter } from "next/navigation";
const MentionsPage = ({ params, searchParams }: PageProps) => {
  const pointer = searchParams["pointer"];
  const router = useRouter();

  return (
    <div style={{ position: "relative" }}>
      <Actionbar
        title="Mentions"
        onCustomBack={pointer ? () => router.back() : null}
        style={{
          position: "sticky",
          top: 0,
          left: 0,
          zIndex: 101,
          background: "var(--background-light)",
          // paddingBottom: "var(--header)",
        }}
      >
        <IconButton variant="outline" icon={faSearch} />
      </Actionbar>
      {pointer ? (
        <SpaceThread showThreadHeader={false} />
      ) : (
        <Mentions showTopBar={false} />
      )}
    </div>
  );
};

export default MentionsPage;
