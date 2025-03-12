import {
  MeetupParticipantProvider,
  useMeetup,
} from "@av-meetup-react/contexts";

const withMeetupParticipantProvider = <P extends object = {}>(
  WrappedComponent: React.ComponentType<P>,
) => {
  const WrappedComponentWithDisplayName = (props: Partial<P>) => {
    const { state } = useMeetup();

    if (!state.localParticipant) return <WrappedComponent {...(props as P)} />;
    return (
      <MeetupParticipantProvider participant={state.localParticipant}>
        <WrappedComponent {...(props as P)} />
      </MeetupParticipantProvider>
    );
  };

  WrappedComponentWithDisplayName.displayName = `WithMeetupParticipantProvider(${WrappedComponent.displayName || WrappedComponent.name || "Component"})`;
  return WrappedComponentWithDisplayName;
};

export default  withMeetupParticipantProvider;
  
