"use client";

import { Component, PropsWithChildren } from "react";

import {
  createLocalAudioTrack,
  CreateLocalTracksOptions,
  createLocalVideoTrack,
  DataPacket_Kind,
  LocalParticipant,
  LocalTrack,
  Participant,
  RemoteParticipant,
  Room,
  RoomEvent,
  Track,
} from "livekit-client";

import { BehaviorSubject, Observable, Subject } from "rxjs";
import {
  AVSessionUpdateState,
  AVStorageMap,
  CanvasAction,
  LeaveMeetupResponse,
  MeetupActions,
  MeetupLiveSubject,
  MeetupParticipantMetadata,
  MeetupState,
} from "../../types";
import { decoder, encoder } from "../../utility/helpers";
import { MeetupContext } from "./meetup.context";
import { MeetupService } from "@av-meetup-core/services";
import { JoinMeetupResponse } from "@av-meetup-core/schemas";
import { BrowserStorage } from "@av-meetup-core/utility";
import {
  AVMeetup,
  AVPermissions,
  ChangeLayoutInput,
} from "@av-meetup-core/types";

interface MeetupProviderProps {
  token: string;
  tenantId: string;
}

interface State {
  externalState: MeetupState;
  permissions: AVPermissions;
}

export class MeetupProvider extends Component<
  PropsWithChildren<MeetupProviderProps>,
  State
> {
  state: State = {
    externalState: {
      room: undefined,
      isCameraEnabled: false,
      isMicrophoneEnabled: false,
      isScreenShared: false,
      isCanvasStarted: false,
      remoteParticipant: [],
      localParticipant: undefined,
      isAuthenticated: false,
      isConnected: false,
      isActive: false,
      activeDeviceMap: {
        camera: undefined,
        microphone: undefined,
        speaker: undefined,
      },
      localTracks: [],
      layout: "grid",
      pinnedSpeakers: [],
      presenters: [],
    },
    permissions: {
      canAddParticipants: false,
      canRemoveParticipants: false,
      canCloseMeetForAll: false,
      canEnableCamera: false,
      canDisableCamera: false,
      canEnableMicrophone: false,
      canDisableMicrophone: false,
      canMuteParticipantAudio: false,
      canMuteParticipantVideo: false,
      canPassMic: false,
      canPassVideo: false,
      canShareScreen: false,
      canManageBreakoutRooms: false,
      canCreateShelf: false,
      canAddToShelf: false,
      canManageLayouts: false,
      canAddOffers: false,
      canCreateBlog: false,
      canCreateCanvasPages: false,
    },
  };
  private readonly localStorage = new BrowserStorage<AVStorageMap>(
    localStorage,
  );
  private readonly storage = new BrowserStorage<AVStorageMap>(sessionStorage);
  private readonly lockKey = "meetup-operations-lock";
  private readonly meetupService: MeetupService;
  subjects: MeetupLiveSubject = {
    roomDisconnect: new Subject<string>(),
  };
  get room() {
    return this.state.externalState.room;
  }

  get isConnected() {
    return this.state.externalState.isConnected;
  }

  constructor(props: MeetupProviderProps) {
    super(props);
    const participantSession = this.storage.getItem("session-state");
    if (participantSession) {
      this.state.externalState.isActive = true;
      this.state.externalState.isCameraEnabled =
        participantSession.isCameraEnabled;
      this.state.externalState.isMicrophoneEnabled =
        participantSession.isMicrophoneEnabled;
    }

    this.meetupService = new MeetupService(props.token, props.tenantId);

    this.actions = {
      changeLayout: this.changeLayout.bind(this),
      getLocalTracks: this.getLocalTracks.bind(this),
      joinMeetup: this.joinMeetup.bind(this),
      exitForAll: this.exitForAll.bind(this),
      leaveMeetup: this.leaveMeetup.bind(this),
      enableCamera: this.enableCamera.bind(this),
      disableCamera: this.disableCamera.bind(this),
      enableMicrophone: this.enableMicrophone.bind(this),
      disableMicrophone: this.disableMicrophone.bind(this),
      startScreenShare: this.enableScreenShare.bind(this),
      stopScreenShare: this.disableScreenShare.bind(this),
      enableCanvas: this.enableCanvas.bind(this),
      disableCanvas: this.disableCanvas.bind(this),
      switchCameraDevice: this.switchCameraDevice.bind(this),
      switchMicrophoneDevice: this.switchMicrophoneDevice.bind(this),
      switchSpeakerDevice: this.switchSpeakerDevice.bind(this),
    };
  }

  async componentDidUpdate(prevProps: PropsWithChildren<MeetupProviderProps>) {
    if (
      prevProps.token !== this.props.token ||
      prevProps.tenantId !== this.props.tenantId
    ) {
      this.meetupService.update(this.props.token, this.props.tenantId);
    }
  }

  async componentDidMount() {
    const participantSession = this.storage.getItem("session-state");
    this.meetupService.update(this.props.token, this.props.tenantId);
    if (participantSession) {
      this.setState((prevState) => ({
        externalState: {
          ...prevState.externalState,
          isActive: true,
          isCameraEnabled: participantSession.isCameraEnabled,
          isMicrophoneEnabled: participantSession.isMicrophoneEnabled,
          activeDeviceMap: {
            camera: participantSession.defaultCamera,
            microphone: participantSession.defaultMicrophone,
            speaker: participantSession.defaultSpeaker,
          },
        },
      }));
    }
  }

  private async getDevices() {
    const audioInput = await Room.getLocalDevices("audioinput", true);
    const audioOutput = await Room.getLocalDevices("audiooutput", true);
    const videoInput = await Room.getLocalDevices("videoinput", true);

    return {
      audioInput,
      audioOutput,
      videoInput,
    };
  }

  private async joinMeetup(
    id: string,
    spaceId: string,
  ): Promise<JoinMeetupResponse["joinMeetup"]> {
    {
      try {
        const participantSession = this.localStorage.getItem("session-state");
        const audioInputDevices = await Room.getLocalDevices("audioinput", false);
        const videoInputDevices = await Room.getLocalDevices("videoinput", false);

        console.log(audioInputDevices)
        console.log(videoInputDevices)
// Check if audio and video devices are available
        const isMicrophoneAvailable = audioInputDevices && audioInputDevices[0].deviceId !== '';
        const isCameraAvailable = videoInputDevices && videoInputDevices[0].deviceId !== '';

// Update state with the correct values based on available devices
        this.setState((prevState) => ({
          externalState: {
            ...prevState.externalState,
            isCameraEnabled: isCameraAvailable && (participantSession?.isCameraEnabled ?? false),
            isMicrophoneEnabled: isMicrophoneAvailable && (participantSession?.isMicrophoneEnabled ?? false),
            activeDeviceMap: {
              ...prevState.externalState.activeDeviceMap,
              camera: participantSession?.defaultCamera,
              microphone: participantSession?.defaultMicrophone,
              speaker: participantSession?.defaultSpeaker,
            },
          },
        }));

// Update session state with camera and microphone availability
        this.updateSessionState({
          isCameraEnabled: isCameraAvailable && (participantSession?.isCameraEnabled ?? false),
          isMicrophoneEnabled: isMicrophoneAvailable && (participantSession?.isMicrophoneEnabled ?? false),
          defaultCamera: participantSession?.defaultCamera,
          defaultMicrophone: participantSession?.defaultMicrophone,
          defaultSpeaker: participantSession?.defaultSpeaker,
        });

        const response = await this.meetupService.joinMeetup(id, spaceId);
        console.log("checking response", response);
        if (response) {
          const {
            permissions,
            tokenResponse: { token, serverUri },
          } = response;

          await this.connectRoom(serverUri, token);

          // Update state with connection information and permissions
          this.setState((prevState) => ({
            externalState: {
              ...prevState.externalState,
              isConnected: true,
              isActive: true,
            },
            permissions: {
              ...prevState.permissions,
              ...permissions,
            },
          }));

          return response;
        }

        return response;
      } catch (error) {
        console.log("Failed to join meetup:", error);

        console.error("Failed to join meetup:", error);
        throw error;
      }
    }
  }

  private async leaveMeetup(): Promise<LeaveMeetupResponse> {
    return navigator.locks.request(this.lockKey, async () => {
      const { localParticipant, remoteParticipant, localTracks } =
        this.state.externalState;
      const participants = [localParticipant, ...remoteParticipant];

      let userInfo: MeetupParticipantMetadata | undefined;

      if (localParticipant?.metadata) {
        try {
          userInfo = JSON.parse(
            localParticipant.metadata,
          ) as MeetupParticipantMetadata;
        } catch (error) {
          console.error("Error parsing localParticipant metadata:", error);
          userInfo = undefined;
        }
      }

      if (userInfo?.role === "Host") {
        const hostCount = participants.filter((participant) => {
          try {
            if (participant?.metadata) {
              const participantInfo = JSON.parse(
                participant.metadata,
              ) as MeetupParticipantMetadata;
              return participantInfo.role === "Host";
            }
          } catch (error) {
            console.error("Error parsing participant metadata:", error);
            return false;
          }
        }).length;

        if (hostCount > 1) {
          localTracks.forEach((track) => {
            track.stop();
          });
          this.storage.setItem("session-state", {
            isCameraEnabled: false,
            isMicrophoneEnabled: false,
          });

          this.setState((prevState) => ({
            externalState: {
              ...prevState.externalState,
              isConnected: false,
              isCameraEnabled: false,
              isMicrophoneEnabled: false,
              isCanvasStarted: false,
              isScreenShared: false,
            },
          }));

          await this.disconnectRoom();
          this.handleDisconnect();
          return {
            state: true,
            message: "More than one host detected, leaving meetup.",
          };
        } else if (hostCount === 1 && participants.length === 1) {
          localTracks.forEach((track) => {
            track.stop();
          });
          this.storage.setItem("session-state", {
            isCameraEnabled: false,
            isMicrophoneEnabled: false,
          });

          this.setState((prevState) => ({
            externalState: {
              ...prevState.externalState,
              isConnected: false,
              isCameraEnabled: false,
              isMicrophoneEnabled: false,
              isCanvasStarted: false,
              isScreenShared: false,
            },
          }));

          await this.disconnectRoom();
          this.handleDisconnect();

          return {
            state: true,
            message: "More than one host detected, leaving meetup.",
          };
        } else {
          console.error("Cannot leave. You are the only host in the meetup.");
          return {
            state: false,
            message: "Cannot leave. You are the only host in the meetup.",
          };
        }
      } else {
        this.state.externalState.localTracks.forEach((track) => {
          track.stop();
        });
        this.storage.setItem("session-state", {
          isCameraEnabled: false,
          isMicrophoneEnabled: false,
        });
        this.setState((prevState) => ({
          externalState: {
            ...prevState.externalState,
            isConnected: false,
            isCameraEnabled: false,
            isMicrophoneEnabled: false,
            isCanvasStarted: false,
            isScreenShared: false,
          },
        }));

        await this.disconnectRoom();
        this.handleDisconnect();

        return { state: true, message: "Left meeting successfully" };
      }
    });
  }

  async componentWillUnmount() {
    this.cleanupLocalTracks();
    await this.disconnectRoom();
  }

  cleanupLocalTracks() {
    console.log("Cleaning up local tracks");
    if (this.state.externalState.localTracks.length)
      this.state.externalState.localTracks.forEach((track) => {
        track.mediaStreamTrack.stop();
        track.stop();
      });
  }

  async disconnectRoom() {
    if (this.state.externalState.room) {
      await this.state.externalState.room.disconnect(true);
      this.setState((prevState) => ({
        externalState: {
          ...prevState.externalState,
          room: undefined,
        },
      }));
    }
  }

  updateSessionState({
    isCameraEnabled,
    isMicrophoneEnabled,
    defaultCamera,
    defaultMicrophone,
    defaultSpeaker,
  }: AVSessionUpdateState) {
    this.storage.setItem("session-state", {
      isCameraEnabled:
        isCameraEnabled ?? this.state.externalState.isCameraEnabled,
      isMicrophoneEnabled:
        isMicrophoneEnabled ?? this.state.externalState.isMicrophoneEnabled,
      defaultCamera:
        defaultCamera ?? this.state.externalState.activeDeviceMap.camera,
      defaultMicrophone:
        defaultMicrophone ??
        this.state.externalState.activeDeviceMap.microphone,
      defaultSpeaker:
        defaultSpeaker ?? this.state.externalState.activeDeviceMap.speaker,
    });
  }

  async getLocalTracks(): Promise<LocalTrack[]> {
    const { localTracks } = this.state.externalState;
    return localTracks;
  }

  async getVideoTrackById(deviceId: string): Promise<LocalTrack | undefined> {
    if (this.room) {
      const options: CreateLocalTracksOptions = {
        video: { deviceId: { exact: deviceId } },
      };
      const localTracks =
        await this.room?.localParticipant.createTracks(options);
      return localTracks.find((item) => item.kind === Track.Kind.Video);
    }
    return undefined;
  }
  async getAudioTrackById(deviceId: string): Promise<LocalTrack | undefined> {
    if (this.room) {
      const options: CreateLocalTracksOptions = {
        audio: { deviceId: { exact: deviceId } },
      };
      const localTracks =
        await this.room?.localParticipant.createTracks(options);
      return localTracks.find((item) => item.kind === Track.Kind.Audio);
    }
    return undefined;
  }

  async getRoom(): Promise<{
    room: Room;
  }> {
    return new Promise<{ room: Room }>(async (resolve) => {
      if (
        this.state.externalState.room &&
        this.state.externalState.localTracks.length
      ) {
        resolve({
          room: this.state.externalState.room,
        });
        return;
      }

      const room =
        this.state.externalState.room ??
        new Room({
          stopLocalTrackOnUnpublish: true,
        });

      this.setState(
        (state) => ({
          externalState: {
            ...state.externalState,
            room,
          },
        }),
        () => {
          resolve({
            room,
          });
        },
      );
    });
  }

  async setupRoomAndTracks(): Promise<{
    room: Room;
    localTracks: LocalTrack[];
  }> {
    return new Promise(async (resolve) => {
      let { room, localTracks } = this.state.externalState;

      // Initialize room if it doesn't exist
      room = room || new Room({ stopLocalTrackOnUnpublish: true });
      const participantSession = this.storage.getItem("session-state");

      const audioEnabled = this.state.externalState.isMicrophoneEnabled;
      const videoEnabled = this.state.externalState.isCameraEnabled;

      // Resolve early if neither camera nor microphone is enabled
      if (!audioEnabled && !videoEnabled) {
        console.log("User joining without camera or microphone.");
        this.setState(
          (state) => ({
            externalState: {
              ...state.externalState,
              room,
              localTracks: [],
            },
          }),
          () => resolve({ room, localTracks: [] }),
        );
        return;
      }

      try {
        // Request permission to access devices
        await navigator.mediaDevices.getUserMedia({
          audio: audioEnabled,
          video: videoEnabled,
        });
      } catch (error) {
        console.error("Permission denied or no devices available.", error);
        // Resolve with no tracks if permission is denied
        this.setState(
          (state) => ({
            externalState: {
              ...state.externalState,
              room,
              localTracks: [],
              isCameraEnabled: false,
              isMicrophoneEnabled: false,
            },
          }),
          () => resolve({ room, localTracks: [] }),
        );
        return;
      }

      // Device detection and track creation logic
      const audioInputDevices = await Room.getLocalDevices("audioinput", false);
      const videoInputDevices = await Room.getLocalDevices("videoinput", false);
      const audioDevice = audioInputDevices[0];
      const videoDevice = videoInputDevices[0];

      const options: CreateLocalTracksOptions = {
        audio: audioEnabled && audioDevice.deviceId !== ''
          ? {
            deviceId: {
              exact:
                participantSession?.defaultMicrophone ??
                audioDevice?.deviceId,
            },
          }
          : false,
        video: videoEnabled && videoDevice.deviceId !== ''
          ? {
            deviceId: {
              exact:
                participantSession?.defaultCamera ?? videoDevice?.deviceId,
            },
          }
          : false,
      };

      const newTracks = await room.localParticipant.createTracks(options);

      this.setState(
        (state) => ({
          externalState: {
            ...state.externalState,
            room,
            localTracks: newTracks,
          },
        }),
        () => resolve({ room, localTracks: newTracks }),
      );
    });
  }



  async connectRoom(serverUri: string, token: string) {
    try {
      const { room, localTracks } = await this.setupRoomAndTracks();

      if (room) {
        this.roomConnectListeners(room);
        await room.connect(serverUri, token, { autoSubscribe: true });

        for (const track of localTracks) {
          if (track.kind === Track.Kind.Video && !track.isMuted) {
            await room.localParticipant.publishTrack(track);
          } else if (track.kind === Track.Kind.Audio && !track.isMuted) {
            await room.localParticipant.publishTrack(track);
          }
        }

        this.setState((prevState) => ({
          externalState: {
            ...prevState.externalState,
            localParticipant: room.localParticipant,
            isCameraEnabled: room.localParticipant.isCameraEnabled,
            isMicrophoneEnabled: room.localParticipant.isMicrophoneEnabled,
          },
        }));
      }
    } catch (error) {
      console.error("Error connecting room:", error);
    }
  }

  roomConnectListeners = (room: Room) => {
    console.log("Attaching room listeners:", room);
    if (!room) return;

    room.once(RoomEvent.Disconnected, (reason) => {
      console.log("Room Disconnected => ", reason);
      this.detachRoomListeners(room);
    });

    this.attachRoomListeners(room);
  };

  disconnectHandler = () => {
    this.subjects.roomDisconnect.next("disconnect");
  };

  attachRoomListeners(room: Room) {
    room
      .on(RoomEvent.Connected, this.onParticipantsChanged)
      .on(RoomEvent.Disconnected, this.disconnectHandler)
      .on(RoomEvent.ParticipantConnected, this.onParticipantsChanged)
      .on(RoomEvent.ParticipantDisconnected, this.onParticipantsChanged)
      .on(RoomEvent.TrackMuted, this.onParticipantsChanged)
      .on(RoomEvent.TrackUnmuted, this.onParticipantsChanged)
      .on(RoomEvent.TrackPublished, this.onParticipantsChanged)
      .on(RoomEvent.TrackUnpublished, this.onParticipantsChanged)
      .on(RoomEvent.TrackSubscribed, this.onParticipantsChanged)
      .on(RoomEvent.TrackUnsubscribed, this.onParticipantsChanged)
      .on(RoomEvent.LocalTrackPublished, this.onParticipantsChanged)
      .on(RoomEvent.LocalTrackUnpublished, this.onParticipantsChanged)
      .on(RoomEvent.LocalAudioSilenceDetected, this.onParticipantsChanged)
      .on(RoomEvent.LocalTrackSubscribed, this.onParticipantsChanged)
      .on(RoomEvent.AudioPlaybackStatusChanged, this.onParticipantsChanged)
      .on(RoomEvent.ParticipantMetadataChanged, this.onParticipantsChanged)
      .on(RoomEvent.ActiveDeviceChanged, this.onParticipantsChanged)
      .on(RoomEvent.RoomMetadataChanged, this.onParticipantsChanged);
  }

  detachRoomListeners(room: Room) {
    room
      .off(RoomEvent.Connected, this.onParticipantsChanged)
      .off(RoomEvent.Disconnected, this.disconnectHandler)
      .off(RoomEvent.ParticipantConnected, this.onParticipantsChanged)
      .off(RoomEvent.ParticipantDisconnected, this.onParticipantsChanged)
      .off(RoomEvent.TrackMuted, this.onParticipantsChanged)
      .off(RoomEvent.TrackUnmuted, this.onParticipantsChanged)
      .off(RoomEvent.TrackPublished, this.onParticipantsChanged)
      .off(RoomEvent.TrackUnpublished, this.onParticipantsChanged)
      .off(RoomEvent.TrackSubscribed, this.onParticipantsChanged)
      .off(RoomEvent.TrackUnsubscribed, this.onParticipantsChanged)
      .off(RoomEvent.LocalTrackPublished, this.onParticipantsChanged)
      .off(RoomEvent.LocalTrackUnpublished, this.onParticipantsChanged)
      .off(RoomEvent.LocalTrackSubscribed, this.onParticipantsChanged)
      .off(RoomEvent.LocalAudioSilenceDetected, this.onParticipantsChanged)
      .off(RoomEvent.AudioPlaybackStatusChanged, this.onParticipantsChanged)
      .off(RoomEvent.ParticipantMetadataChanged, this.onParticipantsChanged)
      .off(RoomEvent.ActiveDeviceChanged, this.onParticipantsChanged)
      .off(RoomEvent.RoomMetadataChanged, this.onParticipantsChanged);

    this.state.externalState.localTracks.forEach((item) => item.stop());

    this.setState((state) => ({
      externalState: {
        ...state.externalState,
        isConnected: false,
        localTracks: [],
        room: undefined,
      },
    }));
  }


  updatePresenters = (
    localParticipant: LocalParticipant,
    remoteParticipants: RemoteParticipant[],
  ) => {
    const participants = [localParticipant, ...remoteParticipants];

    const presenters: Participant[] = [];

    participants.map((participant) => {
      if (participant?.isScreenShareEnabled) {
        presenters.push(participant);
      }
    });

    this.setState((prevState) => ({
      externalState: {
        ...prevState.externalState,
        presenters: presenters ?? [],
      },
    }));
  };

  onParticipantsChanged = async () => {
    const { room, isCanvasStarted, localParticipant, remoteParticipant } =
      this.state.externalState;

    const metadata = room?.metadata;
    let updatedMetadata: { layout: string; pinnedSpeakers: string[] };
    if (metadata) {
      updatedMetadata = JSON.parse(metadata);
      if (!updatedMetadata.layout) {
        updatedMetadata.layout = "grid";
      }
    } else {
      updatedMetadata = {
        layout: "grid",
        pinnedSpeakers: [],
      };
    }

    if (!room || typeof room !== "object") {
      console.error("Room is not an object or is undefined:", room);
      return;
    }

    const remotes = room.remoteParticipants
      ? Array.from(room.remoteParticipants.values())
      : [];

    // Notify the new participants about the current whiteboard state
    if (isCanvasStarted && room.localParticipant) {
      const whiteboardStateData = encoder.encode(
        JSON.stringify({ isCanvasStarted }),
      );
      await room.localParticipant.publishData(whiteboardStateData, {
        topic: "whiteboardState",
      });
    }

    if (localParticipant)
      this.updatePresenters(localParticipant, remoteParticipant);

    console.log(
      "Participants changed:",
      {
        localParticipant: room.localParticipant,
        isCameraEnabled: room.localParticipant.isCameraEnabled,
        isMicrophoneEnabled: room.localParticipant.isMicrophoneEnabled,
        isScreenShared: room.localParticipant.isScreenShareEnabled,
      },
      room,
    );

    this.setState((prevState) => ({
      externalState: {
        ...prevState.externalState,
        localParticipant: room.localParticipant,
        isCameraEnabled: room.localParticipant.isCameraEnabled,
        isMicrophoneEnabled: room.localParticipant.isMicrophoneEnabled,
        isScreenShared: room.localParticipant.isScreenShareEnabled,
        remoteParticipant: remotes,
        layout: updatedMetadata.layout ?? "grid",
        pinnedSpeakers: updatedMetadata.pinnedSpeakers ?? [],
      },
    }));
  };

  switchCameraDevice = async (deviceId: string) => {
    return navigator.locks.request(this.lockKey, async () => {
      const videoTrack = await this.getVideoTrackById(deviceId);
      const localTracks = this.state.externalState.localTracks;
      const oldVideoTrack = localTracks.find(
        (item) => item.kind === Track.Kind.Video,
      );

      if (videoTrack) {
        if (this.room && this.room.localParticipant && this.isConnected) {
          await this.room.localParticipant.publishTrack(videoTrack);

          if (oldVideoTrack) {
            await this.room.localParticipant.unpublishTrack(oldVideoTrack);
          }

          if (!this.room.localParticipant.isCameraEnabled) {
            await this.room.localParticipant.setCameraEnabled(true);
          }
        }

        if (oldVideoTrack) {
          oldVideoTrack.stop();
        }

        this.setState((state) => {
          const localTracks = state.externalState.localTracks.filter(
            (item) => item.kind !== Track.Kind.Video,
          );
          localTracks.push(videoTrack);

          return {
            externalState: {
              ...state.externalState,
              localTracks: localTracks,
              activeDeviceMap: {
                ...state.externalState.activeDeviceMap,
                camera: deviceId,
              },
            },
          };
        });
        this.updateSessionState({
          defaultCamera: deviceId,
        });
      }
    });
  };

  switchMicrophoneDevice = async (deviceId: string) => {
    return navigator.locks.request(this.lockKey, async () => {
      const audioTrack = await this.getAudioTrackById(deviceId);
      const localTracks = this.state.externalState.localTracks;
      const oldAudioTrack = localTracks.find(
        (item) => item.kind === Track.Kind.Audio,
      );

      if (audioTrack) {
        if (this.room && this.room.localParticipant && this.isConnected) {
          await this.room.localParticipant.publishTrack(audioTrack);

          if (oldAudioTrack) {
            await this.room.localParticipant.unpublishTrack(oldAudioTrack);
          }

          if (!this.room.localParticipant.isMicrophoneEnabled) {
            await this.room.localParticipant.setMicrophoneEnabled(true);
          }
        }

        if (oldAudioTrack) {
          oldAudioTrack.stop();
        }

        this.setState((state) => {
          const localTracks = state.externalState.localTracks.filter(
            (item) => item.kind !== Track.Kind.Audio,
          );
          localTracks.push(audioTrack);

          return {
            externalState: {
              ...state.externalState,
              localTracks: localTracks,
              activeDeviceMap: {
                ...state.externalState.activeDeviceMap,
                microphone: deviceId,
              },
            },
          };
        });
        this.updateSessionState({
          defaultMicrophone: deviceId,
        });
      }
    });
  };

  switchSpeakerDevice = async (deviceId: string) => {
    return navigator.locks.request(this.lockKey, async () => {
      const { room, remoteParticipant } = this.state.externalState;
      if (room && remoteParticipant) {
        remoteParticipant.forEach((participant) => {
          participant.setAudioOutput({
            deviceId,
          });
        });
      }
      this.setState((prevState) => ({
        externalState: {
          ...prevState.externalState,
          activeDeviceMap: {
            speaker: deviceId,
          },
        },
      }));
      this.updateSessionState({
        defaultSpeaker: deviceId,
      });
    });
  };

  async enableCamera() {
    const participantSession = this.storage.getItem("session-state");
    const videoInputDevices = await Room.getLocalDevices("videoinput", true);
    const videoDevice = videoInputDevices[0];

    const { room, localTracks } = this.state.externalState;
    console.log('checing if room exists', room)
    if (!room) return;

    const videoTrack = await createLocalVideoTrack({
      deviceId: {
        exact: participantSession?.defaultCamera ?? videoDevice?.deviceId,
      },
    });

    for (const track of localTracks) {
      if (track.kind === Track.Kind.Video) {
        await room.localParticipant.unpublishTrack(track);
        track.stop();
      }
    }

    const newTracks = localTracks.filter(
      (track) => track.kind !== Track.Kind.Video,
    );

    if (videoTrack) {
      await room.localParticipant.publishTrack(videoTrack);
      await room.localParticipant.setCameraEnabled(true);

      this.updateSessionState({ isCameraEnabled: true });
      this.setState((prevState) => ({
        externalState: {
          ...prevState.externalState,
          isCameraEnabled: true,
          localTracks: [...newTracks, videoTrack],
        },
      }));
    }
  }

  async disableCamera() {
    const { room, localTracks } = this.state.externalState;
    if (!room) return;
    for (const track of localTracks) {
      if (track.kind === Track.Kind.Video) {
        await room.localParticipant.unpublishTrack(track);
        track.stop();
      }
    }
    const newTracks = localTracks.filter(
      (track) => track.kind !== Track.Kind.Video,
    );

    await room.localParticipant.setCameraEnabled(false);
    this.updateSessionState({ isCameraEnabled: false });
    this.setState((prevState) => ({
      externalState: {
        ...prevState.externalState,
        isCameraEnabled: false,
        localTracks: [...newTracks],
      },
    }));
  }

  async enableMicrophone() {
    const participantSession = this.storage.getItem("session-state");

    const { room, localTracks } = this.state.externalState;
    if (!room) return;

    for (const track of localTracks) {
      if (track.kind === Track.Kind.Audio) {
        await room.localParticipant.unpublishTrack(track);
        track.stop();
      }
    }
    const audioInputDevices = await Room.getLocalDevices("audioinput", true);
    const audioDevice = audioInputDevices[0];

    const audioTrack = await createLocalAudioTrack({
      deviceId: {
        exact: participantSession?.defaultMicrophone ?? audioDevice?.deviceId,
      },
    });

    const newTracks = localTracks.filter(
      (track) => track.kind !== Track.Kind.Audio,
    );

    if (audioTrack) {
      await room.localParticipant.publishTrack(audioTrack);
      await room.localParticipant.setMicrophoneEnabled(true);

      this.updateSessionState({ isMicrophoneEnabled: true });
      this.setState((prevState) => ({
        externalState: {
          ...prevState.externalState,
          isMicrophoneEnabled: true,
          localTracks: [...newTracks, audioTrack],
        },
      }));
    }
  }

  async disableMicrophone() {
    const { room, localTracks } = this.state.externalState;
    if (!room) return;
    for (const track of localTracks) {
      if (track.kind === Track.Kind.Audio) {
        await room.localParticipant.unpublishTrack(track);
        track.stop();
      }
    }
    const newTracks = localTracks.filter(
      (track) => track.kind !== Track.Kind.Audio,
    );

    await room.localParticipant.setMicrophoneEnabled(false);
    this.updateSessionState({ isMicrophoneEnabled: false });
    this.setState((prevState) => ({
      externalState: {
        ...prevState.externalState,
        isMicrophoneEnabled: false,
        localTracks: [...newTracks],
      },
    }));
  }

  enableScreenShare = async () => {
    return navigator.locks.request(this.lockKey, async () => {
      if (this.state.permissions.canShareScreen) {
        console.log("🚀 ~ screen share enabled");

        const { room } = this.state.externalState;

        if (room && this.isConnected) {
          if (this.state.permissions.canShareScreen) {
            await room.localParticipant.setScreenShareEnabled(true);
            this.setState((prevState) => ({
              externalState: {
                ...prevState.externalState,
                isScreenShared: true,
              },
            }));
          }
        }
      } else {
        console.log("You do not have the permission to share the screen");
      }
    });
  };

  disableScreenShare = async () => {
    return navigator.locks.request(this.lockKey, async () => {
      console.log("🚀 ~ screen share disabled");
      const { room } = this.state.externalState;
      if (room && room.localParticipant) {
        await room.localParticipant.setScreenShareEnabled(false);
        this.setState((prevState) => ({
          externalState: {
            ...prevState.externalState,
            isScreenShared: false,
          },
        }));
      }
    });
  };

  enableCanvas = async () => {
    return navigator.locks.request(this.lockKey, async () => {
      this.setState((prevState) => ({
        externalState: {
          ...prevState.externalState,
          isCanvasStarted: true,
        },
      }));

      if (
        this.state.externalState.room &&
        this.state.externalState.localParticipant
      ) {
        const whiteboardStateData = encoder.encode(
          JSON.stringify({ isCanvasStarted: true }),
        );
        await this.state.externalState.localParticipant.publishData(
          whiteboardStateData,
          {
            topic: "whiteboardState",
          },
        );
      }
    });
  };
  disableCanvas = async () => {
    return navigator.locks.request(this.lockKey, async () => {
      this.setState((prevState) => ({
        externalState: {
          ...prevState.externalState,
          isCanvasStarted: false,
        },
      }));

      if (
        this.state.externalState.room &&
        this.state.externalState.localParticipant
      ) {
        const whiteboardStateData = encoder.encode(
          JSON.stringify({ isCanvasStarted: false }),
        );
        await this.state.externalState.localParticipant.publishData(
          whiteboardStateData,
          {
            topic: "whiteboardState",
          },
        );
      }
    });
  };

  handleDisconnect = async () => {
    if (this.state.externalState.room) {
      await this.state.externalState.room.disconnect(true);
      if (this.state.externalState.localTracks) {
        this.state.externalState.localTracks.forEach((item) => item.stop());
      }
      this.setState((prevState) => ({
        externalState: {
          ...prevState.externalState,
          localTracks: [],
          room: undefined,
        },
      }));
    }
  };

  exitForAll = async (meetupId: string) => {
    if (this.state.permissions.canCloseMeetForAll) {
      await this.meetupService.exitForAll(meetupId);
      this.setState((prevState) => ({
        externalState: {
          ...prevState.externalState,
          localTracks: [],
          room: undefined,
          pinnedSpeakers: [],
          presenters: [],
          localParticipant: undefined,
          remoteParticipant: [],
          isConnected: false,
          isScreenShared: false,
        },
      }));
    } else {
      console.log("Only owner can close the meeting for all");
    }
  };

  async changeLayout(data: ChangeLayoutInput): Promise<AVMeetup> {
    return this.meetupService.changeLayout(data);
  }

  private readonly actions: MeetupActions;
  render() {
    const { children } = this.props;

    return (
      <MeetupContext.Provider
        value={{
          state: this.state.externalState,
          actions: this.actions,
          permissions: this.state.permissions,
          subjects: this.subjects,
          service: this.meetupService,
        }}
      >
        {!!this.props.tenantId && !!this.props.token && <>{children}</>}
      </MeetupContext.Provider>
    );
  }
}
