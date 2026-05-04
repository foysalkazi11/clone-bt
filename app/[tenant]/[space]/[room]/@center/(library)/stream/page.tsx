"use client";

import ThreadHeader from "@atomic/organism/Threads/partials/Header.component";
import SpaceThread from "@atomic/organism/Threads/Space/SpaceThread.component";
import React from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import Categories from "@atomic/organism/Threads/partials/Categories.component";
import Contents from "@atomic/organism/Threads/partials/Contents.component";
import { useFitContext } from "context/Fit.context";
import { HubMessageFilterTypeEnum } from "@type/graphql";
import styles from "./page.module.scss";

type HubTab = "activity" | "discussion";

const Stream = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { channelsEnabled } = useFitContext();
  const searchParams = useSearchParams();
  const type = searchParams.get(SearchParams.MESSAGE_TYPE) || "";

  const activeFilter = type.toUpperCase();
  const activeTab: HubTab =
    activeFilter === HubMessageFilterTypeEnum.Comments ? "discussion" : "activity";

  const setTab = (tab: HubTab) => {
    const params = new URLSearchParams();
    if (tab === "discussion") {
      params.set(SearchParams.MESSAGE_TYPE, HubMessageFilterTypeEnum.Comments);
    }
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  };

  return (
    <div className={styles.container}>
      <ThreadHeader memberName="Stream" />
      {/* Work spaces use filter categories; channel-enabled spaces use Activity/Discussion tabs */}
      {!channelsEnabled && <Categories />}
      {channelsEnabled && (
        <div className={styles.tabs} role="tablist">
          <button
            role="tab"
            aria-selected={activeTab === "activity"}
            className={`${styles.tab} ${activeTab === "activity" ? styles["tab--active"] : ""}`}
            onClick={() => setTab("activity")}
          >
            Activity Feed
          </button>
          <button
            role="tab"
            aria-selected={activeTab === "discussion"}
            className={`${styles.tab} ${activeTab === "discussion" ? styles["tab--active"] : ""}`}
            onClick={() => setTab("discussion")}
          >
            Discussion
          </button>
        </div>
      )}
      <div className={styles.feedWrapper}>
        {type === "CONTENTS" ? <Contents /> : <SpaceThread />}
      </div>
    </div>
  );
};

export default Stream;
