import React from "react";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";

const MeetupLandingSkeleton = () => {
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center min-h-screen p-8">
      <div className="w-full max-w-2xl space-y-6">
        {/* Date skeleton */}
        <div className="flex items-center gap-2">
          <Skeleton height={16} width={16} />
          <Skeleton height={16} width={120} />
        </div>

        {/* Title skeleton */}
        <Skeleton height={32} width="80%" className="mx-auto" />

        {/* Description skeleton */}
        <Skeleton height={20} width="90%" className="mx-auto" />
        <Skeleton height={20} width="70%" className="mx-auto" />

        {/* User info skeleton */}
        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
          <Skeleton height={32} width={32} className="rounded-full" />
          <div className="flex items-center gap-2">
            <Skeleton height={16} width={80} />
            <Skeleton height={12} width={12} />
            <Skeleton height={16} width={120} />
          </div>
        </div>

        {/* Meeting duration skeleton */}
        <Skeleton height={24} width={100} className="mx-auto" />

        {/* Join button skeleton */}
        <Skeleton height={48} width={200} className="mx-auto" />

        {/* Content area skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          {/* Mirror preview skeleton */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Skeleton height={20} width={20} />
              <Skeleton height={20} width={80} />
            </div>
            <Skeleton height={300} className="rounded-lg" />
          </div>

          {/* Participants skeleton */}
          <div className="space-y-4">
            <Skeleton height={24} width={120} />
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3">
                  <Skeleton height={40} width={40} className="rounded-full" />
                  <div className="flex-1">
                    <Skeleton height={16} width="60%" />
                    <Skeleton height={12} width="40%" className="mt-1" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MeetupLandingSkeleton;
