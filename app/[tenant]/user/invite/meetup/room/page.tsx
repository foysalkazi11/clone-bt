import MeetupConfirmation from "../partials/MeetupComfirmation";

const MeetupLanding = async (props: AppPageProps) => {
  const params = props.params != null ? await props.params : {};
  const searchParams = props.searchParams != null ? await props.searchParams : {};
  return <MeetupConfirmation params={params} searchParams={searchParams} />;
};

export default MeetupLanding;
