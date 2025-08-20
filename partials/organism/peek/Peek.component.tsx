import React, { useMemo } from "react";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { faEyes } from "@fortawesome/pro-regular-svg-icons";
import {
  MeetupParticipantProvider,
  useMeetupParticipant,
  usePeek,
} from "@av-meetup-react/contexts";
import { ParticipantView } from "@av-meetup-react/components";
import MeetupUserInfoBar from "@atomic/molecules/meetupUserInfoBar/MeetupUserInfoBar.component";
import MeetupTimerDuration, {
  TMeetupTimer,
} from "@atomic/ui/meetup/meetupDuration/MeetupTimerDuration.component";
import useLocalStorage from "hooks/utils/useLocalStorage";
import { RemoteParticipant } from "livekit-client";

const Peek = ({
  meetupId,
  timeStamp = undefined,
  peekViewWithContainer = true,
}: {
  meetupId: string;
  timeStamp?: Date | undefined;
  peekViewWithContainer?: boolean;
}) => {
  const { state, actions } = usePeek();

  const handleJoinPeek = async () => {
    try {
      if (!meetupId) return;
      await actions.joinPeek(meetupId);
    } catch (error) {
      console.error("Failed to join peek:", error);
    }
  };

  React.useEffect(() => {
    if (meetupId) {
      handleJoinPeek();
    }
    return () => {
      actions.exitPeek();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {peekViewWithContainer ? (
        <PeekViewContainer
          participantsLength={state.remoteParticipant?.length}
          timeStamp={timeStamp}
        >
          <PeekParticipant participants={state.remoteParticipant || []} />
        </PeekViewContainer>
      ) : (
        <div className="w-full pt-5 h-auto flex flex-col">
          <PeekParticipant participants={state.remoteParticipant || []} />
        </div>
      )}

      {/* {participants.length > 12 && (
        <div className="mt-3 text-xs text-gray-500 text-center">
          Scroll to view more participants
        </div>
      )} */}
    </>
  );
};

export default Peek;

const PeekViewContainer = ({
  timeStamp,
  participantsLength,
  children,
}: {
  timeStamp?: Date | undefined;
  participantsLength: number;
  children: React.ReactNode;
}) => {
  const [meetupTimer, setMeetupTimer] = useLocalStorage<TMeetupTimer>(
    "meetupTimer",
    "DURATION",
  );

  return (
    <div
      className="w-full max-w-lg h-auto flex flex-col border border-gray-200 rounded-md p-5"
      style={{ minWidth: "25rem" }}
    >
      <div className="flex items-center justify-between gap-2 mb-5">
        <span className="text-sm"> Participants : {participantsLength}</span>
        <div className="flex items-center gap-2">
          <IconButton icon={faEyes} variant="secondaryLight" />
          <h2 className="text-xl text-gray-800 text-center font-semibold">
            Peek
          </h2>
        </div>
        {timeStamp ? (
          <MeetupTimerDuration
            timeStamp={timeStamp}
            meetupTimer={meetupTimer}
            setMeetupTimer={setMeetupTimer}
          />
        ) : (
          <div></div>
        )}
      </div>

      {children}

      {/* {participants.length > 12 && (
        <div className="mt-3 text-xs text-gray-500 text-center">
          Scroll to view more participants
        </div>
      )} */}
    </div>
  );
};

const ParticipantViewContainer = ({ avatarSize }: { avatarSize: number }) => {
  const { state } = useMeetupParticipant();
  const userInfo = state.participant?.metadata
    ? JSON.parse((state.participant?.metadata as string) || "")
    : {};

  // Responsive text size based on avatar size
  const getTextSize = (size: number) => {
    if (size >= 112) return "text-sm";
    if (size >= 80) return "text-xs";
    return "text-xs";
  };

  const textSizeClass = getTextSize(avatarSize);

  return (
    <div className="flex flex-col items-center">
      <ParticipantView
        className={`object-cover rounded-full bg-gray-100 border-2 border-transparent transition-all duration-300 ${
          state?.isSpeaking ? "border-primary shadow-lg shadow-primary" : ""
        }`}
        style={{
          width: `${avatarSize}px`,
          height: `${avatarSize}px`,
        }}
        noVideoOverlay={<Avatar src={userInfo?.image} size={avatarSize} />}
      />
      <MeetupUserInfoBar
        className={`mt-1 w-full text-center flex justify-center ${textSizeClass} text-gray-700 max-w-24 truncate`}
      />
    </div>
  );
};

export const PeekParticipant = ({
  participants,
}: {
  participants: RemoteParticipant[];
}) => {
  // Dynamic hexagonal layout generator
  const generateHexagonalLayout = (participantCount: number) => {
    const positions = [];

    // Adjust avatar size based on participant count
    const getAvatarSize = (count: number) => {
      const extraSpacing = 20;
      if (count <= 12) return { size: 112, spacing: 80 + extraSpacing }; // 7rem = 112px, spacing 80px
      if (count <= 25) return { size: 80, spacing: 60 + extraSpacing }; // 5rem = 80px, spacing 60px
      if (count <= 50) return { size: 64, spacing: 50 + extraSpacing }; // 4rem = 64px, spacing 50px
      return { size: 48, spacing: 40 + extraSpacing }; // 3rem = 48px, spacing 40px
    };

    const { size: avatarSize, spacing } = getAvatarSize(participantCount);

    let participantIndex = 0;
    let rowIndex = 0;

    // Generate positions for hexagonal pattern
    while (participantIndex < participantCount) {
      const isEvenRow = rowIndex % 2 === 0;
      const participantsInRow = isEvenRow ? 2 : 1;

      for (
        let colIndex = 0;
        colIndex < participantsInRow && participantIndex < participantCount;
        colIndex++
      ) {
        let leftPercentage;

        if (participantsInRow === 1) {
          // Single participant - center
          leftPercentage = 50;
        } else {
          const spreadFactor = Math.max(
            10, // was 20, now 30 for more space
            25 - Math.floor(participantCount / 10), // was 40, now 25 for more space
          );
          leftPercentage = colIndex === 0 ? spreadFactor : 100 - spreadFactor;
        }

        positions.push({
          top: rowIndex * spacing,
          leftPercentage,
          avatarSize,
          index: participantIndex,
        });

        participantIndex++;
      }

      rowIndex++;
    }

    return {
      positions,
      containerHeight: Math.max(400, (rowIndex + 1) * spacing),
    };
  };

  const { positions, containerHeight } = generateHexagonalLayout(
    participants.length,
  );

  // Calculate scroll container height - limit to viewport but allow scrolling
  const maxContainerHeight = Math.min(
    containerHeight,
    window.innerHeight * 0.7,
  );

  return (
    <div
      className="relative w-full overflow-y-auto overflow-x-hidden"
      style={{
        height: `${maxContainerHeight}px`,
        scrollbarWidth: "thin",
      }}
    >
      <div
        className="relative w-full"
        style={{ height: `${containerHeight}px` }}
      >
        {participants.map((participant, index) => {
          const position = positions[index];
          if (!position) return null;

          return (
            <div
              key={participant.name + "." + index}
              className="absolute flex flex-col items-center justify-center transition-all duration-300"
              style={{
                top: `${position.top}px`,
                left: `${position.leftPercentage}%`,
                transform: "translateX(-50%)",
              }}
            >
              <MeetupParticipantProvider participant={participant}>
                <ParticipantViewContainer avatarSize={position.avatarSize} />
              </MeetupParticipantProvider>
            </div>
          );
        })}
      </div>
    </div>
  );
};
