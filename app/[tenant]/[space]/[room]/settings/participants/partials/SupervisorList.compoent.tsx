import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { faEllipsisVertical } from "@fortawesome/pro-regular-svg-icons";
import { GetAllSupervisorsQuery } from "@type/graphql";
import imagePaths from "configs/images";
import { useParams } from "next/navigation";
import React from "react";

type TSupervisorList = {
  supervisorList: GetAllSupervisorsQuery["getAllSupervisors"]["users"];
  total: number;
  supervisorListLoading: boolean;
};
const SupervisorList = ({
  supervisorList,
  supervisorListLoading,
  total,
}: TSupervisorList) => {
  const params = useParams();
  return (
    <div className="flex flex-col gap-4 w-full max-w-2xl mx-auto px-8">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Supervisors</h2>
        <span className="text-sm text-gray-500">{total || 0} total</span>
      </div>

      {supervisorListLoading ? (
        <div className="flex items-center justify-center py-8">
          <div className="text-gray-500">Loading supervisors...</div>
        </div>
      ) : supervisorList.length === 0 ? (
        <div className="flex items-center justify-center py-8">
          <div className="text-gray-500">No supervisors found</div>
        </div>
      ) : (
        <div className="grid gap-3">
          {supervisorList.map((supervisor) => (
            <div
              key={supervisor._id}
              className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Avatar
                src={imagePaths.profile(
                  params.tenant as string,
                  supervisor._id,
                  "avatar",
                  true,
                )}
                size="2.5rem"
                userName={supervisor.displayName}
              />
              <div className="flex-1 min-w-0">
                <div className="font-medium text-gray-900 truncate">
                  {supervisor.displayName}
                </div>
                {supervisor.email && (
                  <div className="text-sm text-gray-500 truncate">
                    {supervisor.email}
                  </div>
                )}
              </div>
              {/* {supervisor.role && (
                <div className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">
                  {supervisor.role}
                </div>
              )} */}
              <IconButton variant="outline" icon={faEllipsisVertical} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SupervisorList;
