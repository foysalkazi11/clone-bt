import { useCallback, useEffect, useState } from "react";
import {
  AudioTrack,
  Participant,
  ParticipantEvent,
  Track,
  TrackPublication,
  VideoTrack,
} from "livekit-client";
import { MeetupParticipantMetadata } from "@av-meetup-react/types";
import { AVMeetupParticipantRoleType } from "@av-meetup-core/enums";
import { defaultPermissions } from "@av-meetup-react/contexts/meetup-participant/meetup-participant.context";

export function useParticipantState(participant: Participant) {
  const [isPinned, setIsPinned] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isAudioEnabled, setIsAudioEnabled] = useState<boolean>(false);
  const [isAudioMuted, setIsAudioMuted] = useState<boolean>(false);
  const [isVideoEnabled, setIsVideoEnabled] = useState<boolean>(false);
  const [isVideoMuted, setIsVideoMuted] = useState<boolean>(false);
  const [isScreenShareEnabled, setIsScreenShareEnabled] =
    useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isLocal, seIsLocal] = useState<boolean>(false);

  const [title, setTitle] = useState<string>("");
  const [identity, setIdentity] = useState<string>("");

  const [videoPublication, setVideoPublication] = useState<
    TrackPublication | undefined
  >(undefined);

  const [videoTrack, setVideoTrack] = useState<VideoTrack | undefined>(
    undefined,
  );

  const [audioPublication, setAudioPublication] = useState<
    TrackPublication | undefined
  >(undefined);

  const [audioTrack, setAudioTrack] = useState<AudioTrack | undefined>(
    undefined,
  );

  const [screenSharePublication, setScreenSharePublication] = useState<
    TrackPublication | undefined
  >(undefined);

  const [screenShareTrack, setScreenShareTrack] = useState<
    VideoTrack | undefined
  >(undefined);

  const [userInfo, setUserInfo] = useState<MeetupParticipantMetadata>({
    role: AVMeetupParticipantRoleType.Guest,
    id: "",
    uid: "",
    userId: "",
    image: "",
    displayName: "",
    title: "",
    firstName: "",
    lastName: "",
    email: "",
    permissions: defaultPermissions,
    isPinned: false,
    isPaused: false,
  });

  const getParticipantMetadata = useCallback(() => {
    if (participant.metadata) {
      try {
        return JSON.parse(participant.metadata) as MeetupParticipantMetadata;
      } catch (e) {
        console.error("Failed to parse participant metadata", e);
      }
    }
    return undefined;
  }, [participant]);

  const onParticipantChange = useCallback(() => {
    const participantVideoPublication = participant?.getTrackPublication(
      Track.Source.Camera,
    );
    const participantVideoTrack = participantVideoPublication?.videoTrack;

    const participantScreenSharePublication = participant?.getTrackPublication(
      Track.Source.ScreenShare,
    );
    const participantScreenShareTrack =
      participantScreenSharePublication?.videoTrack;

    const participantAudioPublication = participant?.getTrackPublication(
      Track.Source.Microphone,
    );

    const participantAudioTrack = participantAudioPublication?.audioTrack;

    setVideoPublication(participantVideoPublication);
    setVideoTrack(participantVideoTrack);

    setAudioPublication(participantAudioPublication);
    setAudioTrack(participantAudioTrack);

    setScreenSharePublication(participantScreenSharePublication);
    setScreenShareTrack(participantScreenShareTrack);

    setIsSpeaking(participant.isSpeaking);
    seIsLocal(participant.isLocal);
    setIsVideoEnabled(participant.isCameraEnabled);
    setIsVideoMuted(participantVideoPublication?.isMuted ?? false);
    setIsAudioEnabled(participant.isMicrophoneEnabled);
    setIsAudioMuted(participantAudioPublication?.isMuted ?? false);
    setIsScreenShareEnabled(participant.isScreenShareEnabled);
    setTitle(participant.name || "");
    setIdentity(participant.identity || "");
    const metadata = getParticipantMetadata();
    if (metadata) {
      setIsPinned(metadata?.isPinned ?? false);
      setIsPaused(metadata?.isPaused ?? false);
      setUserInfo(metadata);
    }
  }, [
    participant,
    getParticipantMetadata,
    setVideoPublication,
    setVideoTrack,
    setAudioPublication,
    setAudioTrack,
    setScreenSharePublication,
    setScreenShareTrack,
    setIsSpeaking,
    seIsLocal,
    setIsVideoEnabled,
    setIsVideoMuted,
    setIsAudioEnabled,
    setIsAudioMuted,
    setIsScreenShareEnabled,
    setTitle,
    setIdentity,
    setUserInfo,
  ]);

  useEffect(() => {
    if (!participant) return () => {};
    onParticipantChange();
    participant
      .on(ParticipantEvent.AttributesChanged, onParticipantChange)
      .on(ParticipantEvent.AudioStreamAcquired, onParticipantChange)
      .on(ParticipantEvent.LocalTrackPublished, onParticipantChange)
      .on(ParticipantEvent.LocalTrackUnpublished, onParticipantChange)
      .on(ParticipantEvent.ParticipantMetadataChanged, onParticipantChange)
      .on(ParticipantEvent.ParticipantNameChanged, onParticipantChange)
      .on(ParticipantEvent.ParticipantPermissionsChanged, onParticipantChange)
      .on(ParticipantEvent.TrackMuted, onParticipantChange)
      .on(ParticipantEvent.TrackPublished, onParticipantChange)
      .on(ParticipantEvent.TrackStreamStateChanged, onParticipantChange)
      .on(ParticipantEvent.TrackSubscribed, onParticipantChange)
      .on(ParticipantEvent.TrackSubscriptionStatusChanged, onParticipantChange)
      .on(
        ParticipantEvent.TrackSubscriptionPermissionChanged,
        onParticipantChange,
      )
      .on(ParticipantEvent.TrackUnmuted, onParticipantChange)
      .on(ParticipantEvent.TrackUnpublished, onParticipantChange)
      .on(ParticipantEvent.IsSpeakingChanged, onParticipantChange)
      .on(ParticipantEvent.TrackUnsubscribed, onParticipantChange)
      .on(ParticipantEvent.TranscriptionReceived, onParticipantChange)
      .on(ParticipantEvent.ParticipantMetadataChanged, onParticipantChange);
    return () => {
      participant
        .off(ParticipantEvent.AttributesChanged, onParticipantChange)
        .off(ParticipantEvent.AudioStreamAcquired, onParticipantChange)
        .off(ParticipantEvent.LocalTrackPublished, onParticipantChange)
        .off(ParticipantEvent.LocalTrackUnpublished, onParticipantChange)
        .off(ParticipantEvent.ParticipantMetadataChanged, onParticipantChange)
        .off(ParticipantEvent.ParticipantNameChanged, onParticipantChange)
        .off(
          ParticipantEvent.ParticipantPermissionsChanged,
          onParticipantChange,
        )
        .off(ParticipantEvent.TrackMuted, onParticipantChange)
        .off(ParticipantEvent.TrackPublished, onParticipantChange)
        .off(ParticipantEvent.TrackStreamStateChanged, onParticipantChange)
        .off(ParticipantEvent.TrackSubscribed, onParticipantChange)
        .off(
          ParticipantEvent.TrackSubscriptionStatusChanged,
          onParticipantChange,
        )
        .off(
          ParticipantEvent.TrackSubscriptionPermissionChanged,
          onParticipantChange,
        )
        .off(ParticipantEvent.TrackUnmuted, onParticipantChange)
        .off(ParticipantEvent.TrackUnpublished, onParticipantChange)
        .off(ParticipantEvent.IsSpeakingChanged, onParticipantChange)
        .off(ParticipantEvent.TrackUnsubscribed, onParticipantChange)
        .off(ParticipantEvent.TranscriptionReceived, onParticipantChange)
        .off(ParticipantEvent.ParticipantMetadataChanged, onParticipantChange);
    };
  }, [participant, onParticipantChange]);

  return {
    isPaused,
    isPinned,
    isAudioEnabled,
    isAudioMuted,
    isVideoEnabled,
    isVideoMuted,
    isScreenShareEnabled,
    isSpeaking,
    isLocal,
    title,
    identity,
    videoPublication,
    videoTrack,
    audioPublication,
    audioTrack,
    screenSharePublication,
    screenShareTrack,
    userInfo,
  };
}
