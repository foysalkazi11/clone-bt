import { usePanel } from "context/Panel.context";
import { useSearchParams } from "next/navigation";
import React, { useEffect } from "react";

const useTicketDetail: () => string | null = () => {
  const searchParams = useSearchParams();
  const ticket = searchParams.get("ticket");

  const { openPanel, closePanel } = usePanel();

  useEffect(() => {
    if (ticket) {
      openPanel("right");
    } else {
      closePanel("right");
    }
  }, [closePanel, openPanel, ticket]);

  return ticket;
};

export default useTicketDetail;
