import React from "react";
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
import { RemoteParticipant } from "livekit-client";

const Peek = ({ meetupId }: { meetupId: string }) => {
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

  const participants = state.remoteParticipant || [];

  // Improved hexagonal layout generator with better spacing
  const generateHexagonalLayout = (participantCount: number) => {
    const positions = [];

    // Adjust avatar size and spacing based on participant count
    const getLayoutConfig = (count: number) => {
      if (count <= 12)
        return {
          size: 112, // 7rem
          rowSpacing: 120, // Increased vertical spacing
          colSpacing: 140, // Horizontal spacing between columns
          centerOffset: 70, // Offset for alternating rows
        };
      if (count <= 25)
        return {
          size: 80, // 5rem
          rowSpacing: 100,
          colSpacing: 110,
          centerOffset: 55,
        };
      if (count <= 50)
        return {
          size: 64, // 4rem
          rowSpacing: 85,
          colSpacing: 90,
          centerOffset: 45,
        };
      return {
        size: 48, // 3rem
        rowSpacing: 70,
        colSpacing: 75,
        centerOffset: 37,
      };
    };

    const {
      size: avatarSize,
      rowSpacing,
      colSpacing,
      centerOffset,
    } = getLayoutConfig(participantCount);

    let participantIndex = 0;
    let rowIndex = 0;

    // Generate positions for hexagonal pattern
    while (participantIndex < participantCount) {
      const isEvenRow = rowIndex % 2 === 0;

      // Determine number of participants in this row
      let participantsInRow;
      if (participantCount <= 3) {
        // For 1-3 participants: 1, 2, or 1-2-0 pattern
        if (rowIndex === 0) participantsInRow = Math.min(1, participantCount);
        else if (rowIndex === 1)
          participantsInRow = Math.min(2, participantCount - 1);
        else participantsInRow = Math.max(0, participantCount - 3);
      } else {
        // Standard hexagonal pattern: alternating 1-2-1-2...
        participantsInRow = isEvenRow ? 1 : 2;
      }

      for (
        let colIndex = 0;
        colIndex < participantsInRow && participantIndex < participantCount;
        colIndex++
      ) {
        let leftPosition;

        if (participantsInRow === 1) {
          // Single participant - center
          leftPosition = 50;
        } else {
          // Two participants - better spacing
          if (isEvenRow) {
            // Even rows (2 participants) - offset for hexagonal pattern
            leftPosition =
              colIndex === 0 ? 50 - centerOffset : 50 + centerOffset;
          } else {
            // Odd rows (1 participant) - center
            leftPosition = 50;
          }
        }

        positions.push({
          top: rowIndex * rowSpacing,
          leftPercentage: leftPosition,
          avatarSize,
          index: participantIndex,
        });

        participantIndex++;
      }

      rowIndex++;
    }

    // Calculate container height with padding
    const containerHeight = Math.max(
      400,
      rowIndex * rowSpacing + avatarSize + 50,
    );

    return { positions, containerHeight };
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
    <div className="w-full max-w-lg h-auto flex flex-col border border-gray-200 rounded-md p-5">
      <div className="flex items-center justify-center gap-2 mb-5">
        <IconButton icon={faEyes} variant="secondaryLight" />
        <h2 className="text-xl text-gray-800 text-center font-semibold">
          Peek ({participants.length})
        </h2>
      </div>

      <div
        className="relative w-full overflow-y-auto overflow-x-hidden"
        style={{
          height: `${maxContainerHeight}px`,
          scrollbarWidth: "thin",
        }}
      >
        <div
          className="relative w-full px-4" // Added horizontal padding
          style={{ height: `${containerHeight}px` }}
        >
          {participants.map((participant, index) => {
            const position = positions[index];
            if (!position) return null;

            return (
              <div
                key={participant.name + "." + index}
                className="absolute flex flex-col items-center justify-center transition-all duration-300 ease-in-out"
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

      {participants.length > 12 && (
        <div className="mt-3 text-xs text-gray-500 text-center">
          Scroll to view more participants
        </div>
      )}
    </div>
  );
};

export default Peek;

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
          state?.isSpeaking
            ? "border-blue-500 shadow-lg shadow-blue-500/50"
            : ""
        }`}
        style={{
          width: `${avatarSize}px`,
          height: `${avatarSize}px`,
        }}
        noVideoOverlay={<Avatar src={userInfo?.image} size={avatarSize} />}
      />
      <MeetupUserInfoBar
        className={`mt-2 w-full text-center flex justify-center ${textSizeClass} text-gray-700 max-w-28 truncate`}
      />
    </div>
  );
};
