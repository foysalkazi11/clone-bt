import { GET_CONTENTS } from "@graphql/contents.graphql";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";
import React from "react";
import ContentList from "@atomic/templates/contents/ContentList.component";
import { useQuery } from "@apollo/client";

import styles from "./Contents.module.scss";

const Contents = () => {
  const { data, loading, fetchMore } = useQuery(GET_CONTENTS, {
    variables: {
      limit: 10,
      space: "home",
      room: "",
      searchTerm: "",
      nextToken: null,
    },
  });

  const onFetchMore = () => {
    if (loading || !data) return;
    const hasMoreData = data.listUserFileBundle.nextToken !== "";
    if (data.listUserFileBundle && hasMoreData) {
      fetchMore({
        variables: {
          nextToken: data.listUserFileBundle.nextToken,
        },
      });
    }
  };
  const observer = useIntersectionObserver(onFetchMore);
  return (
    <div className={styles.contents}>
      <ContentList
        loading={loading}
        observer={observer}
        contents={data?.listUserFileBundle.mediaData ?? []}
        contentFrom="pageContent"
      />
    </div>
  );
};

export default Contents;
