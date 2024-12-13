"use client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceThread from "@atomic/organism/Threads/Space/SpaceThread.component";
import Mentions from "@atomic/pages/mentions/page";
import { faSearch } from "@fortawesome/pro-light-svg-icons";
import useNavigation from "hooks/useNavigation";
import { useRouter } from "next/navigation";
import { useCallback } from "react";
import routes from "routes";
import styles from "./page.module.scss";
const MentionsPage = ({ params, searchParams }: PageProps) => {
  const pointer = searchParams["pointer"];
  const router = useRouter();
  const navigation = useNavigation();
  // Convert URLSearchParams to a plain object

  const queryParamsObject = Object.fromEntries(
    new URLSearchParams(searchParams).entries(),
  );

  const mirrorRoute = useCallback(() => {
    router.push(
      navigation.toSpace(
        {
          page: routes.library.meetups,
          extension: [params?.meetup as string, "mentions"],
          // queryParams: {
          //   ...queryParamsObject,
          // },
        },
        // isRoom,
        // isMeetup,
      ),
    );
  }, [router, navigation, params?.meetup]);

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
