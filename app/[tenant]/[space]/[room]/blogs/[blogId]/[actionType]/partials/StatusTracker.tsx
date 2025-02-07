import React, { useMemo } from "react";
import styles from "./StatusTracker.module.scss";
import { BlogApproveStatusEnum, SpaceBlogAccessQuery } from "@type/graphql";
import { format, parseISO } from "date-fns";

type ApproveStatus = SpaceBlogAccessQuery["getASpaceBlogById"]["approveStatus"];
interface Status {
  label: string;
  active: boolean;
  completed: boolean;
  date: string | null;
}

function getDate(date: string) {
  const formattedDate = format(parseISO(date), "MM.dd.yy");
  return formattedDate;
}

const StatusTracker = (props: ApproveStatus & { onPublish: () => void }) => {
  const { approvedAt, currentStatus, publishedAt, submittedAt, onPublish } =
    props;

  const status: Status[] = useMemo(() => {
    if (!props) return [];
    console.log(props);
    return [
      {
        label: "Submitted",
        active: !Boolean(approvedAt) && !Boolean(publishedAt),
        completed: currentStatus === BlogApproveStatusEnum.Submitted,
        date: submittedAt ? getDate(submittedAt) : null,
      },
      {
        label: "Approved",
        active:
          !Boolean(publishedAt) &&
          currentStatus !== BlogApproveStatusEnum.Published,
        completed: currentStatus === BlogApproveStatusEnum.Approved,
        date: approvedAt ? getDate(approvedAt) : null,
      },
      {
        label: "Published",
        active: currentStatus === BlogApproveStatusEnum.Published,
        completed: currentStatus === BlogApproveStatusEnum.Published,
        date: publishedAt ? getDate(publishedAt) : null,
      },
    ];
  }, [approvedAt, currentStatus, props, publishedAt, submittedAt]);
  console.log(status);
  return (
    <div className={styles.timeline}>
      <div className={styles["status-tracker"]}>
        {status.map((progress) => (
          <div key={progress.label} className={styles["status-tracker__item"]}>
            <div
              className={`${styles["status-tracker__circle"]} ${progress.completed ? styles["status-tracker__circle--completed"] : ""} ${progress.active ? styles["status-tracker__circle--current"] : ""}`}
            >
              {progress.label}
            </div>
            <div className={styles["status-tracker__date"]}>
              {progress.date}&nbsp;
            </div>
          </div>
        ))}
      </div>
      <button onClick={onPublish}>{currentStatus ? "Status" : "Submit"}</button>
    </div>
  );
};

export default StatusTracker;
