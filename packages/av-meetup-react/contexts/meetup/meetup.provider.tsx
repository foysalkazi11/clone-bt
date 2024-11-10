"use client";

import { Component, PropsWithChildren } from "react";

import {
  CreateLocalTracksOptions,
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
  private readonly storage = new BrowserStorage<AVStorageMap>(localStorage);
  private readonly sessionStorage = new BrowserStorage<AVStorageMap>(
    sessionStorage,
  );

  private readonly meetupService: MeetupService;
  canvasSubject: BehaviorSubject<CanvasAction | undefined>;
  canvasObserver: Observable<CanvasAction | undefined>;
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

    this.canvasSubject = new BehaviorSubject<CanvasAction | undefined>(
      undefined,
    );
    this.canvasObserver = this.canvasSubject.asObservable();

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
      updateCanvasSubject: this.updateCanvasSubject.bind(this),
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

  updateCanvasSubject = (newCanvasData: CanvasAction) => {
    this.canvasSubject.next(newCanvasData);
  };

  private async joinMeetup(
    id: string,
    spaceId: string,
  ): Promise<JoinMeetupResponse["joinMeetup"]> {
    try {
      const participantSession = this.storage.getItem("session-state");
      const response = await this.meetupService.joinMeetup(id, spaceId);

      if (participantSession?.isCameraEnabled)
        this.setState((prevState) => ({
          externalState: {
            ...prevState.externalState,
            isCameraEnabled: participantSession?.isCameraEnabled,
          },
        }));

      if (participantSession?.isMicrophoneEnabled)
        this.setState((prevState) => ({
          externalState: {
            ...prevState.externalState,
            isMicrophoneEnabled: participantSession?.isMicrophoneEnabled,
          },
        }));

      if (participantSession?.defaultCamera) {
        this.setState((prevState) => ({
          externalState: {
            ...prevState.externalState,
            activeDeviceMap: {
              ...prevState.externalState.activeDeviceMap,
              camera: participantSession.defaultCamera,
            },
          },
        }));
      }

      if (participantSession?.defaultMicrophone) {
        this.setState((prevState) => ({
          externalState: {
            ...prevState.externalState,
            activeDeviceMap: {
              ...prevState.externalState.activeDeviceMap,
              microphone: participantSession.defaultMicrophone,
            },
          },
        }));
      }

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
          },
          permissions: {
            ...prevState.permissions,
            ...permissions,
          },
        }));

        if (
          participantSession?.isMicrophoneEnabled &&
          participantSession?.isCameraEnabled
        ) {
          await this.getRoomAndLocalTracks();
        } else if (
          !participantSession?.isMicrophoneEnabled &&
          participantSession?.isCameraEnabled
        ) {
          await this.enableCamera();
        } else if (
          participantSession?.isMicrophoneEnabled &&
          !participantSession?.isCameraEnabled
        ) {
          await this.enableMicrophone();
        }

        this.setState((prevState) => ({
          externalState: {
            ...prevState.externalState,
            isActive: true,
          },
        }));

        return response;
      }

      return response;
    } catch (error) {
      console.error("Failed to join meetup:", error);
      throw error; // Re-throw to let the caller handle it
    }
  }

  private async leaveMeetup(): Promise<LeaveMeetupResponse> {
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
    const { localTracks } = await this.getRoomAndLocalTracks();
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

  async getRoomAndLocalTracks(): Promise<{
    room: Room;
    localTracks: LocalTrack[];
  }> {
    return new Promise<{ room: Room; localTracks: LocalTrack[] }>(
      async (resolve) => {
        if (
          this.state.externalState.room &&
          this.state.externalState.localTracks.length
        ) {
          resolve({
            room: this.state.externalState.room,
            localTracks: this.state.externalState.localTracks,
          });
          return;
        }

        const room =
          this.state.externalState.room ??
          new Room({
            stopLocalTrackOnUnpublish: true,
          });
        const participantSession = this.storage.getItem("session-state");
        const audioInputDevices = await Room.getLocalDevices(
          "audioinput",
          true,
        );
        const videoInputDevices = await Room.getLocalDevices(
          "videoinput",
          true,
        );
        const audioDevice = audioInputDevices.length
          ? audioInputDevices[0]
          : undefined;
        const videoDevice = videoInputDevices.length
          ? videoInputDevices[0]
          : undefined;

        const options: CreateLocalTracksOptions = {
          video: {
            deviceId: {
              exact: participantSession?.defaultCamera ?? videoDevice?.deviceId,
            },
          },
          audio: {
            deviceId: {
              exact:
                participantSession?.defaultMicrophone ?? audioDevice?.deviceId,
            },
          },
        };
        const localTracks = await room.localParticipant.createTracks(options);
        const videoTrack = localTracks.find(
          (item) => item.kind === Track.Kind.Video,
        );
        const isCameraEnabled = videoTrack ? !videoTrack.isMuted : false;
        const audioTrack = localTracks.find(
          (item) => item.kind === Track.Kind.Audio,
        );
        const isMicrophoneEnabled = audioTrack ? !audioTrack.isMuted : false;

        this.updateSessionState({
          isCameraEnabled,
          isMicrophoneEnabled,
          defaultCamera:
            participantSession?.defaultCamera ?? videoDevice?.deviceId,
          defaultMicrophone:
            participantSession?.defaultMicrophone ?? audioDevice?.deviceId,
        });
        this.setState(
          (state) => ({
            externalState: {
              ...state.externalState,
              room,
              localTracks,
              isCameraEnabled: isCameraEnabled,
              isMicrophoneEnabled: isMicrophoneEnabled,
              activeDeviceMap: {
                camera:
                  participantSession?.defaultCamera ?? videoDevice?.deviceId,
                microphone:
                  participantSession?.defaultMicrophone ??
                  audioDevice?.deviceId,
              },
            },
          }),
          () => {
            resolve({
              room,
              localTracks,
            });
          },
        );
      },
    );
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

  async setVideoTracks(): Promise<{
    room: Room;
    localTracks: LocalTrack[];
  }> {
    return new Promise<{ room: Room; localTracks: LocalTrack[] }>(
      async (resolve) => {
        const { room: existingRoom, localTracks: existingLocalTracks } =
          this.state.externalState;

        // Check if room and video track already exist
        if (existingRoom && existingLocalTracks.length) {
          const videoTrack = existingLocalTracks.find(
            (item) => item.kind === Track.Kind.Video,
          );

          // If video track exists, resolve with existing values
          if (videoTrack) {
            resolve({
              room: existingRoom,
              localTracks: existingLocalTracks,
            });
            return;
          }
        }

        // Create a new room if not existing
        const room =
          existingRoom ?? new Room({ stopLocalTrackOnUnpublish: true });

        // Get video devices
        const videoInputDevices = await Room.getLocalDevices(
          "videoinput",
          true,
        );
        const videoDevice = videoInputDevices.length
          ? videoInputDevices[0]
          : undefined;

        const participantSession = this.storage.getItem("session-state");
        const options: CreateLocalTracksOptions = {
          video: {
            deviceId: {
              exact: participantSession?.defaultCamera ?? videoDevice?.deviceId,
            },
          },
        };
        // Create new video track
        const newVideoTracks =
          await room.localParticipant.createTracks(options);
        const videoTrack = newVideoTracks.find(
          (item) => item.kind === Track.Kind.Video,
        );
        const isCameraEnabled = videoTrack ? !videoTrack.isMuted : false;
        this.updateSessionState({
          isCameraEnabled,
          defaultCamera:
            participantSession?.defaultCamera ?? videoDevice?.deviceId,
        });
        const localTracks = [...existingLocalTracks, ...newVideoTracks];

        // Update state and resolve
        this.setState(
          (state) => ({
            externalState: {
              ...state.externalState,
              room,
              localTracks,
              isCameraEnabled,
              activeDeviceMap: {
                ...state.externalState.activeDeviceMap,
                camera:
                  participantSession?.defaultCamera ?? videoDevice?.deviceId,
              },
            },
          }),
          () => {
            resolve({
              room,
              localTracks,
            });
          },
        );
      },
    );
  }

  async setAudioTracks(): Promise<{
    room: Room;
    localTracks: LocalTrack[];
  }> {
    return new Promise<{ room: Room; localTracks: LocalTrack[] }>(
      async (resolve) => {
        const { room: existingRoom, localTracks: existingLocalTracks } =
          this.state.externalState;

        // Check if room and audio track already exist
        if (existingRoom && existingLocalTracks.length) {
          const audioTrack = existingLocalTracks.find(
            (item) => item.kind === Track.Kind.Audio,
          );

          // If audio track exists, resolve with existing values
          if (audioTrack) {
            resolve({
              room: existingRoom,
              localTracks: existingLocalTracks,
            });
            return;
          }
        }
        const participantSession = this.storage.getItem("session-state");
        // Create a new room if not existing
        const room =
          existingRoom ?? new Room({ stopLocalTrackOnUnpublish: true });

        // Get audio devices
        const audioInputDevices = await Room.getLocalDevices(
          "audioinput",
          true,
        );
        const audioDevice = audioInputDevices.length
          ? audioInputDevices[0]
          : undefined;

        const options: CreateLocalTracksOptions = {
          audio: {
            deviceId: {
              exact:
                participantSession?.defaultMicrophone ?? audioDevice?.deviceId,
            },
          },
        };

        // Create new audio track
        const newAudioTracks =
          await room.localParticipant.createTracks(options);
        const audioTrack = newAudioTracks.find(
          (item) => item.kind === Track.Kind.Audio,
        );
        const isMicrophoneEnabled = audioTrack ? !audioTrack.isMuted : false;
        this.updateSessionState({
          isMicrophoneEnabled,
          defaultMicrophone:
            participantSession?.defaultMicrophone ?? audioDevice?.deviceId,
        });
        const localTracks = [...existingLocalTracks, ...newAudioTracks];

        // Update state and resolve
        this.setState(
          (state) => ({
            externalState: {
              ...state.externalState,
              room,
              localTracks,
              isMicrophoneEnabled,
              activeDeviceMap: {
                ...state.externalState.activeDeviceMap,
                microphone:
                  participantSession?.defaultMicrophone ??
                  audioDevice?.deviceId,
              },
            },
          }),
          () => {
            resolve({
              room,
              localTracks,
            });
          },
        );
      },
    );
  }

  connectRoom = async (serverUri: string, token: string) => {
    try {
      let room;
      let localTracks;

      console.log("checking camera", this.state.externalState.isCameraEnabled);
      console.log(
        "checking microphone",
        this.state.externalState.isMicrophoneEnabled,
      );
      console.log(this.state.externalState.isCameraEnabled);
      if (
        this.state.externalState.isCameraEnabled &&
        this.state.externalState.isMicrophoneEnabled
      ) {
        const { room: newRoom, localTracks: newTracks } =
          await this.getRoomAndLocalTracks();
        room = newRoom;
        localTracks = newTracks;
        console.log("inside if");
      } else if (
        this.state.externalState.isCameraEnabled &&
        !this.state.externalState.isMicrophoneEnabled
      ) {
        const { room: newRoom, localTracks: newTracks } =
          await this.setVideoTracks();
        room = newRoom;
        localTracks = newTracks;
        console.log("inside else if for camera");
      } else if (
        this.state.externalState.isMicrophoneEnabled &&
        !this.state.externalState.isCameraEnabled
      ) {
        const { room: newRoom, localTracks: newTracks } =
          await this.setAudioTracks();
        room = newRoom;
        localTracks = newTracks;
        console.log("inside else if for microphone");
      } else {
        const { room: newRoom } = await this.getRoom();
        room = newRoom;
        console.log("inside else if both are not on");
      }

      if (room) {
        this.roomConnectListeners(room);
        await room.connect(serverUri, token, {
          autoSubscribe: true,
        });

        if (localTracks) {
          const videoTrack = localTracks.find(
            (item) => item.source === Track.Source.Camera,
          );
          if (videoTrack) {
            await room.localParticipant.publishTrack(videoTrack);
          } else {
            await room.localParticipant.setCameraEnabled(false);
            this.updateSessionState({
              isCameraEnabled: false,
            });
          }

          const audioTrack = localTracks.find(
            (item) => item.source === Track.Source.Microphone,
          );

          if (audioTrack) {
            await room.localParticipant.publishTrack(audioTrack);
          } else {
            await room.localParticipant.setMicrophoneEnabled(false);
            this.updateSessionState({
              isMicrophoneEnabled: false,
            });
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
  };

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
      .on(RoomEvent.DataReceived, this.handleDataReceived)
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
      .off(RoomEvent.DataReceived, this.handleDataReceived)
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

  handleDataReceived = (
    payload?: Uint8Array,
    _?: Participant,
    __?: DataPacket_Kind,
    topic?: string,
  ) => {
    if (topic === "whiteboardState") {
      const strData = decoder.decode(payload);
      const { isCanvasStarted } = JSON.parse(strData);
      this.setState((prevState) => ({
        externalState: {
          ...prevState.externalState,
          isCanvasStarted,
        },
      }));
    }
  };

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
  };

  switchMicrophoneDevice = async (deviceId: string) => {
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
  };

  switchSpeakerDevice = async (deviceId: string) => {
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
  };

  enableCamera = async () => {
    if (this.state.permissions.canEnableCamera) {
      const { room } = this.state.externalState;
      await this.setVideoTracks();
      if (room && this.isConnected) {
        if (this.state.permissions.canEnableCamera) {
          await room.localParticipant.setCameraEnabled(true);
          this.setState((prevState) => ({
            externalState: {
              ...prevState.externalState,
              isCameraEnabled: true,
            },
          }));
          this.updateSessionState({
            isCameraEnabled: true,
          });
          console.log("🚀 ~ Camera enabled");
        }
      }
    } else {
      console.log("You do not have permission to enable the camera");
    }
  };

  disableCamera = async () => {
    if (this.state.permissions.canDisableCamera) {
      const { room } = this.state.externalState;

      if (room && this.isConnected) {
        if (this.state.permissions.canDisableCamera) {
          await room.localParticipant.setCameraEnabled(false);
          const localTracks = this.state.externalState.localTracks.filter(
            (track) => track.kind !== Track.Kind.Video,
          );
          this.updateSessionState({
            isCameraEnabled: false,
          });

          this.setState((prevState) => ({
            externalState: {
              ...prevState.externalState,
              localTracks, // Update without video track
              isCameraEnabled: false,
            },
          }));
          console.log("🚀 ~ Camera disabled");
        }
      }
    } else {
      console.log("You do not have the permission to disable the camera");
    }
  };

  enableMicrophone = async () => {
    if (this.state.permissions.canEnableMicrophone) {
      const { room } = this.state.externalState;
      await this.setAudioTracks();
      if (room && this.isConnected) {
        if (this.state.permissions.canEnableMicrophone) {
          await room.localParticipant.setMicrophoneEnabled(true);

          console.log("setting session in enable Microphone for microphone");
          this.setState((prevState) => ({
            externalState: {
              ...prevState.externalState,
              isMicrophoneEnabled: true,
            },
          }));
          this.updateSessionState({
            isMicrophoneEnabled: true,
          });
          console.log("🚀 ~ Microphone enabled");
        }
      }
    } else {
      console.log("You do not have the permission to enable the Microphone");
    }
  };

  disableMicrophone = async () => {
    if (this.state.permissions.canDisableMicrophone) {
      const { room } = this.state.externalState;
      if (room && this.isConnected) {
        if (this.state.permissions.canDisableMicrophone) {
          await room.localParticipant.setMicrophoneEnabled(false);
          const localTracks = this.state.externalState.localTracks.filter(
            (track) => track.kind !== Track.Kind.Audio,
          );
          console.log("setting session in disable microhpone for microphone");
          this.setState((prevState) => ({
            externalState: {
              ...prevState.externalState,
              localTracks,
              isMicrophoneEnabled: false,
            },
          }));
          this.updateSessionState({
            isMicrophoneEnabled: false,
          });
          console.log("🚀 ~ Microphone disabled");
        }
      }
    } else {
      console.log("You do not have the permission to disable the Microphone");
    }
  };

  enableScreenShare = async () => {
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
  };
  disableScreenShare = async () => {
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
  };

  enableCanvas = async () => {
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
  };
  disableCanvas = async () => {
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
          observers: {
            canvas: this.canvasObserver,
          },
          subjects: this.subjects,
          service: this.meetupService,
        }}
      >
        {!!this.props.tenantId && !!this.props.token && <>{children}</>}
      </MeetupContext.Provider>
    );
  }
}
