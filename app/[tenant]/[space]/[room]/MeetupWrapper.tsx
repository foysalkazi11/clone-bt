"use client";
import { MeetupProvider } from "@bigtopa/meetup-react";
import { useAuthSession } from "hooks/api/useAuthSession";
import { useParams } from "next/navigation";
import React from "react";

const MeetupWrapper = ({ children }: { children: React.ReactNode }) => {
  const { idTokenString } = useAuthSession();

  const { tenant } = useParams();

  if (!idTokenString) return children;
  return (
    <MeetupProvider
      environment="development" // environment env will change based on current development
      configuration={{
        token: idTokenString,
        tenantId: (tenant as string) || "",
      }}
    >
      {children}
    </MeetupProvider>
  );
};

export default MeetupWrapper;
