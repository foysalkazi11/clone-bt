import { useQuery } from "@apollo/client";
import AccordionGeneral from "@atomic/atoms/Accordion/AccordionGeneral.Component";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import { SpaceCardSmall } from "@atomic/organism/Cards/RecentSpace/Community.component";
import { GET_ALL_RECENT_SPACES } from "@graphql/space.graphql";
import { useUser } from "context/Auth.context";
import { useParams } from "next/navigation";
import React from "react";
import createNumArray from "utils/arrar/createNumArray";
import { AccordionHeader } from "../Dashboard";
import { faUserCircle } from "@fortawesome/pro-light-svg-icons";
import { faBtHub } from "@awesome.me/kit-9001a4104b/icons/kit/custom";

const RecentSpaces = () => {
  const params = useParams();
  const { id: user, existInTenant } = useUser();
  const profileUserId = params?.profile || "";
  const { data, loading } = useQuery(GET_ALL_RECENT_SPACES, {
    skip: !existInTenant,
    variables: { input: { page: 1, limit: 5 } },
  });
  // console.log({ data });
  // const sharedSpace = data?.getSharedSpaces;

  return (
    <AccordionGeneral
      customHeader={(expanded, setExpanded) => (
        <AccordionHeader
          icon={faBtHub}
          label="RecentSpaces"
          expanded={expanded}
          setExpanded={setExpanded}
        />
      )}
      expandByDefault
    >
      <div className="w-full flex flex-col justify-start">
        {/* <span className="w-full text-left">
         {data?.getAllRecentEntities.total} Shared Space
       </span> */}
        <div className="pt-4 grid grid-cols-2 lg:grid-cols-3 gap-4">
          {loading &&
            createNumArray(6).map((arr) => <Skeleton key={arr} height={80} />)}
          {data?.getAllRecentEntities?.spaces?.map((space) => {
            return <SpaceCardSmall key={space?._id} entity={space} />;
          })}
        </div>
      </div>
    </AccordionGeneral>
  );
};

export default RecentSpaces;
