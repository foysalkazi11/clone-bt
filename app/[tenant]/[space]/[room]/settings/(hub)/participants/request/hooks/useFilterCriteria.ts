import { useParams } from "next/navigation";
import React, { useMemo } from "react";

type TFilterCriteriaOption = {
  filterCriteria: string;
  options: string[];
};

const useFilterCriteria = () => {
  const { space } = useParams<Params>();
  const participantFilterCriteria: TFilterCriteriaOption[] = useMemo(() => {
    let filterCriteria = [
      {
        filterCriteria: "Participant Type",
        options: space
          ? ["Member", "User", "Guest", "Moderator", "Facilitator", "All"]
          : ["Member", "Owner", "User", "Admin", "Organizer", "All"],
      },
      {
        filterCriteria: "Space",
        options: ["Work", "Provider", "Community", "Event"],
      },
      {
        filterCriteria: "Membership",
        options: [],
      },
      {
        filterCriteria: "Join Date",
        options: ["After", "At", "Before", "Between"],
      },
    ];

    if (space) {
      filterCriteria.splice(1, 1); // Remove 'Space' option if spaceSlug  provided
    }

    return filterCriteria;
  }, [space]);

  return participantFilterCriteria;
};

export default useFilterCriteria;
