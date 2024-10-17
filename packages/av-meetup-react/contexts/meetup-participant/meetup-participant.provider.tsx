'use client';

import type { PropsWithChildren } from 'react';
import { PureComponent } from 'react';
import { Participant, ParticipantEvent, Track } from 'livekit-client';
import { MeetupParticipantContext } from './meetup-participant.context';
import { MeetupParticipantMetadata, ParticipantState } from '../../types';
import { AVMeetupParticipantRoleType } from '@av-meetup-core/enums';

interface Props {
  participant: Participant;
}

const defaultState: ParticipantState = {
  isAudioEnabled: false,
  isAudioMuted: false,
  isVideoEnabled: false,
  isVideoMuted: false,
  isScreenShared: false,
  isSpeaking: false,
  userInfo: {
    role: AVMeetupParticipantRoleType.Guest,
    image: '',
    displayName: '',
    title: '',
    firstName: '',
    lastName: '',
    email: '',
  },
};

export class MeetupParticipantProvider extends PureComponent<
  PropsWithChildren<Props>,
  ParticipantState
> {
  constructor(props: PropsWithChildren<Props>) {
    super(props);
    this.state = defaultState;
  }

  componentDidMount = () => {
    console.log('Component mounted with participant:', this.props.participant);
    if (this.props.participant) {
      const state = this.mapParticipantToState(this.props.participant);
      this.setState({ ...state, participant: this.props.participant }, () => {
        this.setParticipant(this.props.participant);
      });
    }
  };

  componentDidUpdate = (prevProps: Readonly<PropsWithChildren<Props>>) => {
    if (prevProps.participant !== this.props.participant) {
      console.log(
        'Component updated with participant:',
        this.props.participant
      );

      this.removeAllListeners(prevProps.participant);
      this.setParticipant(this.props.participant);
    }
  };

  removeAllListeners = (participant?: Participant) => {
    if (participant) {
      participant.removeAllListeners();
    }
  };

  setParticipant = (participant: Participant) => {
    this.setState({ participant }, this.subscribeParticipantEvents);
  };

  subscribeParticipantEvents = () => {
    const { participant } = this.state;
    if (!participant) return;
    participant
      .on(ParticipantEvent.AttributesChanged, this.onParticipantChange)
      .on(ParticipantEvent.AudioStreamAcquired, this.onParticipantChange)
      .on(ParticipantEvent.LocalTrackPublished, this.onParticipantChange)
      .on(ParticipantEvent.LocalTrackUnpublished, this.onParticipantChange)
      .on(ParticipantEvent.ParticipantMetadataChanged, this.onParticipantChange)
      .on(ParticipantEvent.ParticipantNameChanged, this.onParticipantChange)
      .on(
        ParticipantEvent.ParticipantPermissionsChanged,
        this.onParticipantChange
      )
      .on(ParticipantEvent.TrackMuted, this.onParticipantChange)
      .on(ParticipantEvent.TrackPublished, this.onParticipantChange)
      .on(ParticipantEvent.TrackStreamStateChanged, this.onParticipantChange)
      .on(ParticipantEvent.TrackSubscribed, this.onParticipantChange)
      .on(
        ParticipantEvent.TrackSubscriptionStatusChanged,
        this.onParticipantChange
      )
      .on(
        ParticipantEvent.TrackSubscriptionPermissionChanged,
        this.onParticipantChange
      )
      .on(ParticipantEvent.TrackUnmuted, this.onParticipantChange)
      .on(ParticipantEvent.TrackUnpublished, this.onParticipantChange)
      .on(ParticipantEvent.IsSpeakingChanged, this.onParticipantChange)
      .on(ParticipantEvent.TrackUnsubscribed, this.onParticipantChange)
      .on(ParticipantEvent.TranscriptionReceived, this.onParticipantChange)
      .on(
        ParticipantEvent.ParticipantMetadataChanged,
        this.onParticipantChange
      );
  };

  componentWillUnmount = () => {
    const { participant } = this.state;
    this.removeAllListeners(participant);
  };

  onParticipantChange = () => {
    console.log('participant changed');
    const newState = this.mapParticipantToState(this.props.participant);
    this.setState({
      ...newState,
      participant: this.props.participant,
    });
  };

  mapParticipantToState = (participant: Participant): ParticipantState => {
    const {
      isCameraEnabled,
      isAudioMuted,
      isMicrophoneEnabled,
      isVideoMuted,
      isScreenShared,
      isSpeaking,
      audioPublication,
      screenSharePublication,
      videoPublication,
      isLocal,
      audioTrack,
      videoTrack,
      screenShareTrack,
      title,
      identity,
    } = this.getParticipantTrackState(participant);

    // Parse the metadata from the participant
    let userInfo: MeetupParticipantMetadata = defaultState.userInfo;
    if (participant.metadata) {
      try {
        userInfo = JSON.parse(
          participant.metadata
        ) as MeetupParticipantMetadata;
      } catch (e) {
        userInfo = defaultState.userInfo;
        console.error('Failed to parse participant metadata', e);
      }
    }

    return {
      title,
      isLocal,
      isAudioEnabled: isMicrophoneEnabled,
      isAudioMuted,
      isVideoEnabled: isCameraEnabled,
      isVideoMuted,
      isScreenShared,
      isSpeaking,
      audioPublication,
      screenSharePublication,
      videoPublication,
      audioTrack,
      videoTrack,
      screenShareTrack,
      userInfo,
      identity,
    };
  };

  getParticipantTrackState = (participant: Participant) => {
    const videoPublication = participant.getTrackPublication(
      Track.Source.Camera
    );
    const videoTrack = videoPublication?.videoTrack;

    const screenSharePublication = participant.getTrackPublication(
      Track.Source.ScreenShare
    );
    const screenShareTrack = screenSharePublication?.videoTrack;

    const audioPublication = participant.getTrackPublication(
      Track.Source.Microphone
    );

    const audioTrack = audioPublication?.audioTrack;

    const isSpeaking = participant.isSpeaking;
    const isLocal = participant.isLocal;
    const isCameraEnabled = participant.isCameraEnabled;
    const isVideoMuted = videoPublication?.isMuted ?? false;
    const isMicrophoneEnabled = participant.isMicrophoneEnabled;
    const isAudioMuted = audioPublication?.isMuted ?? false;
    const isScreenShared = participant.isScreenShareEnabled;
    const title = participant.name || '';
    const identity = participant.identity || '';
    return {
      identity,
      title,
      isLocal,
      isCameraEnabled,
      isVideoMuted,
      isMicrophoneEnabled,
      isAudioMuted,
      isSpeaking,
      isScreenShared,
      videoPublication,
      audioPublication,
      screenSharePublication,
      videoTrack,
      audioTrack,
      screenShareTrack,
    };
  };

  render() {
    return (
      <MeetupParticipantContext.Provider value={{ state: this.state }}>
        {this.props.children}
      </MeetupParticipantContext.Provider>
    );
  }
}
