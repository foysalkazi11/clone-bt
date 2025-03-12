"use client";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import React, { Fragment } from "react";
import styles from "./page.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faGear } from "@fortawesome/pro-regular-svg-icons";
import RadioButton from "@atomic/atoms/Forms/radiobutton/RadioButton.component";
import Spacelist from "../../stream/partials/Spacelist";
import { useRouter, useSearchParams } from "next/navigation";

const ParticipantFilter = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const onlineStatus = searchParams.get("status");
  return (
    <Fragment>
      <Actionbar title="Filter">
        <IconButton icon={faGear} variant="outline" />
      </Actionbar>
      <fieldset className={styles.filter}>
        <div className={styles.filter__space}>
          <h5>Status</h5>
          <div className={styles.filter__type}>
            <RadioButton
              options={["Online", "Offline"]}
              selected={onlineStatus || ""}
              onChange={(e) => {
                router.push(`?status=${e.target.value}`);
              }}
            />
          </div>
        </div>
        <Spacelist />
      </fieldset>
    </Fragment>
  );
};

export default ParticipantFilter;
