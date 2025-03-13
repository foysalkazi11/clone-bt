import React, { Fragment, useEffect, useMemo, useState } from "react";
import styles from "./Spacelist.module.scss";
import Checkbox from "@atomic/atoms/Forms/checkbox/Checkbox.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { SPACE_ICON } from "data/spaces";
import { useQuery } from "@apollo/client";
import { GET_MY_SPACES } from "@graphql/space.graphql";
import { MySpacesQuery, SpaceType } from "@type/graphql";
import { useRouter, useSearchParams } from "next/navigation";

const PARAMS = "spaceId";
type Space = MySpacesQuery["getMySpaces"][number];

const Spacelist = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [spaceTypes, setSpaceTypes] = useState<SpaceType[]>([]);
  const activeSpace = searchParams.get(PARAMS);

  const { data } = useQuery(GET_MY_SPACES);

  const spaces = useMemo(() => {
    if (spaceTypes.length === 0) {
      return data?.getMySpaces || [];
    } else {
      return (
        data?.getMySpaces.filter((space) =>
          spaceTypes.includes(space.spaceType),
        ) || []
      );
    }
  }, [data?.getMySpaces, spaceTypes]);

  return (
    <div className="p-4 md:p-8">
      <div className="px-4 pt-2 pb-4 relative border border-gray-200 rounded-lg ">
        {/* <h5>Space</h5>
      <div className={styles.filter__type}>
        {TYPES.map((type) => (
          <Checkbox
            key={type}
            className="capitalize"
            label={type.toLowerCase()}
            onChange={(e) => {
              if (e.target.checked) {
                setSpaceTypes([...spaceTypes, type]);
              } else {
                setSpaceTypes(spaceTypes.filter((t) => t !== type));
              }
            }}
          />
        ))}
      </div> */}
        <table className={styles.table}>
          <thead>
            <th>
              <span className="px-1 bg-white">Space Name</span>
            </th>
            <th>
              <span className="px-1 bg-white">Participants</span>
            </th>
          </thead>
          <tbody>
            {spaces.map((space) => (
              <tr
                key={space._id}
                className={space.slug === activeSpace ? styles.row_active : ""}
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
                <td>
                  <span className="px-4">{space.participantCount || 0}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Spacelist;

const TYPES = [
  SpaceType.Provider,
  SpaceType.Work,
  SpaceType.Community,
  SpaceType.Event,
]; //["Provider", "Work", "Community", "Event"];
