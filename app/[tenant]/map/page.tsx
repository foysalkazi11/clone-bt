"use client";

import dynamic from "next/dynamic";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";

const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => (
    <div className="flex min-h-[50vh] items-center justify-center">
      <Spinner />
    </div>
  ),
});

export default function MapPage() {
  return <MapView />;
}
