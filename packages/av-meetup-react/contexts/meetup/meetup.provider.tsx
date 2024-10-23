"use client";

import { Component, PropsWithChildren } from "react";

import {
  CreateLocalTracksOptions,
  DataPacket_Kind,
  LocalTrack,
  Participant,
  Room,
  RoomEvent,
  Track,
} from "livekit-client";

import { BehaviorSubject, Observable } from "rxjs";
import {
  CanvasAction,
  LeaveMeetupResponse,
  MeetupActions,
  MeetupParticipantMetadata,
  MeetupState,
  AVPermissions,
  AVStorageMap,
} from "../../types";
import { decoder, encoder } from "../../utility/helpers";
import { MeetupContext } from "./meetup.context";
import { MeetupService } from "@av-meetup-core/services";
import { JoinMeetupResponse, JoinPeekResponse } from "@av-meetup-core/schemas";
import { BrowserStorage } from "@av-meetup-core/utility";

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
      },
      localTracks: [],
    },
    permissions: {
      canAddParticipants: false,
      canRemoveParticipants: false,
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
  private readonly storage = new BrowserStorage<AVStorageMap>(sessionStorage);

  private readonly meetupService: MeetupService;
  canvasSubject: BehaviorSubject<CanvasAction | undefined>;
  canvasObserver: Observable<CanvasAction | undefined>;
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
      getLocalTracks: this.getLocalTracks.bind(this),
      joinMeetup: this.joinMeetup.bind(this),
      joinPeek: this.joinPeek.bind(this),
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
          },
          permissions: {
            ...prevState.permissions,
            ...permissions,
          },
        }));

        this.storage.setItem("session-state", {
          isCameraEnabled: this.state.externalState.isCameraEnabled,
          isMicrophoneEnabled: this.state.externalState.isMicrophoneEnabled,
          defaultCamera: this.state.externalState.activeDeviceMap.camera,
          defaultMicrophone:
            this.state.externalState.activeDeviceMap.microphone,
        });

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

  private async joinPeek(id: string): Promise<JoinPeekResponse["joinPeek"]> {
    try {
      const response = await this.meetupService.joinPeek(id);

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

        this.storage.setItem("session-state", {
          isCameraEnabled: this.state.externalState.isCameraEnabled,
          isMicrophoneEnabled: this.state.externalState.isMicrophoneEnabled,
          defaultCamera: this.state.externalState.activeDeviceMap.camera,
          defaultMicrophone:
            this.state.externalState.activeDeviceMap.microphone,
          defaultSpeaker: this.state.externalState.activeDeviceMap.speaker,
        });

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
      throw error;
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

        this.disconnectRoom();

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

        this.disconnectRoom();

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

      this.disconnectRoom();

      return { state: true, message: "Left meeting successfully" };
    }
  }

  componentWillUnmount() {
    this.cleanupLocalTracks();
    this.disconnectRoom();
  }

  cleanupLocalTracks() {
    console.log("Cleaning up local tracks");
    if (this.state.externalState.localTracks.length)
      this.state.externalState.localTracks.forEach((track) => {
        track.mediaStreamTrack.stop();
        track.stop();
      });
  }

  disconnectRoom() {
    if (this.state.externalState.room) {
      this.state.externalState.room.disconnect(true);
      this.setState((prevState) => ({
        externalState: {
          ...prevState.externalState,
          room: undefined,
        },
      }));
    }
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
          video: videoDevice
            ? { deviceId: { exact: videoDevice.deviceId } }
            : false,
          audio: audioDevice
            ? { deviceId: { exact: audioDevice.deviceId } }
            : false,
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

        this.storage.setItem("session-state", {
          isCameraEnabled: isCameraEnabled,
          isMicrophoneEnabled: isMicrophoneEnabled,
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
                camera: videoDevice?.deviceId,
                microphone: audioDevice?.deviceId,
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

        const options: CreateLocalTracksOptions = {
          video: videoDevice
            ? { deviceId: { exact: videoDevice.deviceId } }
            : false,
        };

        // Create new video track
        const newVideoTracks =
          await room.localParticipant.createTracks(options);
        const videoTrack = newVideoTracks.find(
          (item) => item.kind === Track.Kind.Video,
        );
        const isCameraEnabled = videoTrack ? !videoTrack.isMuted : false;
        this.storage.setItem("session-state", {
          isCameraEnabled: isCameraEnabled,
          isMicrophoneEnabled: this.state.externalState.isMicrophoneEnabled,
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
                camera: videoDevice?.deviceId,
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
          audio: audioDevice
            ? { deviceId: { exact: audioDevice.deviceId } }
            : false,
        };

        // Create new audio track
        const newAudioTracks =
          await room.localParticipant.createTracks(options);
        const audioTrack = newAudioTracks.find(
          (item) => item.kind === Track.Kind.Audio,
        );
        const isMicrophoneEnabled = audioTrack ? !audioTrack.isMuted : false;
        this.storage.setItem("session-state", {
          isCameraEnabled: this.state.externalState.isCameraEnabled,
          isMicrophoneEnabled: isMicrophoneEnabled,
        });
        // Merge the new track with existing localTracks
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
                microphone: audioDevice?.deviceId,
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

      if (
        this.state.externalState.isCameraEnabled &&
        this.state.externalState.isMicrophoneEnabled
      ) {
        const { room: newRoom, localTracks: newTracks } =
          await this.getRoomAndLocalTracks();
        room = newRoom;
        localTracks = newTracks;
      } else if (this.state.externalState.isCameraEnabled) {
        const { room: newRoom, localTracks: newTracks } =
          await this.setVideoTracks();
        room = newRoom;
        localTracks = newTracks;
      } else if (this.state.externalState.isMicrophoneEnabled) {
        const { room: newRoom, localTracks: newTracks } =
          await this.setAudioTracks();
        room = newRoom;
        localTracks = newTracks;
      } else {
        const { room: newRoom } = await this.getRoom();
        room = newRoom;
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
            this.storage.setItem("session-state", {
              isCameraEnabled: false,
              isMicrophoneEnabled: this.state.externalState.isMicrophoneEnabled,
            });
          }

          const audioTrack = localTracks.find(
            (item) => item.source === Track.Source.Microphone,
          );

          if (audioTrack) {
            await room.localParticipant.publishTrack(audioTrack);
          } else {
            await room.localParticipant.setMicrophoneEnabled(false);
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

  attachRoomListeners(room: Room) {
    room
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
      .on(RoomEvent.ParticipantMetadataChanged, this.onParticipantsChanged);
  }

  detachRoomListeners(room: Room) {
    room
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
      .off(RoomEvent.DataReceived, this.handleDataReceived);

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

  onParticipantsChanged = () => {
    const { room, isCanvasStarted } = this.state.externalState;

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
      room.localParticipant.publishData(whiteboardStateData, {
        topic: "whiteboardState",
      });
    }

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
          this.storage.setItem("session-state", {
            isCameraEnabled: true,
            isMicrophoneEnabled: this.state.externalState.isMicrophoneEnabled,
          });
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
          this.storage.setItem("session-state", {
            isCameraEnabled: this.state.externalState.isMicrophoneEnabled,
            isMicrophoneEnabled: true,
          });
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
    }
  };

  enableCamera = async () => {
    const { room } = this.state.externalState;
    if (room && this.isConnected) {
      if (this.state.permissions.canEnableCamera) {
        await room.localParticipant.setCameraEnabled(true);
        this.setState((prevState) => ({
          externalState: {
            ...prevState.externalState,
            isCameraEnabled: room.localParticipant.isCameraEnabled,
          },
        }));
        this.storage.setItem("session-state", {
          isCameraEnabled: room.localParticipant.isCameraEnabled,
          isMicrophoneEnabled: this.state.externalState.isMicrophoneEnabled,
        });
        console.log("🚀 ~ Camera enabled");
      }
    } else if (!this.isConnected) {
      await this.setVideoTracks();
      const videoTrack = this.state.externalState.localTracks.find(
        (item) => item.kind === Track.Kind.Video,
      );
      if (videoTrack) {
        await videoTrack.unmute();
        this.setState((prevState) => ({
          externalState: {
            ...prevState.externalState,
            isCameraEnabled: !videoTrack.isMuted,
          },
        }));
        this.storage.setItem("session-state", {
          isCameraEnabled: !videoTrack.isMuted,
          isMicrophoneEnabled: this.state.externalState.isMicrophoneEnabled,
        });
      }
      console.log("🚀 ~ Camera enabled");
    }
  };

  disableCamera = async () => {
    const { room } = this.state.externalState;

    if (room && this.isConnected) {
      if (this.state.permissions.canDisableCamera) {
        await room.localParticipant.setCameraEnabled(false);
        const localTracks = this.state.externalState.localTracks.filter(
          (track) => track.kind !== Track.Kind.Video,
        );
        this.storage.setItem("session-state", {
          isCameraEnabled: false,
          isMicrophoneEnabled: this.state.externalState.isMicrophoneEnabled,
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
    } else if (!this.isConnected) {
      const videoTrack = this.state.externalState.localTracks.find(
        (item) => item.kind === Track.Kind.Video,
      );
      if (videoTrack) {
        videoTrack.stop();
        this.setState((prevState) => ({
          externalState: {
            ...prevState.externalState,
            localTracks: prevState.externalState.localTracks.filter(
              (track) => track.kind !== Track.Kind.Video,
            ), // Remove video track
            isCameraEnabled: false,
          },
        }));
        this.storage.setItem("session-state", {
          isCameraEnabled: false,
          isMicrophoneEnabled: this.state.externalState.isMicrophoneEnabled,
        });
      }
      console.log("🚀 ~ Camera disabled");
    }
  };

  enableMicrophone = async () => {
    // Add microphone track

    const { room } = this.state.externalState;

    if (room && this.isConnected) {
      if (this.state.permissions.canEnableMicrophone) {
        await room.localParticipant.setMicrophoneEnabled(true);
        this.storage.setItem("session-state", {
          isCameraEnabled: this.state.externalState.isCameraEnabled,
          isMicrophoneEnabled: true,
        });
        console.log("setting session in enable Microphone for microphone");
        this.setState((prevState) => ({
          externalState: {
            ...prevState.externalState,
            isMicrophoneEnabled: room.localParticipant.isMicrophoneEnabled,
          },
        }));
        console.log("🚀 ~ Microphone enabled");
      }
    } else if (!this.isConnected) {
      await this.setAudioTracks();
      const audioTrack = this.state.externalState.localTracks.find(
        (item) => item.kind === Track.Kind.Audio,
      );
      if (audioTrack) {
        await audioTrack.unmute();
        this.setState((prevState) => ({
          externalState: {
            ...prevState.externalState,
            isMicrophoneEnabled: !audioTrack.isMuted,
          },
        }));
        this.storage.setItem("session-state", {
          isCameraEnabled: this.state.externalState.isCameraEnabled,
          isMicrophoneEnabled: !audioTrack.isMuted,
        });
        console.log("🚀 ~ Microphone enabled");
      }
    }
  };

  disableMicrophone = async () => {
    const { room } = this.state.externalState;

    if (room && this.isConnected) {
      if (this.state.permissions.canDisableMicrophone) {
        await room.localParticipant.setMicrophoneEnabled(false);
        const localTracks = this.state.externalState.localTracks.filter(
          (track) => track.kind !== Track.Kind.Audio,
        ); // Keep non-audio tracks
        this.storage.setItem("session-state", {
          isCameraEnabled: this.state.externalState.isCameraEnabled,
          isMicrophoneEnabled: false,
        });
        console.log("setting session in disable microhpone for microphone");
        this.setState((prevState) => ({
          externalState: {
            ...prevState.externalState,
            localTracks, // Update without audio track
            isMicrophoneEnabled: false,
          },
        }));
        console.log("🚀 ~ Microphone disabled");
      }
    } else if (!this.isConnected) {
      const audioTrack = this.state.externalState.localTracks.find(
        (item) => item.kind === Track.Kind.Audio,
      );
      if (audioTrack) {
        audioTrack.stop();
        this.setState((prevState) => ({
          externalState: {
            ...prevState.externalState,
            localTracks: prevState.externalState.localTracks.filter(
              (track) => track.kind !== Track.Kind.Audio,
            ),
            isMicrophoneEnabled: false,
          },
        }));
        this.storage.setItem("session-state", {
          isCameraEnabled: this.state.externalState.isCameraEnabled,
          isMicrophoneEnabled: false,
        });
        console.log("🚀 ~ Microphone disabled");
      }
    }
  };

  enableScreenShare = async () => {
    console.log("🚀 ~ screen share enabled");

    const { room } = this.state.externalState;

    if (room && this.isConnected) {
      if (this.state.permissions.canShareScreen) {
        await room.localParticipant.setScreenShareEnabled(true);
        this.setState((prevState) => ({
          externalState: {
            ...prevState.externalState,
            isScreenShared: room.localParticipant.isScreenShareEnabled,
          },
        }));
      }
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
          isScreenShared: room.localParticipant.isScreenShareEnabled,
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

  // handleDisconnect = () => {
  //   if (this.state.externalState.room) {
  //     this.state.externalState.room.disconnect(true);
  //     if (this.state.externalState.localTracks) {
  //       this.state.externalState.localTracks.forEach((item) => item.stop());
  //     }
  //     this.setState((prevState) => ({
  //       externalState: {
  //         ...prevState.externalState,
  //         localTracks: [],
  //         room: undefined,
  //       },
  //     }));
  //
  //     this.setState((prevState) => ({
  //       internalState: {
  //         ...prevState.internalState,
  //         isInit: false,
  //       },
  //     }));
  //   }
  // };

  exitForAll = async (meetupId: string) => {
    await this.meetupService.exitForAll(meetupId);
  };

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
          service: this.meetupService,
        }}
      >
        {!!this.props.tenantId && !!this.props.token && <>{children}</>}
      </MeetupContext.Provider>
    );
  }
}
