"use client";

import { useQuery } from "@apollo/client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import CommunityCard from "@atomic/organism/Cards/CommunityCard/Community.component";
import { faSearch, faSliders, faUser } from "@fortawesome/pro-regular-svg-icons";
import { GET_ALL_SPACES } from "@graphql/space.graphql";
import styles from "./page.module.scss";
import Link from "next/link";
import React from "react";
import routes from "routes";

const Space = ({ params }) => {
  const { data: spaces } = useQuery(GET_ALL_SPACES, {
    context: {
      headers: {
        Authorization:
          "eyJraWQiOiIrNjlNbkpmQmNVTTRkZlwvbU1KenYreVhQcjdocFVnamFoZzl4MjdDOHh3OD0iLCJhbGciOiJSUzI1NiJ9.eyJzdWIiOiI4NDdkMmM1ZC0wZjE5LTRiYTItYjUzOC00NzM4NjI2MzE1ZDciLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwiaXNzIjoiaHR0cHM6XC9cL2NvZ25pdG8taWRwLnVzLWVhc3QtMS5hbWF6b25hd3MuY29tXC91cy1lYXN0LTFfYlE4VFI4bW5TIiwiY29nbml0bzp1c2VybmFtZSI6Ijg0N2QyYzVkLTBmMTktNGJhMi1iNTM4LTQ3Mzg2MjYzMTVkNyIsInByZWZlcnJlZF91c2VybmFtZSI6IjY1YTlmMTA0N2QzMmJjNGFhM2ZkYWVlOSIsImdpdmVuX25hbWUiOiJXYWhpZCIsIm9yaWdpbl9qdGkiOiI1ZDYxNmYzYS03MDk1LTQ4NmUtOTBmZi1jNmEwNWE4NDFhNTciLCJjdXN0b206dGVuYW50SWQiOiJibGVuZGluZyIsImF1ZCI6IjQ5cDRtYm03NjBqMzNoNG5oY2x0ODlpZjlwIiwiZXZlbnRfaWQiOiJlMDFhNjYyNS1kMTA3LTQ2M2ItYjlhYy02YTIzY2Q2MWMyODgiLCJjdXN0b206dXNlclJvbGUiOiJ7XCJibGVuZGluZ1wiOlwiQURNSU5cIn0iLCJ0b2tlbl91c2UiOiJpZCIsImF1dGhfdGltZSI6MTcwNjQ2Mzg5NywibmFtZSI6IldhaGlkIEhvcXVlIiwiY3VzdG9tOl9pZCI6IjY1YWM3ZTU5NjE5Mjg1NjI3OWUyNTJhNCIsImV4cCI6MTcwNjc3MDM3NSwiaWF0IjoxNzA2NjgzOTc1LCJmYW1pbHlfbmFtZSI6IkhvcXVlIiwianRpIjoiNTVmZWY4NmEtNGI2Mi00MDMzLWI4YjktMjNlYjM3ODUxNWNiIiwiZW1haWwiOiJ3YWhpZGhvcXVlZUBnbWFpbC5jb20ifQ.J_bzmsC2CypiKOc-CLOfsVjPwcaitlYgf4wNQouI6bK7xYlcnPt7x8iTIryWaFa4dTju7kLr6cJEYGW3rCs_zfzxS2TBwYJzz7qy6NbZ-wgzOQmOKrHO8fM3xhRvwYlz3kMtsZR-U7YsJJABOQPCNSXpYP-_g9nuNfySa2d8iceeVnv10YdKhUMGB3A19CdX-Y8NH1ob5oMXzM7WNcREg_rbe_mxW5TlrZdb98Th7NRnQ0skGxIYhfUCpBTg7t66eeux9-qyLBY5VB53Ij7Lbn3vHFBeA1f0bHN7HQn4nZIwj7g_co3OEPLMdENS3z5wwx9-o-78aCMqejvhh9-vJA",
      },
    },
  });
  return (
    <div className="mb-30">
      <div className={styles.hero}>
        <div className={styles.hero__box}>
          <h2>Blending101 Spaces</h2>
          <p>Where you learn to blend life into your lifestyle</p>
        </div>
      </div>
      <div className={styles.wrapper}>
        <div className={styles.wrapper__data}>
          <div className={styles.menu}>
            <div className={styles.menu__filter}>
              <button className={styles.menu__button}>
                <Icon icon={faSliders} size={16} /> Filter
              </button>
              <button className={styles.menu__search}>
                <Icon icon={faSearch} size={16} />
              </button>
            </div>
            <Link href={`${params.tenant}/home/${routes.library.meetups}`} className={styles.menu__button}>
              <Icon icon={faUser} size={16} /> My Spaces
            </Link>
          </div>
          <div className={styles.discovery}>
            <div>
              <h3 className={styles.headline}>Featured Communities</h3>
              <div className="row">
                {spaces?.getAllSpacesGlobal?.map((space) => {
                  const { _id, name, members } = space;
                  return (
                    <div key={_id} className="col-3">
                      <CommunityCard id={_id} name={name} members={members.length} />
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="mt-30 mb-30">
              <h3 className={styles.headline}>Upcoming Events</h3>
              <div className="row">
                {/* {events?.getAllSpaceEventSuggestions?.map((event) => (
                  <div key={event._id} className="col-3">
                    <EventCard {...event} />
                  </div>
                ))} */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Space;

Space.meta = {
  sidebar: true,
  title: "Space",
  icon: "/icons/home.svg",
};
