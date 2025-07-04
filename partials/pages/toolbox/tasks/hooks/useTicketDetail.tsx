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


Dear Altruists,

I have a few questions about my application and would be grateful for your insights:

Sponsorship & Document Placement: I am sponsoring myself. Should my employment and tax certificates be submitted under 'Client Information' or as part of the 'Proof of Funds' explanation?

Property Valuation: My properties and their valuations are already listed in my tax return. Do I still need to provide a separate valuation from a Chartered Accountant (CA)?

Tax Documents: Is an official seal required on tax documents? The ones I submitted online do not have one. Additionally, could someone clarify the complete list of mandatory tax documents I need to provide?

"Cash in Hand" from a Prior Tax Return: My first tax return was filed two years ago and included a significant "cash in hand" amount. Since this return is part of the required two-year submission, I must include it. Given that this amount was officially declared on a previous tax filing, is that declaration sufficient, or do I still need to provide a separate source of funds explanation for it?

Source of Funds Period: What is the required time period for the 'source of funds' explanation? The funds from my sponsors and me have been accumulated over many years, making a highly detailed history difficult to provide.

Multiple Sponsors Explanation: My father, my mother, and I are all sponsors. Should we submit three separate 'source of funds' letters, or is a single, consolidated letter explaining everyone's contributions the correct approach?