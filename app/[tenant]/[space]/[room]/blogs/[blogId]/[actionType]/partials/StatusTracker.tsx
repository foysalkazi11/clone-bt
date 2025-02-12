import React, { Fragment, useEffect, useMemo } from "react";
import styles from "./StatusTracker.module.scss";
import { BlogApproveStatusEnum, SpaceBlogAccessQuery } from "@type/graphql";
import { format, parseISO } from "date-fns";
import { preconnect } from "react-dom";
import BlogPublish from "@atomic/organism/Alert/BlogPublish.component";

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

const StatusTracker = (
  props: ApproveStatus & { onPublish: (notes: string) => void },
) => {
  const { approvedAt, currentStatus, publishedAt, submittedAt, onPublish } =
    props;

  const [status, setStatus] = React.useState<Status[]>([]);
  const [show, setShow] = React.useState(false);

  useEffect(() => {
    if (!props) return;

    const isSubmitted = currentStatus === BlogApproveStatusEnum.Submitted;
    const isApproved = currentStatus === BlogApproveStatusEnum.Approved;
    const isPublished = currentStatus === BlogApproveStatusEnum.Published;

    setStatus([
      {
        label: "Submitted",
        active: isSubmitted, // Active when it is in the Submitted state
        completed: isApproved || isPublished, // Completed when it moves past submission
        date: submittedAt ? getDate(submittedAt) : null,
      },
      {
        label: "Approved",
        active: !isSubmitted && isApproved, // Active only when Submitted is completed
        completed: isPublished, // Completed when it moves past approval
        date: approvedAt ? getDate(approvedAt) : null,
      },
      {
        label: "Published",
        active: isApproved && !isPublished, // Active only when Approved is completed but not published yet
        completed: isPublished, // Completed when published
        date: publishedAt ? getDate(publishedAt) : null,
      },
    ]);
  }, [approvedAt, currentStatus, props, publishedAt, submittedAt]);

  async function onSubmit(notes: string) {
    setStatus((prevStatus) => {
      return prevStatus.map((status) => {
        if (status.label === "Submitted") {
          return {
            ...status,
            date: format(new Date(), "MM.dd.yy"),
            active: false,
            completed: true,
          };
        }
        if (status.label === "Approved") {
          return {
            ...status,
            active: true,
            completed: false,
          };
        }
        return status;
      });
    });
    await onPublish(notes);
  }
  return (
    <Fragment>
      <BlogPublish
        show={show}
        onSubmit={onSubmit}
        hideModal={() => setShow(false)}
      />
      <div className={styles.timeline}>
        <div className={styles["status-tracker"]}>
          {status.map((progress) => (
            <div
              key={progress.label}
              className={styles["status-tracker__item"]}
            >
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
        <button onClick={() => setShow(true)}>
          {currentStatus ? "Status" : "Submit"}
        </button>
      </div>
    </Fragment>
  );
};

export default StatusTracker;
