"use client";
import { useQuery } from "@apollo/client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
import { faPlus, faTimes } from "@fortawesome/pro-light-svg-icons";
import { GET_ARCHIVE } from "@graphql/archive.graphql";
import React, { Fragment } from "react";
import styles from "./page.module.scss";
import ToggleCard from "@atomic/atoms/ToggleCard/toggleCard.component";
import { useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";

const ArchiveListPage = ({
  params: { archiveId },
}: {
  params: { archiveId: string };
}) => {
  //   const { data } = useQuery(GET_ARCHIVE, { variables: { archiveId } });
  const [toggler, setToggler] = React.useState(true);
  const router = useRouter();
  const { toSpace } = useNavigation();
  return (
    <SpaceWrapper>
      <Fragment>
        <Actionbar title="Add Content">
          <IconButton
            variant="outline"
            icon={faTimes}
            onClick={() =>
              router.push(`${toSpace({ page: "archive" })}/${archiveId}`)
            }
          />
        </Actionbar>
        {/* <BlogList /> */}
        <div className={styles.addContentContainer__toggle}>
          <ToggleCard
            noRoute
            toggler={toggler}
            setTogglerFunc={setToggler}
            leftToggleHeading="Scheduled"
            rightToggleHeading="Past"
            headingStyle={{
              padding: "15px 5px",
            }}
          />
        </div>
        <div className={styles.addContentContainer__content}>hello world</div>
      </Fragment>
    </SpaceWrapper>
  );
};

export default ArchiveListPage;
