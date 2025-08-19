"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

interface SpaceDefaultPageProps {
  params: {
    tenant: string;
    space: string;
  };
}

export default function SpaceDefaultPage({ params }: SpaceDefaultPageProps) {
  const router = useRouter();
  const { tenant, space } = params;

  useEffect(() => {
    // Redirect to stream page as default
    router.replace(`/${tenant}/${space}/stream`);
  }, [tenant, space, router]);

  return null;
}
