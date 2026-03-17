"use client";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceThread from "@atomic/organism/Threads/Space/SpaceThread.component";
import Mentions from "@atomic/pages/mentions/page";
import { faSearch } from "@fortawesome/pro-light-svg-icons";
import useNavigation from "hooks/useNavigation";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import routes from "routes";
import styles from "./page.module.scss";
const MentionsPage = () => {
  const { meetup } = useParams() as { meetup: string };
  const searchParams = useSearchParams();
  const pointer = searchParams.get("pointer");
  const router = useRouter();
  const navigation = useNavigation();

  const mirrorRoute = useCallback(() => {
    router.push(
      navigation.toSpace(
        {
          page: routes.library.meetups,
          extension: [meetup, "mentions"],
          // queryParams: {
          //   ...queryParamsObject,
          // },
        },
        // isRoom,
        // isMeetup,
      ),
    );
  }, [router, navigation, meetup]);

  return (
    <>
      <Actionbar title="Mentions" onCustomBack={pointer ? mirrorRoute : null}>
        <IconButton variant="outline" icon={faSearch} />
      </Actionbar>
      <div className={styles.messagePanelContainer}>
        {pointer ? (
          <SpaceThread showBanner={false} showThreadHeader={false} />
        ) : (
          <Mentions showTopBar={false} />
        )}
      </div>
    </>
  );
};

export default MentionsPage;
