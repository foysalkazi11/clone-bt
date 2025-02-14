import { RemoteParticipant, Track } from "livekit-client";

export function useMuteControl(participants: RemoteParticipant[]) {
  const muteAll = () => {
    participants.forEach((participant) => {
      participant.trackPublications.forEach((trackPublication) => {
        if (trackPublication.track?.kind === Track.Kind.Audio) {
          trackPublication.setEnabled(false);
        }
      });
    });
  };

  const unmuteAll = () => {
    participants.forEach((participant) => {
      participant.trackPublications.forEach((trackPublication) => {
        if (trackPublication.track?.kind === Track.Kind.Audio) {
          trackPublication.setEnabled(true);
        }
      });
    });
  };

  const mute = (participantId: string) => {
    const participant = participants.find(p => p.sid === participantId);
    if (participant) {
      participant.trackPublications.forEach((trackPublication) => {
        if (trackPublication.track?.kind === Track.Kind.Audio) {
          trackPublication.setEnabled(false);
        }
      });
    }
  };

  const unmute = (participantId: string) => {
    const participant = participants.find(p => p.sid === participantId);
    if (participant) {
      participant.trackPublications.forEach((trackPublication) => {
        if (trackPublication.track?.kind === Track.Kind.Audio) {
          trackPublication.setEnabled(true);
        }
      });
    }
  };

  return { muteAll, unmuteAll, mute, unmute };
}

