"use client";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import React, { Fragment, useState } from "react";
import styles from "./page.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faGear } from "@fortawesome/pro-regular-svg-icons";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import { useQuery } from "@apollo/client";
import { GET_MY_SPACES } from "@graphql/space.graphql";
import { MySpacesQuery } from "@type/graphql";
import { useRouter, useSearchParams } from "next/navigation";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { SPACE_ICON } from "data/spaces";

const PARAMS = "spaceId";
type Space = MySpacesQuery["getMySpaces"][number];
const BlogHubRight = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [spaces, setSpaces] = useState<Space[]>([]);
  const activeSpace = searchParams.get(PARAMS);

  useQuery(GET_MY_SPACES, {
    onCompleted(data) {
      setSpaces(data.getMySpaces);
    },
  });

  return (
    <Fragment>
      <Actionbar title="Streams">
        <IconButton icon={faGear} variant="outline" />
      </Actionbar>
      <fieldset className={styles.filter}>
        <div className={styles.filter__space}>
          <h5>Space</h5>
          <div className={styles.filter__type}>
            <h6>Type</h6>
            <Checkbox label="Work" />
            <Checkbox label="Community" />
            <Checkbox label="Event" />
          </div>
          <table className={styles.table}>
            <thead>
              <th>
                <span>Space Name</span>
              </th>
              <th>
                <span>Participants</span>
              </th>
            </thead>
            <tbody>
              {spaces.map((space) => (
                <tr
                  key={space._id}
                  className={
                    space.slug === activeSpace ? styles.row_active : ""
                  }
                  onClick={() => {
                    router.push(`?${PARAMS}=${encodeURIComponent(space.slug)}`);
                  }}
                >
                  <td>
                    <span className={styles["folder-icon"]}>
                      <Icon
                        className={styles.link__icon}
                        icon={SPACE_ICON[space.spaceType]}
                        size={20}
                      />
                    </span>
                    {space.name}
                  </td>
                  <td>{space.participantCount || 0}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* <ul className={styles["list"]}>
            {spaces.map((item, index) => (
              <li key={index} className={styles["list__item"]}>
                <span className={styles["list__name"]}>{item.name}</span>
                <span className={styles["list__count"]}>0</span>
              </li>
            ))}
          </ul> */}
        </div>
      </fieldset>
    </Fragment>
  );
};

export default BlogHubRight;

const items = [
  { name: "Blending Academy", count: 8 },
  { name: "The Kitchen", count: 3 },
  { name: "Health and Healing", count: 12 },
  { name: "Kids that Blend", count: 21 },
  { name: "Blending Athlete", count: 6 },
  { name: "New Members", count: 12 },
];
