"use client";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceThread from "@atomic/organism/Threads/Space/SpaceThread.component";
import Mentions from "@atomic/pages/mentions/page";
import { faSearch } from "@fortawesome/pro-light-svg-icons";
import useNavigation from "hooks/useNavigation";
import { useRouter } from "next/navigation";
import { use, useCallback } from "react";
import { EMPTY_PARAMS_PROMISE, EMPTY_SEARCH_PARAMS_PROMISE } from "utils/emptyParamsPromise";
import routes from "routes";
import styles from "./page.module.scss";
const MentionsPage = (props: AppPageProps) => {
  const params = use(props.params ?? EMPTY_PARAMS_PROMISE);
  const searchParams = use(props.searchParams ?? EMPTY_SEARCH_PARAMS_PROMISE);
  const pointer = searchParams["pointer"];
  const router = useRouter();
  const navigation = useNavigation();

  const queryParamsObject =
    typeof searchParams === "object" && searchParams !== null
      ? Object.fromEntries(
          Object.entries(searchParams).map(([k, v]) => [
            k,
            Array.isArray(v) ? v[0] : v,
          ]),
        )
      : {};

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
