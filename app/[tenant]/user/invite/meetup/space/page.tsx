import MeetupConfirmation from "../partials/MeetupComfirmation";

const MeetupLanding = ({ searchParams, params }: PageProps) => {
  return <MeetupConfirmation params={params} searchParams={searchParams} />;
};

export default MeetupLanding;
