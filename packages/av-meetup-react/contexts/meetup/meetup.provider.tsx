"use client";

import { Component, createRef, PropsWithChildren, useMemo } from "react";
import { AVWhisperRoom } from "@av-meetup-core/objects";
import {
  createLocalAudioTrack,
  CreateLocalTracksOptions,
  createLocalVideoTrack,
  LocalParticipant,
  LocalTrack,
  Participant,
  RemoteParticipant,
  Room,
  RoomEvent,
  Track,
  DataPublishOptions,
  AudioPresets,
  DataPacket_Kind,
} from "livekit-client";

import {
  BehaviorSubject,
  distinctUntilChanged,
  map,
  startWith,
  Subject,
  switchMap,
  timer,
} from "rxjs";
import {
  ApplyPreviewChangesOverrides,
  MeetupDataStreamEventsTopics,
  AVSessionUpdateState,
  AVStorageMap,
  LeaveMeetupResponse,
  MeetupActions,
  MeetupDataStreamRoomEvents,
  MeetupDataStreamEventsRoomMessage,
  MeetupLiveObservable,
  MeetupLiveSubject,
  MeetupParticipantMetadata,
  MeetupRoomMetadata,
  MeetupState,
  PreviewBlurLevel,
  DataStreamRoomInterface,
} from "../../types";
import { encoder } from "../../utility/helpers";
import { MeetupContext } from "./meetup.context";
import { MeetupService } from "@av-meetup-core/services";
import {
  GuestJoinMeetupInput,
  JoinMeetupResponse,
} from "@av-meetup-core/schemas";
import {
  BrowserStorage,
  Logger,
  RxTypedEmitter,
} from "@av-meetup-core/utility";
import {
  AVMeetup,
  AVPermissions,
  ChangeLayoutInput,
  MeetupEndReminder,
} from "@av-meetup-core/types";
import {
  calculateOneMinuteBeforeEnd,
  calculateTenMinutesBeforeEnd,
} from "@av-meetup-react/utility";
import {
  AVMeetupEndStatus,
  AVMeetupParticipantRoleType,
} from "@av-meetup-core/enums";
import { defaultPermissions } from "@av-meetup-react/contexts/meetup-participant/meetup-participant.context";
import { MeetupAudioStreams } from "@av-meetup-react/components";
import Pusher from "pusher-js";
import {
  BackgroundBlur,
  BackgroundOptions,
  ProcessorWrapper,
  VirtualBackground,
} from "@livekit/track-processors";
import { useMuteControl } from "@av-meetup-react/hooks";

interface MeetupProviderProps {
  tenantId?: string;
  userId?: string;
  pusher?: Pusher;
}

interface State {
  externalState: MeetupState;
  permissions: AVPermissions;
  volume: number;
}

export class MeetupProvider extends Component<
  PropsWithChildren<MeetupProviderProps>,
  State
> {
  logger = new Logger(MeetupProvider.name);
  dataChannel = new RxTypedEmitter<MeetupDataStreamEventsRoomMessage>();
  private whisperRoom?: AVWhisperRoom; // ✅ Step 1: Declare whisperRoom

  state: State = {
    externalState: {
      room: undefined,
      isCameraEnabled: false,
      isRecording: false,
      isSpeakerEnabled: true,
      isMicrophoneEnabled: false,
      isWhisperMicrophoneEnabled: false,
      isScreenShared: false,
      isPinned: false,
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
      isPreviewActive: false,
      participantsInfo: [],
      dataChannel: this.dataChannel,
      meetupId: undefined,
      spaceId: undefined,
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
    volume: 1,
  };
  subjects: MeetupLiveSubject = {
    roomDisconnect: new Subject<string>(),
    updateParticipants: new Subject<boolean>(),
  };

  getIsMicrophoneEnabled = () => {
    return this.state.externalState.isMicrophoneEnabled;
  };

  getIsCameraEnabled = () => {
    return this.state.externalState.isCameraEnabled;
  };

  getIsScreenShared = () => {
    return this.state.externalState.isScreenShared;
  };

  private isBrowser: Boolean = typeof window !== "undefined"; // Ensure we're on the client
  // private readonly storage = new BrowserStorage<AVStorageMap>(sessionStorage);
  private readonly storage = this.isBrowser
    ? new BrowserStorage<AVStorageMap>(sessionStorage)
    : null;
  private readonly lockKey = "meetup-operations-lock";
  private readonly meetupService: MeetupService;
  private meetupEndStatus$ = new Subject<MeetupEndReminder>();
  private inactivityTimer$ = new BehaviorSubject<boolean>(false);
  private debounceTimeMs = 60000 * 5;
  observer: MeetupLiveObservable = {
    activityObserver: this.inactivityTimer$.asObservable().pipe(
      switchMap((isInactive) =>
        isInactive
          ? timer(this.debounceTimeMs).pipe(map(() => isInactive))
          : [isInactive],
      ),
      startWith(false),
      distinctUntilChanged(),
    ),
    meetupEndObserver: this.meetupEndStatus$.asObservable(),
  };
  whisperContaierRef = createRef<HTMLDivElement>();

  constructor(props: MeetupProviderProps) {
    super(props);

    const participantSession = this.storage?.getItem("session-state");
    if (participantSession) {
      this.state.externalState.isActive = true;
      this.state.externalState.isCameraEnabled =
        participantSession.isCameraEnabled;
      this.state.externalState.isMicrophoneEnabled =
        participantSession.isMicrophoneEnabled;
    }

    //const service = new MeetupService("my-tenant-id");  // ✅ Works with tenantId
    // const service = new MeetupService("my-tenant-id");
    this.meetupService = new MeetupService(props.tenantId);

    if (props.tenantId || props.userId) {
      this.meetupService.update(props.tenantId, props.userId);
    }

    this.actions = {
      changeLayout: this.changeLayout.bind(this),
      getLocalTracks: this.getLocalTracks.bind(this),
      joinMeetup: this.joinMeetup.bind(this),
      joinMeetupAsGuest: this.joinMeetupAsGuest.bind(this),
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
      pause: this.pauseMediaStream.bind(this),
      resume: this.resumeMediaStream.bind(this),
      applyPreviewChanges: this.applyPreviewChanges.bind(this),
      stay: this.stay.bind(this),
      leave: this.leave.bind(this),
      emitDataMessage: this.emitDataMessage.bind(this),
      increaseVolume: this.increaseVolume.bind(this),
      decreaseVolume: this.decreaseVolume.bind(this),
      getIsMicrophoneEnabled: this.getIsMicrophoneEnabled,
      getIsCameraEnabled: this.getIsCameraEnabled,
      getIsScreenShared: this.getIsScreenShared,
    };
  }

  get isPaused() {
    return (
      this.state.externalState.isPreviewActive ||
      !this.state.externalState.isActive
    );
  }

  get room() {
    return this.state.externalState.room;
  }

  decreaseVolume = async () => {
    this.setState({ volume: 0.2 }, () => {
      console.log("Volume decreased to", this.state.volume);
    });
  };

  increaseVolume = async () => {
    this.setState({ volume: 1 }, () => {
      console.log("Volume increased to", this.state.volume);
    });
  };

  get isConnected() {
    return this.state.externalState.isConnected;
  }
  async componentDidUpdate(
    prevProps: PropsWithChildren<MeetupProviderProps>,
    prevState: State,
  ) {
    if (
      (prevProps.tenantId !== this.props.tenantId && this.props.tenantId) ||
      (prevProps.userId !== this.props.userId && this.props.userId)
    ) {
      this.meetupService.update(this.props.tenantId, this.props.userId);
    }
  }

  private async getTokenForMeetup(): Promise<{
    token: string;
    serverUri: string;
  }> {
    try {
      console.log("🔄 Fetching WebRTC token...");

      // Get meetupId and spaceId from state
      const { meetupId, spaceId } = this.state.externalState;
      
      // Validate that we have valid IDs
      if (!meetupId || !spaceId) {
        throw new Error("Missing meetupId or spaceId for joinMeetup");
      }

      console.log(`🔄 Joining meetup: ${meetupId} in space: ${spaceId}`);

      const response = await this.meetupService.joinMeetup(
        meetupId,
        spaceId,
      );

      if (response) {
        console.log("✅ Token fetched successfully:", response.tokenResponse);
        return {
          token: response.tokenResponse.token,
          serverUri: response.tokenResponse.serverUri,
        };
      }

      throw new Error("Failed to retrieve WebRTC token.");
    } catch (error) {
      console.log("🚨 Error fetching token:", error);
      throw error;
    }
  }

  async componentDidMount() {
    console.log("🔹 componentDidMount running...");
    // Don't automatically initialize room on mount
    // Room will be initialized when user joins a meetup
  }

  /**
   * Initialize room connection when user has valid meetup context
   * Supports both authenticated users and guest users
   */
  private async initializeRoomConnection() {
    console.log("🔄 Initializing room connection...");

    // Check if we have valid meetupId and spaceId
    const { meetupId, spaceId } = this.state.externalState;
    if (!meetupId || !spaceId) {
      console.log("⚠ No meetupId or spaceId available, skipping room initialization");
      return false;
    }

    // Check if room is already initialized
    if (this.state.externalState.room) {
      console.log("✅ Room already initialized");
      return true;
    }

    // Check if user is authenticated
    const isAuthenticated = this.state.externalState.isAuthenticated;
    
    if (!isAuthenticated) {
      console.log("⚠ User not authenticated, skipping room initialization");
      console.log("💡 Note: Guest users should use joinMeetupAsGuest method instead");
      return false;
    }

    try {
      console.log(`⚠ Room is not initialized, attempting to connect... (authenticated user)`);
      const { token, serverUri } = await this.getTokenForMeetup();
      console.log(
        "Trying to connect room with token: ",
        token,
        " and serverUri: ",
        serverUri,
      );
      await this.connectRoom(serverUri, token);
      console.log("Room connected");
      await this.initializeRoom();
      console.log("Room initialized", this.room);
      return true;
    } catch (error) {
      console.error("❌ Failed to initialize room:", error);
      return false;
    }
  }
  async initializeRoom() {
    console.log("🔄 Checking if room exists...");
    if (!this.state.externalState.room) {
      const { room } = await this.getRoom(); // This ensures a room is available
      console.log("✅ Room initialized:", room);

      this.setState((prevState) => ({
        externalState: {
          ...prevState.externalState,
          room,
        },
      }));
    }
  }

  async stay(time: number) {
    console.log("stay for", time, "milliseconds");
    this.debounceTimeMs = time;
    this.inactivityTimer$.next(false);
  }

  async leave(meetupId: string) {
    console.log("leaving meetup");
    await this.meetupService.exitForAll(meetupId);
  }

  pauseMediaStream = (disableSpeaker: boolean) => {
    console.log("Meetup pause triggered");
    const { room, localTracks } = this.state.externalState;
    if (room) {
      if (localTracks) {
        localTracks.forEach(async (track) => {
          await this.muteTrack(track);
        });
      }
      this.meetupService.pauseMeetupParticipant({
        room: room.name,
        participant: room.localParticipant.identity,
        paused: true,
      });
      this.setState((prevState) => ({
        externalState: {
          ...prevState.externalState,
          isCameraEnabled: false,
          isSpeakerEnabled: !disableSpeaker,
          isMicrophoneEnabled: false,
          isPreviewActive: true,
        },
      }));
    }
  };

  resumeMediaStream = () => {
    console.log("resume triggered, cancel preview changes");
    const { localTracks, room } = this.state.externalState;
    if (localTracks) {
      localTracks.forEach(async (track) => {
        if (track.isMuted) await this.unmuteTrack(track);
      });
    }
    // const participantSession = this.storage.getItem("session-state");

    if (room) {
      this.meetupService.pauseMeetupParticipant({
        room: room.name,
        participant: room.localParticipant.identity,
        paused: false,
      });
      this.setState((prevState) => ({
        externalState: {
          ...prevState.externalState,
          isSpeakerEnabled: true,
          isCameraEnabled: room.localParticipant?.isCameraEnabled ?? false,
          isMicrophoneEnabled:
            room.localParticipant?.isMicrophoneEnabled ?? false,
          isPreviewActive: false,
        },
      }));
    }
  };

  applyPreviewChanges = async (overrides?: ApplyPreviewChangesOverrides) => {
    const participantSession = this.storage?.getItem("session-state");
    const effectiveSession = overrides
      ? {
          isCameraEnabled:
            overrides.isCameraEnabled ?? participantSession?.isCameraEnabled,
          isMicrophoneEnabled:
            overrides.isMicrophoneEnabled ??
            participantSession?.isMicrophoneEnabled,
          defaultCamera:
            overrides.defaultCamera ?? participantSession?.defaultCamera,
          defaultMicrophone:
            overrides.defaultMicrophone ??
            participantSession?.defaultMicrophone,
          defaultSpeaker:
            overrides.defaultSpeaker ?? participantSession?.defaultSpeaker,
        }
      : participantSession;

    const isVideoEnabled = effectiveSession?.isCameraEnabled;
    const isAudioEnabled = effectiveSession?.isMicrophoneEnabled;
    const newCameraDevice = effectiveSession?.defaultCamera;
    const newMicrophoneDevice = effectiveSession?.defaultMicrophone;
    const {
      room,
      localTracks: prevTracks,
      activeDeviceMap,
      isCameraEnabled,
      isMicrophoneEnabled,
    } = this.state.externalState;

    const isCameraChanged = activeDeviceMap.camera !== newCameraDevice;
    const isMicrophoneChanged =
      activeDeviceMap.microphone !== newMicrophoneDevice;
    //unpublishing old tracks

    if (
      !isCameraChanged &&
      !isMicrophoneChanged &&
      isVideoEnabled === isCameraEnabled &&
      isAudioEnabled === isMicrophoneEnabled &&
      prevTracks.length > 0
    ) {
      console.log("No changes detected, resuming paused tracks.");
      for (const track of prevTracks) {
        if (track.isMuted) await this.unmuteTrack(track);
      }
      return;
    }

    if (room) {
      this.meetupService.pauseMeetupParticipant({
        room: room.name,
        participant: room.localParticipant.identity,
        paused: false,
      });
      for (const track of prevTracks) {
        if (track.kind === Track.Kind.Video) {
          await room.localParticipant.unpublishTrack(track);
          await this.stopTrack(track);
        } else if (track.kind === Track.Kind.Audio) {
          await room.localParticipant.unpublishTrack(track);
          await this.stopTrack(track);
        }
      }
    }

    this.setState((prevState) => ({
      externalState: {
        ...prevState.externalState,
        isCameraEnabled: effectiveSession?.isCameraEnabled ?? false,
        isMicrophoneEnabled: effectiveSession?.isMicrophoneEnabled ?? false,
        activeDeviceMap: {
          ...prevState.externalState.activeDeviceMap,
          camera: effectiveSession?.defaultCamera,
          microphone: effectiveSession?.defaultMicrophone,
          speaker: effectiveSession?.defaultSpeaker,
        },
      },
    }));

    const sessionOverride = overrides
      ? {
          defaultCamera: effectiveSession?.defaultCamera,
          defaultMicrophone: effectiveSession?.defaultMicrophone,
          defaultSpeaker: effectiveSession?.defaultSpeaker,
        }
      : undefined;

    // creating new tracks
    const { localTracks } = await this.setupRoomAndTracks(
      isAudioEnabled,
      isVideoEnabled,
      sessionOverride,
    );

    if (room) {
      for (const track of localTracks) {
        if (track.kind === Track.Kind.Video && !track.isMuted) {
          await room.localParticipant.publishTrack(track);
        } else if (track.kind === Track.Kind.Audio && !track.isMuted) {
          await room.localParticipant.publishTrack(track, {
            audioPreset: AudioPresets.speech,
            dtx: true,
            red: true,
          });
        }
      }

      this.setState((prevState) => ({
        externalState: {
          ...prevState.externalState,
          localParticipant: room.localParticipant,
          isCameraEnabled: room.localParticipant.isCameraEnabled,
          isMicrophoneEnabled: room.localParticipant.isMicrophoneEnabled,
          isPreviewActive: false,
        },
      }));
    }
  };

  async componentWillUnmount() {
    this.cleanupLocalTracks();
    await this.disconnectRoom();
    this.state.externalState.dataChannel.reset();
    this.state.externalState?.whisperRoom?.close();
  }

  cleanupLocalTracks() {
    const { localTracks } = this.state.externalState;
    if (localTracks.length) {
      localTracks.forEach((track) => {
        try {
          if (track.mediaStreamTrack) {
            track.mediaStreamTrack.stop();
          }
          track.stop();
        } catch (error) {
          console.warn("Error cleaning up track:", error);
        }
      });
    }
  }

  async disconnectRoom() {
    if (this.state.externalState.room) {
      console.log("🔄 Disconnecting room and cleaning up state...");

      // Detach listeners first
      this.detachRoomListeners(this.state.externalState.room);

      // Disconnect the room
      await this.state.externalState.room.disconnect(true);

      // Reset the state completely
      this.setState((prevState) => ({
        externalState: {
          ...prevState.externalState,
          room: undefined,
          isConnected: false,
          isActive: false,
          remoteParticipant: [],
          localParticipant: undefined,
          localTracks: [],
          isCameraEnabled: false,
          isMicrophoneEnabled: false,
          isScreenShared: false,
          isCanvasStarted: false,
          presenters: [],
          pinnedSpeakers: [],
          participantsInfo: [],
        },
      }));

      console.log("✅ Room disconnected and state cleaned up");
    }
  }

  updateSessionState({
    isCameraEnabled,
    isMicrophoneEnabled,
    defaultCamera,
    defaultMicrophone,
    defaultSpeaker,
    backgroundType,
    blurLevel,
    virtualBackgroundUrl,
  }: AVSessionUpdateState) {
    this.storage?.setItem("session-state", {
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
      backgroundType: backgroundType ?? this.state.externalState.backgroundType,
      blurLevel: blurLevel ?? this.state.externalState.blurLevel,
      virtualBackgroundUrl:
        virtualBackgroundUrl ?? this.state.externalState.virtualBackgroundUrl,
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
        audio: {
          deviceId: { exact: deviceId },
          noiseSuppression: true,
          autoGainControl: true,
          echoCancellation: true,
          channelCount: 1,
        },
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

  blurRadiusMap = {
    none: 0,
    light: 8,
    medium: 15,
    strong: 22,
  } as const;

  private applyVirtualBackgroundProcessor = async (
    url: string,
  ): Promise<ProcessorWrapper<BackgroundOptions>> => {
    return VirtualBackground(url);
  };

  private applyBlurProcessor = async (
    level: PreviewBlurLevel,
  ): Promise<ProcessorWrapper<BackgroundOptions> | null> => {
    if (level === null) {
      return null;
    }

    const radius = this.blurRadiusMap[level];

    return BackgroundBlur(radius);
  };

  private applyFilters = async (tracks: LocalTrack<Track.Kind>[]) => {
    const cameraTrack = tracks.find(
      (item) => item.source === Track.Source.Camera,
    );
    if (!cameraTrack) return;

    const stored = this.storage?.getItem("session-state");
    if (!stored) return;

    const { backgroundType, blurLevel, virtualBackgroundUrl } = stored;

    await cameraTrack.stopProcessor();

    let processor = null;

    if (backgroundType === "blur" && blurLevel) {
      processor = await this.applyBlurProcessor(blurLevel);
    } else if (backgroundType === "virtual" && virtualBackgroundUrl) {
      processor =
        await this.applyVirtualBackgroundProcessor(virtualBackgroundUrl);
    }

    if (processor) {
      await cameraTrack.setProcessor(processor);
    } else {
      console.log(
        "[PreviewProvider] No processor was created, skipping application",
      );
    }
  };

  async setupRoomAndTracks(
    isAudioEnabled?: boolean,
    isVideoEnabled?: boolean,
    sessionOverride?: {
      defaultCamera?: string;
      defaultMicrophone?: string;
      defaultSpeaker?: string;
    },
  ): Promise<{
    room: Room;
    localTracks: LocalTrack[];
  }> {
    return new Promise(async (resolve) => {
      console.log("🔧 Starting setupRoomAndTracks...");

      let { room, localTracks } = this.state.externalState;

      // Initialize the room if it doesn't exist
      if (!room) {
        console.log("🏠 No existing room found. Creating new Room instance.");
        room = new Room({ stopLocalTrackOnUnpublish: true });
      } else {
        console.log("🏠 Reusing existing Room instance.");
      }

      const participantSession = this.storage?.getItem("session-state");
      const effectiveSession = sessionOverride
        ? { ...participantSession, ...sessionOverride }
        : participantSession;
      console.log(
        "🗂️ Retrieved session-state from storage:",
        participantSession,
      );

      const audioEnabled =
        isAudioEnabled ?? this.state.externalState.isMicrophoneEnabled;
      const videoEnabled =
        isVideoEnabled ?? this.state.externalState.isCameraEnabled;

      console.log("🎛️ Media preferences:", {
        audioEnabled,
        videoEnabled,
      });

      const devices = await navigator.mediaDevices.enumerateDevices();
      console.log("📦 Available media devices:", devices);

      const audio = devices.filter((device) => device.kind === "audioinput");
      const video = devices.filter((device) => device.kind === "videoinput");
      const videoDevice = video[0];
      const audioDevice = audio[0];

      console.log("🎙️ Detected audio inputs:", audio);
      console.log("📹 Detected video inputs:", video);

      if (
        (audioDevice?.deviceId === "" && videoDevice?.deviceId === "") ||
        (!audioEnabled && !videoEnabled)
      ) {
        console.log(
          "🙅‍♂️ No usable camera or microphone OR user opted out. Skipping track setup.",
        );
        this.setState(
          (state) => ({
            externalState: {
              ...state.externalState,
              room,
              localTracks: localTracks,
            },
          }),
          () => {
            console.log("✅ Resolved room setup without tracks.");
            resolve({ room, localTracks: [] });
          },
        );
        return;
      }

      const options: CreateLocalTracksOptions = {
        audio:
          audioEnabled && audioDevice?.deviceId
            ? {
                deviceId: {
                  exact:
                    effectiveSession?.defaultMicrophone ??
                    audioDevice?.deviceId,
                },
                noiseSuppression: true,
                autoGainControl: true,
                echoCancellation: true,
                channelCount: 1,
              }
            : false,

        video:
          videoEnabled && videoDevice?.deviceId
            ? {
                deviceId: {
                  exact:
                    effectiveSession?.defaultCamera ?? videoDevice?.deviceId,
                },
              }
            : false,
      };

      console.log("🧰 Creating local tracks with options:", options);
      const newTracks = await room.localParticipant.createTracks(options);
      console.log("🎬 Created local tracks:", newTracks);

      await this.applyFilters(newTracks);

      this.setState(
        (state) => ({
          externalState: {
            ...state.externalState,
            room,
            localTracks: newTracks,
          },
        }),
        () => {
          console.log(
            "✅ setupRoomAndTracks complete. Returning room and tracks.",
          );
          resolve({ room, localTracks: newTracks });
        },
      );
    });
  }

  async connectRoom(
    serverUri: string,
    token: string,
    options?: { audio?: boolean; video?: boolean },
  ) {
    if (!this.props.pusher) {
      console.log("🚫 Cannot connect room: pusher instance not found.");
      return;
    }
    console.log("🔄 Connecting to room with server URI:", {
      serverUri,
      token,
      options,
    });
    try {
      console.log("🔄 Setting up room and local media tracks...");
      const { room, localTracks } = await this.setupRoomAndTracks();
      console.log("🔄 Room and localTracks setup complete:", {
        room,
        localTracks,
      });

      if (room) {
        console.log("✅ Room and localTracks setup complete.");
        console.log("ℹ️ Room Name:", room.name);
        console.log("🔗 Connecting to room with server URI:", serverUri);

        this.roomConnectListeners(room);

        await room.connect(serverUri, token, {
          autoSubscribe: true,
          websocketTimeout: 500000,
          peerConnectionTimeout: 500000,
          maxRetries: 3,
        });

        console.log("✅ Successfully connected to LiveKit room.");

        if (options?.audio || options?.video) {
          console.log("🎚️ Enabling media options:", options);

          if (options?.audio) {
            console.log("🎤 Enabling microphone...");
            await room.localParticipant.setMicrophoneEnabled(true);
          }

          if (options?.video) {
            console.log("📷 Enabling camera...");
            await room.localParticipant.setCameraEnabled(true);
          }
        } else {
          console.log("📤 Publishing local tracks manually...");
          for (const track of localTracks) {
            if (track.kind === Track.Kind.Video && !track.isMuted) {
              console.log("📷 Publishing video track:", track);
              await room.localParticipant.publishTrack(track);
            } else if (track.kind === Track.Kind.Audio && !track.isMuted) {
              console.log("🎤 Publishing audio track:", track);
              await room.localParticipant.publishTrack(track, {
                audioPreset: AudioPresets.speech,
                dtx: true,
                red: true,
              });
            }
          }
        }

        console.log("✅ Room connected! Initializing WhisperRoom...");

        this.setState((prevState) => ({
          externalState: {
            ...prevState.externalState,
            isRecording: room.isRecording,
            localParticipant: room.localParticipant,
            isCameraEnabled: room.localParticipant.isCameraEnabled,
            isMicrophoneEnabled: room.localParticipant.isMicrophoneEnabled,
            room,
            whisperRoom: new AVWhisperRoom(
              room,
              this.whisperContaierRef,
              {
                pusher: this.props.pusher!,
                service: this.meetupService,
                actions: this.actions,
              },
              (isWhisperMicrophoneEnabled) => {
                console.log(
                  "🔄 Whisper microphone state changed:",
                  isWhisperMicrophoneEnabled,
                );
                this.setState((prev) => ({
                  externalState: {
                    ...prev.externalState,
                    isWhisperMicrophoneEnabled,
                  },
                }));
              },
            ),
          },
        }));

        console.log("✅ WhisperRoom initialized and ready.");
      } else {
        console.log("⚠️ No room returned from setup.");
      }
    } catch (error) {
      console.log("❌ Error connecting room:", error);
    }
  }

  roomConnectListeners = (room: Room) => {
    console.log("🔗 Attaching WebRTC room listeners:", room.name);

    // 9️⃣ Attach General Room Listeners
    this.attachRoomListeners(room);
  };

  disconnectHandler = () => {
    this.subjects.roomDisconnect.next("disconnect");
    this.dataChannel.reset();
  };

  private onRecordingStatusChange = (recording: boolean) => {
    this.setState((state) => {
      return {
        ...state,
        externalState: {
          ...state.externalState,
          isRecording: recording,
        },
      };
    });
  };

  attachRoomListeners(room: Room) {
    room
      .on(RoomEvent.Connected, this.onParticipantsChanged)
      .on(RoomEvent.Disconnected, this.disconnectHandler)
      .on(RoomEvent.ParticipantConnected, this.onParticipantsChanged)
      .on(RoomEvent.ParticipantDisconnected, this.onParticipantsChanged)
      .on(RoomEvent.RecordingStatusChanged, this.onRecordingStatusChange)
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
      .on(RoomEvent.VideoPlaybackStatusChanged, this.onParticipantsChanged)
      .on(RoomEvent.ParticipantMetadataChanged, this.onParticipantsChanged)
      .on(RoomEvent.ActiveDeviceChanged, this.onParticipantsChanged)
      .on(RoomEvent.TrackSubscriptionFailed, this.onParticipantsChanged)
      .on(RoomEvent.TrackStreamStateChanged, this.onParticipantsChanged)
      .on(RoomEvent.MetricsReceived, this.onParticipantsChanged)
      .on(RoomEvent.RoomMetadataChanged, this.onParticipantsChanged)
      .on(RoomEvent.DataReceived, this.onDataReceived);
  }

  detachRoomListeners(room: Room) {
    room
      .off(RoomEvent.Connected, this.onParticipantsChanged)
      .off(RoomEvent.Disconnected, this.disconnectHandler)
      .off(RoomEvent.ParticipantConnected, this.onParticipantsChanged)
      .off(RoomEvent.ParticipantDisconnected, this.onParticipantsChanged)
      .off(RoomEvent.RecordingStatusChanged, this.onRecordingStatusChange)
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
      .off(RoomEvent.VideoPlaybackStatusChanged, this.onParticipantsChanged)
      .off(RoomEvent.ParticipantMetadataChanged, this.onParticipantsChanged)
      .off(RoomEvent.ActiveDeviceChanged, this.onParticipantsChanged)
      .off(RoomEvent.TrackSubscriptionFailed, this.onParticipantsChanged)
      .off(RoomEvent.TrackStreamStateChanged, this.onParticipantsChanged)
      .off(RoomEvent.MetricsReceived, this.onParticipantsChanged)
      .off(RoomEvent.RoomMetadataChanged, this.onParticipantsChanged)
      .off(RoomEvent.DataReceived, this.onDataReceived);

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

  getActivePresenters = (
    local: LocalParticipant,
    remote: RemoteParticipant[],
  ) => {
    const presenters: Participant[] = [];
    const participants: Participant[] = [local, ...remote];
    presenters.push(
      ...participants.filter((item) => {
        return item.isScreenShareEnabled;
      }),
    );

    return presenters;
  };

  checkInactivity(participants: Participant[]): boolean {
    const hasActiveAudioOrVideo = participants.some((participant) => {
      const trackPublications = participant.getTrackPublications();
      return trackPublications.some(
        (track) =>
          (track.kind === Track.Kind.Audio && !track.audioTrack?.isMuted) ||
          (track.kind === Track.Kind.Video && !track.videoTrack?.isMuted),
      );
    });

    return !hasActiveAudioOrVideo;
  }

  onDataReceived = (
    payload: Uint8Array,
    participant?: RemoteParticipant,
    kind?: DataPacket_Kind,
    topic?: string,
  ) => {
    const decodedMessage = new TextDecoder().decode(payload);

    try {
      const { event, data }: DataStreamRoomInterface =
        JSON.parse(decodedMessage);

      if (this.dataChannel) {
        this.dataChannel.emit(event, {
          payload: data as any,
          participant,
          kind,
          topic,
        });
      }
    } catch (error) {
      console.error("Error decoding DataChannel message:", error);
    }
  };

  onParticipantsChanged = async () => {
    const { room } = this.state.externalState;

    // Early return if no room or room is being reset
    if (!room || typeof room !== "object") {
      console.log("Room is not an object or is undefined:", room);
      return;
    }

    // Additional safety check: ensure room is connected
    if (room.state === "disconnected") {
      console.log("Room is not connected, skipping participant update");
      return;
    }

    // Safety check: ensure we're not processing stale room data
    if (!room.name || !room.localParticipant) {
      console.log(
        "Room is not properly initialized, skipping participant update",
      );
      return;
    }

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

    const remotes = room.remoteParticipants
      ? Array.from(room.remoteParticipants.values())
      : [];

    const participants: Participant[] = [room.localParticipant, ...remotes];

    console.log(
      "🔍 Before filtering duplicates - Total participants:",
      participants.length,
    );

    //Check if there are any remote duplicates of the local participant before filtering
    const hasRemoteDuplicates = this.checkForRemoteDuplicates(participants);
    const filteredParticipants = hasRemoteDuplicates
      ? await this.filterDuplicateParticipants(participants)
      : participants;

    const filteredRemoteParticipants = filteredParticipants.filter(
      (p: Participant) => p !== room.localParticipant,
    );

    console.log(
      "🔍 After filtering - Total participants:",
      filteredParticipants.length,
    );

    //const inactivityDetected = this.checkInactivity(filteredParticipants);
    const inactivityDetected = this.checkInactivity(participants);
    this.inactivityTimer$.next(inactivityDetected);

    // if (localParticipant)
    const presenters = this.getActivePresenters(
      room.localParticipant,
      filteredRemoteParticipants as RemoteParticipant[],
      //remotes,
    );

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
        remoteParticipant: filteredRemoteParticipants as RemoteParticipant[],
        //remoteParticipant: remotes,
        layout: updatedMetadata.layout ?? "grid",
        pinnedSpeakers: updatedMetadata.pinnedSpeakers ?? [],
        presenters: presenters,
        participantsInfo: filteredParticipants.map((item: Participant) =>
          this.participantMetadataToJSON(item.metadata),
        ),
        // participantsInfo: participants.map((item) =>
        //   this.participantMetadataToJSON(item.metadata),
        // ),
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
          await this.room.localParticipant.publishTrack(audioTrack, {
            audioPreset: AudioPresets.speech,
            dtx: true,
            red: true,
          });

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
    try {
      return navigator.locks.request(this.lockKey, async () => {
        if (this.isPaused) {
          return;
        }

        const participantSession = this.storage?.getItem("session-state");
        const videoInputDevices = await Room.getLocalDevices(
          "videoinput",
          true,
        );
        const videoDevice = videoInputDevices[0];

        const { room, localTracks } = this.state.externalState;
        console.log("checking if room exists", room);
        if (!room) return;
        // this.logger.log("Room exists, Forwarding...");

        // this.logger.log("State Updating");

        this.updateSessionState({ isCameraEnabled: true });
        // this.logger.log("State Updating");
        this.setState((prevState) => ({
          externalState: {
            ...prevState.externalState,
            isCameraEnabled: true,
          },
        }));
        // this.logger.log("State Updated with new camera state");
        const videoTrack = await createLocalVideoTrack({
          deviceId: {
            exact: participantSession?.defaultCamera ?? videoDevice?.deviceId,
          },
        });
        // this.logger.log("Video tracks created ...");
        for (const track of localTracks) {
          if (track.kind === Track.Kind.Video) {
            await room.localParticipant.unpublishTrack(track);
            await this.stopTrack(track);
          }
        }
        // this.logger.log("Stops previous tracks ...");

        const newTracks = localTracks.filter(
          (track) => track.kind !== Track.Kind.Video,
        );
        // this.logger.log("New Video tracks created ...");

        if (videoTrack) {
          // this.logger.log("Video tracks found ...");
          await room.localParticipant.publishTrack(videoTrack);
          // await room.localParticipant.setCameraEnabled(true);
          // this.logger.log("tracks published");
          this.setState((prevState) => ({
            externalState: {
              ...prevState.externalState,
              isCameraEnabled: true,
              localTracks: [...newTracks, videoTrack],
            },
          }));
          // this.logger.log("State Updated with tracks");
        }
        // this.logger.log("tracks existed, camera enabled");
      });
    } catch (error) {
      console.error("Failed to enable camera:", error);
      // Handle error gracefully
      this.setState((prevState) => ({
        externalState: {
          ...prevState.externalState,
          isCameraEnabled: false,
        },
      }));
    }
  }

  async disableCamera() {
    return navigator.locks.request(this.lockKey, async () => {
      // this.logger.log("[disableCamera] Lock acquired");

      if (this.isPaused) {
        // this.logger.log("[disableCamera] Operation paused — exiting early");
        return;
      }

      const { room, localTracks } = this.state.externalState;
      if (!room) {
        // this.logger.log("[disableCamera] Room does not exist — aborting");
        return;
      }

      // this.logger.log("[disableCamera] Room exists — proceeding");

      // this.logger.log("[disableCamera] Updating session and UI state");
      this.updateSessionState({ isCameraEnabled: false });
      this.setState((prevState) => ({
        externalState: {
          ...prevState.externalState,
          isCameraEnabled: false,
        },
      }));

      const newTracks: LocalTrack[] = [];
      // this.logger.log("[disableCamera] Iterating local tracks to stop video");

      for (const track of localTracks) {
        if (track.kind === Track.Kind.Video) {
          // this.logger
          //   .log
          // `[disableCamera] Unpublishing video track: ${track.sid ?? "unknown"}`,
          // ();
          await room.localParticipant.unpublishTrack(track);

          // this.logger.log("[disableCamera] Stopping video track");
          await this.stopTrack(track);
        } else {
          newTracks.push(track); // retain non-video tracks
        }
      }

      // this.logger.log("[disableCamera] Updating state with filtered tracks");
      this.setState((prevState) => ({
        externalState: {
          ...prevState.externalState,
          isCameraEnabled: false,
          localTracks: [...newTracks],
        },
      }));

      // this.logger.log("[disableCamera] Camera successfully disabled");
    });
  }

  async enableMicrophone() {
    return navigator.locks.request(this.lockKey, async () => {
      if (this.isPaused) {
        return;
      }

      const participantSession = this.storage?.getItem("session-state");

      const { room, localTracks } = this.state.externalState;
      // console.log("checking if room exists", room);
      if (!room) return;
      // this.logger.log("Room exists, proceeding...");

      this.updateSessionState({ isMicrophoneEnabled: true });
      // this.logger.log("Session state updated: isMicrophoneEnabled = true");

      this.setState((prevState) => ({
        externalState: {
          ...prevState.externalState,
          isMicrophoneEnabled: true,
        },
      }));
      // this.logger.log("Local state updated with new mic state");

      for (const track of localTracks) {
        if (track.kind === Track.Kind.Audio) {
          await room.localParticipant.unpublishTrack(track);
          await this.stopTrack(track);
        }
      }
      // this.logger.log("Previous audio tracks stopped...");

      const audioInputDevices = await Room.getLocalDevices("audioinput", true);
      const audioDevice = audioInputDevices[0];
      // this.logger.log("Audio input device selected");

      const audioTrack = await createLocalAudioTrack({
        deviceId: {
          exact: participantSession?.defaultMicrophone ?? audioDevice?.deviceId,
        },
        noiseSuppression: true,
        autoGainControl: true,
        echoCancellation: true,
        channelCount: 1,
      });
      // this.logger.log("Audio track created");

      const newTracks = localTracks.filter(
        (track) => track.kind !== Track.Kind.Audio,
      );
      // this.logger.log("Filtered out previous audio tracks");

      if (audioTrack) {
        // this.logger.log("Microphone enabled on participant");

        // this.logger.log("Publishing audio track...");
        await room.localParticipant.publishTrack(audioTrack, {
          audioPreset: AudioPresets.speech,
          dtx: true,
          red: true,
        });

        this.setState((prevState) => ({
          externalState: {
            ...prevState.externalState,
            isMicrophoneEnabled: true,
            localTracks: [...newTracks, audioTrack],
          },
        }));
        // this.logger.log("Local state updated with new audio track");
      }

      // this.logger.log("Microphone setup completed");
    });
  }

  async disableMicrophone() {
    return navigator.locks.request(this.lockKey, async () => {
      // this.logger.log("[disableMicrophone] Lock acquired");

      if (this.isPaused) {
        // this.logger.log("[disableMicrophone] Operation paused — exiting early");
        return;
      }

      const { room, localTracks } = this.state.externalState;
      if (!room) {
        // this.logger.log("[disableMicrophone] Room does not exist — aborting");
        return;
      }

      // this.logger.log("[disableMicrophone] Room exists — proceeding");

      // this.logger.log("[disableMicrophone] Updating session and UI state");
      this.updateSessionState({ isMicrophoneEnabled: false });
      this.setState((prevState) => ({
        externalState: {
          ...prevState.externalState,
          isMicrophoneEnabled: false,
        },
      }));

      const newTracks: LocalTrack[] = [];
      // this.logger.log(
      //   "[disableMicrophone] Iterating local tracks to stop audio",
      // );

      for (const track of localTracks) {
        if (track.kind === Track.Kind.Audio) {
          // this.logger.log(
          //   `[disableMicrophone] Unpublishing audio track: ${track.sid ?? "unknown"}`,
          // );
          await room.localParticipant.unpublishTrack(track);

          // this.logger.log("[disableMicrophone] Stopping audio track");
          await this.stopTrack(track);
        } else {
          newTracks.push(track); // retain non-audio tracks
        }
      }

      // this.logger.log(
      //   "[disableMicrophone] Updating state with filtered tracks",
      // );
      this.setState((prevState) => ({
        externalState: {
          ...prevState.externalState,
          isMicrophoneEnabled: false,
          localTracks: [...newTracks],
        },
      }));

      // this.logger.log("[disableMicrophone] Microphone successfully disabled");
    });
  }

  async emitDataMessage<EventType extends keyof MeetupDataStreamRoomEvents>(
    event: EventType,
    data: MeetupDataStreamRoomEvents[EventType],
    options: DataPublishOptions = {
      reliable: true,
      topic: MeetupDataStreamEventsTopics.RoomEvents,
    },
  ) {
    const message = JSON.stringify({ event, data });
    const { room } = this.state.externalState;

    options.topic = options.topic || MeetupDataStreamEventsTopics.RoomEvents;

    if (!room) {
      console.warn("⚠️ [emitDataMessage] Room not found in state");
      return;
    }

    const { localParticipant } = room;

    try {
      await localParticipant.publishData(
        new TextEncoder().encode(message),
        options,
      );
    } catch (error) {
      console.error("❌ [emitDataMessage] Error publishing data", error);
    }
  }

  enableScreenShare = async () => {
    return navigator.locks.request(this.lockKey, async () => {
      console.log(
        "🚀 ~ screen share enabled",
        this.state.permissions,
        this.state,
      );

      if (this.state.permissions.canShareScreen) {
        console.log("🚀 ~ screen share enabled");

        const { room } = this.state.externalState;

        if (room && this.isConnected) {
          await room.localParticipant.setScreenShareEnabled(true);
          this.setState((prevState) => ({
            externalState: {
              ...prevState.externalState,
              isScreenShared: true,
            },
          }));
        }
      } else {
        console.log(
          "You do not have the permission to share the screen",
          this.state.permissions.canShareScreen,
        );
      }
    });
  };

  disableScreenShare = async () => {
    return navigator.locks.request(this.lockKey, async () => {
      console.log("🚀 ~ screen share disabled");

      const { room } = this.state.externalState;
      if (room) {
        await room.localParticipant.setScreenShareEnabled(false);
        const updatedPresenters = this.state.externalState.presenters.filter(
          (presenter) => presenter.identity !== room.localParticipant.identity,
        );
        this.setState((prevState) => ({
          externalState: {
            ...prevState.externalState,
            isScreenShared: false,
            presenters: updatedPresenters,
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

  private async muteTrack(track: LocalTrack<Track.Kind>) {
    if (track) {
      await track.mute();
    }
  }

  private async unmuteTrack(track: LocalTrack<Track.Kind>) {
    if (track) {
      track.stop();
      await track.unmute();
    }
  }

  private async joinMeetupAsGuest(data: GuestJoinMeetupInput) {
    try {
      // Reset state before joining new meetup to prevent stale data
      this.resetMeetupState();

      const participantSession = this.storage?.getItem("session-state");

      this.setState((prevState) => ({
        externalState: {
          ...prevState.externalState,
          isCameraEnabled: participantSession?.isCameraEnabled ?? false,
          isMicrophoneEnabled: participantSession?.isMicrophoneEnabled ?? false,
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
        isCameraEnabled: participantSession?.isCameraEnabled ?? false,
        isMicrophoneEnabled: participantSession?.isMicrophoneEnabled ?? false,
        defaultCamera: participantSession?.defaultCamera,
        defaultMicrophone: participantSession?.defaultMicrophone,
        defaultSpeaker: participantSession?.defaultSpeaker,
      });

      // Check for and disconnect any existing duplicate participants before joining
      // if (data.id) {
      //   await this.disconnectExistingDuplicates(data.id, "");
      // }

      const response = await this.meetupService.joinMeetupAsGuest(data);
      console.log("checking response", response);
      if (response) {
        const {
          permissions,
          tokenResponse: { token, serverUri },
        } = response;

        const { time } = response;

        console.log("checking time", time);
        if (time?.endTime) {
          const currentTime = Date.now();
          const endTime = new Date(time?.endTime).getTime();

          const tenMinutesBefore = calculateTenMinutesBeforeEnd(time?.endTime);
          const oneMinuteBefore = calculateOneMinuteBeforeEnd(time?.endTime);

          if (tenMinutesBefore > currentTime) {
            setTimeout(() => {
              const newCurrentTime = Date.now();
              const remainingTime = endTime - newCurrentTime;
              console.log("10 minutes before meetup ends");
              this.meetupEndStatus$.next({
                type: AVMeetupEndStatus.TenMinutesBefore,
                remainingTime: remainingTime,
              });
            }, tenMinutesBefore - currentTime);
          }

          if (oneMinuteBefore > currentTime) {
            setTimeout(() => {
              const newCurrentTime = Date.now();
              const remainingTime = endTime - newCurrentTime;
              console.log("1 minute before meetup ends");
              this.meetupEndStatus$.next({
                type: AVMeetupEndStatus.OneMinuteBefore,
                remainingTime: remainingTime,
              });
            }, oneMinuteBefore - currentTime);
          }
        }

        await this.connectRoom(serverUri, token);

        // Update state with connection information and permissions
        this.setState((prevState) => ({
          externalState: {
            ...prevState.externalState,
            isConnected: true,
            isActive: true,
            session: response.session,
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

  private async joinMeetup(
    id: string,
    spaceId: string,
    options?: { audio?: boolean; video?: boolean },
  ): Promise<JoinMeetupResponse["joinMeetup"]> {
    {
      try {
        // Reset state before joining new meetup to prevent stale data
        this.resetMeetupState();

        const participantSession = this.storage?.getItem("session-state");

        this.setState(
          (prevState) => ({
            externalState: {
              ...prevState.externalState,
              meetupId: id,
              spaceId: spaceId,
              isCameraEnabled: participantSession?.isCameraEnabled ?? false,
              backgroundType: participantSession?.backgroundType,
              virtualBackgroundUrl: participantSession?.virtualBackgroundUrl,
              blurLevel: participantSession?.blurLevel,
              isMicrophoneEnabled:
                participantSession?.isMicrophoneEnabled ?? false,
              activeDeviceMap: {
                ...prevState.externalState.activeDeviceMap,
                camera: participantSession?.defaultCamera,
                microphone: participantSession?.defaultMicrophone,
                speaker: participantSession?.defaultSpeaker,
              },
            },
          }),
          () => {
            this.updateSessionState({
              isCameraEnabled: participantSession?.isCameraEnabled ?? false,
              isMicrophoneEnabled:
                participantSession?.isMicrophoneEnabled ?? false,
              defaultCamera: participantSession?.defaultCamera,
              defaultMicrophone: participantSession?.defaultMicrophone,
              defaultSpeaker: participantSession?.defaultSpeaker,
              backgroundType: participantSession?.backgroundType,
              blurLevel: participantSession?.blurLevel,
              virtualBackgroundUrl: participantSession?.virtualBackgroundUrl,
            });
          },
        );

        // Check for and disconnect any existing duplicate participants before joining
        // console.log("disconnecting existing duplicates if any when joining");
        // await this.disconnectExistingDuplicates(id, spaceId);

        // Update session state with camera and microphone availability

        const response = await this.meetupService.joinMeetup(id, spaceId);

        if (response) {
          const {
            permissions,
            tokenResponse: { token, serverUri },
            meetup,
          } = response;

          const { time } = response;

          console.log("checking time", time);
          if (time?.endTime) {
            const currentTime = Date.now();
            const endTime = new Date(time?.endTime).getTime();

            const tenMinutesBefore = calculateTenMinutesBeforeEnd(
              time?.endTime,
            );
            const oneMinuteBefore = calculateOneMinuteBeforeEnd(time?.endTime);

            if (tenMinutesBefore > currentTime) {
              setTimeout(() => {
                const newCurrentTime = Date.now();
                const remainingTime = endTime - newCurrentTime;
                console.log("10 minutes before meetup ends");
                this.meetupEndStatus$.next({
                  type: AVMeetupEndStatus.TenMinutesBefore,
                  remainingTime: remainingTime,
                });
              }, tenMinutesBefore - currentTime);
            }

            if (oneMinuteBefore > currentTime) {
              setTimeout(() => {
                const newCurrentTime = Date.now();
                const remainingTime = endTime - newCurrentTime;
                console.log("1 minute before meetup ends");
                this.meetupEndStatus$.next({
                  type: AVMeetupEndStatus.OneMinuteBefore,
                  remainingTime: remainingTime,
                });
              }, oneMinuteBefore - currentTime);
            }
          }
          console.log("connectRoom connectRoom =============");
          await this.connectRoom(serverUri, token, options);

          // Update state with connection information and permissions
          this.setState((prevState) => ({
            externalState: {
              ...prevState.externalState,
              isConnected: true,
              isActive: true,
              session: response.session,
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

  private participantMetadataToJSON = (
    metadata?: string,
  ): MeetupParticipantMetadata => {
    if (metadata) {
      try {
        return JSON.parse(metadata);
      } catch (error) {
        console.log("Error parsing localParticipant metadata:", error);
      }
    }

    return {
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
    };
  };

  private roomMetadataToJSON = (metadata?: string): MeetupRoomMetadata => {
    if (metadata) {
      try {
        const roomMetadata: MeetupRoomMetadata = JSON.parse(metadata);
        if (!roomMetadata.layout) {
          roomMetadata.layout = "grid";
        }
        return roomMetadata;
      } catch (error) {
        console.error("Error parsing localParticipant metadata:", error);
      }
    }

    return {
      layout: "grid",
      pinnedSpeakers: [],
    };
  };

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
          this.storage?.setItem("session-state", {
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
          this.storage?.setItem("session-state", {
            isCameraEnabled: true,
            isMicrophoneEnabled: true,
            backgroundType: "none",
            blurLevel: "none",
            virtualBackgroundUrl: "",
            defaultCamera: this.state.externalState.activeDeviceMap.camera,
            defaultMicrophone:
              this.state.externalState.activeDeviceMap.microphone,
            defaultSpeaker: this.state.externalState.activeDeviceMap.speaker,
          });
          this.handleDisconnect();
          return {
            state: true,
            message: "More than one host detected, leaving meetup.",
          };
        } else if (hostCount === 1 && participants.length === 1) {
          localTracks.forEach((track) => {
            track.stop();
          });
          this.storage?.setItem("session-state", {
            isCameraEnabled: true,
            isMicrophoneEnabled: true,
            backgroundType: "none",
            blurLevel: "none",
            virtualBackgroundUrl: "",
            defaultCamera: this.state.externalState.activeDeviceMap.camera,
            defaultMicrophone:
              this.state.externalState.activeDeviceMap.microphone,
            defaultSpeaker: this.state.externalState.activeDeviceMap.speaker,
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
        this.storage?.setItem("session-state", {
          isCameraEnabled: true,
          isMicrophoneEnabled: true,
          backgroundType: "none",
          blurLevel: "none",
          virtualBackgroundUrl: "",
          defaultCamera: this.state.externalState.activeDeviceMap.camera,
          defaultMicrophone:
            this.state.externalState.activeDeviceMap.microphone,
          defaultSpeaker: this.state.externalState.activeDeviceMap.speaker,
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

  private async stopTrack(track: LocalTrack<Track.Kind>) {
    if (track) {
      track.stop();
      track.mediaStreamTrack.stop();
    }
  }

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
      this.storage?.setItem("session-state", {
        isCameraEnabled: true,
        isMicrophoneEnabled: true,
        backgroundType: "none",
        blurLevel: "none",
        virtualBackgroundUrl: "",
        defaultCamera: this.state.externalState.activeDeviceMap.camera,
        defaultMicrophone: this.state.externalState.activeDeviceMap.microphone,
        defaultSpeaker: this.state.externalState.activeDeviceMap.speaker,
      });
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

  private resetMeetupState() {
    console.log("🔄 Resetting meetup state for new session...");

    // Clean up active media and connections before resetting state
    this.cleanupActiveResources();

    // Reset all meetup-related state
    this.setState((prevState) => ({
      externalState: {
        ...prevState.externalState,
        room: undefined,
        isCameraEnabled: false,
        isRecording: false,
        isSpeakerEnabled: true,
        isMicrophoneEnabled: false,
        isWhisperMicrophoneEnabled: false,
        isScreenShared: false,
        isPinned: false,
        isCanvasStarted: false,
        remoteParticipant: [],
        localParticipant: undefined,
        isAuthenticated: false,
        isConnected: false,
        isActive: false,
        localTracks: [],
        layout: "grid",
        pinnedSpeakers: [],
        presenters: [],
        isPreviewActive: false,
        participantsInfo: [],
        meetupId: undefined,
        spaceId: undefined,
      },
    }));

    // Reset subjects
    this.subjects.roomDisconnect.next("reset");
    this.dataChannel.reset();

    console.log("✅ Meetup state reset complete");
  }

  private cleanupActiveResources() {
    console.log("🧹 Cleaning up active resources...");

    const { room, localTracks, isScreenShared, whisperRoom } =
      this.state.externalState;

    // Stop screen share if active
    if (isScreenShared && room) {
      console.log("🖥️ Stopping active screen share...");
      try {
        room.localParticipant.setScreenShareEnabled(false);
      } catch (error) {
        console.warn("Failed to stop screen share:", error);
      }
    }

    // Stop all local tracks properly
    // if (localTracks.length > 0) {
    //   console.log("🎬 Stopping local tracks...");
    //   localTracks.forEach((track) => {
    //     try {
    //       if (track.mediaStreamTrack) {
    //         track.mediaStreamTrack.stop();
    //       }
    //       track.stop();
    //     } catch (error) {
    //       console.warn("Error stopping track:", error);
    //     }
    //   });
    // }

    // Close whisper room if exists
    // if (whisperRoom) {
    //   console.log("🔇 Closing whisper room...");
    //   try {
    //     whisperRoom.close();
    //   } catch (error) {
    //     console.warn("Error closing whisper room:", error);
    //   }
    // }

    // Disconnect from room if connected
    // if (room && room.state !== "disconnected") {
    //   console.log("🚪 Disconnecting from room...");
    //   try {
    //     // Detach listeners first to prevent memory leaks
    //     this.detachRoomListeners(room);
    //     // Disconnect the room
    //     room.disconnect(true);
    //   } catch (error) {
    //     console.warn("Error disconnecting room:", error);
    //   }
    // }

    console.log("✅ Resource cleanup complete");
  }

  private readonly actions: MeetupActions;

  private checkForRemoteDuplicates(participants: Participant[]): boolean {
    const currentUserId = this.props.userId;
    const { room } = this.state.externalState;
    if (!currentUserId) {
      console.log("⚠️ No current user ID available, skipping duplicate check");
      return false;
    }

    // Find local participant
    // const localParticipant = participants.find(
    //   (p) => p instanceof LocalParticipant,
    // );
    const localParticipant = room?.localParticipant;

    if (!localParticipant) {
      console.log("⚠️ No local participant found, skipping duplicate check");
      return false;
    }

    // Check if there are any remote participants with the same userId as local participant
    const remoteDuplicates = participants.filter((p) => {
      if (p instanceof LocalParticipant) {
        return false; // Skip local participant
      }

      try {
        const metadata = p.metadata ? JSON.parse(p.metadata) : null;
        const userId = metadata?.userId;
        return userId === currentUserId;
      } catch (error) {
        console.error("Error parsing participant metadata:", error);
        return false;
      }
    });

    if (remoteDuplicates.length > 0) {
      console.log(
        `🔍 Found ${remoteDuplicates.length} remote duplicate(s) of current user (${currentUserId})`,
        remoteDuplicates.map((p) => ({ name: p.name, identity: p.identity })),
      );
      return true;
    }

    console.log("✅ No remote duplicates found, skipping filtering");
    return false;
  }

  private async filterDuplicateParticipants(
    participants: Participant[],
  ): Promise<Participant[]> {
    const seenUserIds = new Set<string>();
    const filteredParticipants: Participant[] = [];
    const duplicateParticipants: Participant[] = [];

    // Get current user ID for comparison
    const currentUserId = this.props.userId;
    if (!currentUserId) {
      console.log(
        "⚠️ No current user ID available, returning all participants",
      );
      return participants;
    }

    // First pass: collect all participants and identify duplicates
    for (const participant of participants) {
      try {
        const metadata = participant.metadata
          ? JSON.parse(participant.metadata)
          : null;
        const userId = metadata?.userId;

        if (!userId) {
          // If no userId, include the participant (fallback)
          filteredParticipants.push(participant);
          continue;
        }

        if (!seenUserIds.has(userId)) {
          seenUserIds.add(userId);
          filteredParticipants.push(participant);
        } else {
          // This is a duplicate, but we'll keep track of it
          duplicateParticipants.push(participant);
          console.log(
            `🔄 Found duplicate participant with userId: ${userId}, name: ${participant.name}, identity: ${participant.identity}`,
          );
        }
      } catch (error) {
        console.error("Error parsing participant metadata:", error);
        // If parsing fails, include the participant (fallback)
        filteredParticipants.push(participant);
      }
    }

    // Only disconnect duplicates of the current user (not all duplicates)
    if (duplicateParticipants.length > 0) {
      const localParticipant = participants.find(
        (p) => p instanceof LocalParticipant,
      );

      if (localParticipant) {
        // Find remote duplicates of the current user only
        const remoteDuplicates = duplicateParticipants.filter((p) => {
          try {
            const metadata = p.metadata ? JSON.parse(p.metadata) : null;
            return (
              metadata?.userId === currentUserId &&
              p instanceof RemoteParticipant
            );
          } catch {
            return false;
          }
        });

        // Only disconnect if we found duplicates of the current user
        if (remoteDuplicates.length > 0) {
          console.log(
            `🚫 Found ${remoteDuplicates.length} remote duplicate(s) of current user (${currentUserId})`,
          );

          // Disconnect remote duplicates from the room
          for (const duplicate of remoteDuplicates) {
            try {
              console.log(
                `🔄 Disconnecting duplicate remote participant: ${duplicate.name} (${duplicate.identity})`,
              );

              // Disconnect the remote participant from the room
              await this.disconnectRemoteParticipant(
                duplicate as RemoteParticipant,
              );
            } catch (error) {
              console.error(
                `❌ Failed to disconnect duplicate participant ${duplicate.identity}:`,
                error,
              );
            }
          }

          console.log(
            `✅ Disconnected ${remoteDuplicates.length} remote duplicates of current user`,
          );
        } else {
          console.log(
            `ℹ️ Found ${duplicateParticipants.length} duplicate(s) but none are of current user (${currentUserId})`,
          );
        }
      }
    }

    return filteredParticipants;
  }

  private async disconnectExistingDuplicates(
    meetupId: string,
    spaceId: string,
  ): Promise<void> {
    try {
      console.log(
        `🔍 Checking for existing duplicate participants in meetup: ${meetupId}`,
      );

      // Get current user info from storage or props
      const participantSession = this.storage?.getItem("session-state");
      const currentUserId = this.props.userId;

      if (!currentUserId) {
        console.log(
          "⚠️ No current user ID available, skipping duplicate check",
        );
        return;
      }

      // Get current room if it exists
      const { room } = this.state.externalState;
      if (room && room.name === meetupId) {
        console.log(
          "🏠 Room already exists, checking for duplicates in current room",
        );

        const remotes = room.remoteParticipants
          ? Array.from(room.remoteParticipants.values())
          : [];

        // Find remote participants with the same userId
        const duplicates = remotes.filter((participant) => {
          try {
            const metadata = participant.metadata
              ? JSON.parse(participant.metadata)
              : null;
            return metadata?.userId === currentUserId;
          } catch {
            return false;
          }
        });

        if (duplicates.length > 0) {
          console.log(
            `🚫 Found ${duplicates.length} existing duplicate(s) in current room`,
          );

          // Disconnect all duplicates
          for (const duplicate of duplicates) {
            try {
              console.log(
                `🔄 Disconnecting existing duplicate: ${duplicate.name} (${duplicate.identity})`,
              );
              await this.disconnectRemoteParticipant(duplicate);
            } catch (error) {
              console.error(
                `❌ Failed to disconnect existing duplicate ${duplicate.identity}:`,
                error,
              );
            }
          }

          console.log(
            `✅ Disconnected ${duplicates.length} existing duplicate(s)`,
          );
        } else {
          console.log("✅ No existing duplicates found in current room");
        }
      } else {
        console.log(
          "🏠 No existing room or different room, checking server for duplicates",
        );

        // If no room exists, we can't check for duplicates yet
        // The duplicates will be handled after joining in onParticipantsChanged
        console.log("ℹ️ Will check for duplicates after joining the room");
      }
    } catch (error) {
      console.error("❌ Error checking for existing duplicates:", error);
      // Don't throw error - we still want to join the meetup even if duplicate check fails
    }
  }

  private async disconnectRemoteParticipant(
    participant: RemoteParticipant,
  ): Promise<void> {
    try {
      // Get the room instance
      const { room, meetupId, spaceId } = this.state.externalState;
      if (!room) {
        console.warn("❌ No room available to disconnect participant");
        return;
      }

      console.log(
        `🔄 Attempting to kick duplicate remote participant: ${participant.identity}`,
      );

      // Use the existing kickParticipant method from MeetupService
      // This will actually disconnect the participant from the server
      await this.meetupService.kickParticipant({
        roomName: room.name, // Use room name as roomName
        identity: participant.identity,
      });
      console.log("before calling rejoin meetup when duplicate participant", {
        meetupId,
        spaceId,
      });
      if (meetupId && spaceId) {
        console.log("calling rejoin meetup when duplicate participant", {
          meetupId,
          spaceId,
        });
        await this.meetupService.reJoinMeetup(meetupId, spaceId);
      }

      console.log(
        `✅ Successfully kicked duplicate participant: ${participant.identity}`,
      );
    } catch (error) {
      console.error(
        `❌ Error kicking remote participant ${participant.identity}:`,
        error,
      );

      // Fallback: Try to send a data message to notify about duplicate
      try {
        const disconnectMessage = {
          participantId: participant.identity,
          reason: "duplicate_user_detected",
        };

        await this.emitDataMessage("roomMessage" as any, disconnectMessage);
        console.log(
          `📡 Fallback: Disconnect signal sent for participant: ${participant.identity}`,
        );
      } catch (fallbackError) {
        console.error(
          `❌ Fallback also failed for participant ${participant.identity}:`,
          fallbackError,
        );
      }
    }
  }

  render() {
    const { children } = this.props;

    return (
      <MeetupContext.Provider
        value={{
          state: this.state.externalState,
          actions: this.actions,
          permissions: this.state.permissions,
          subjects: this.subjects,
          observers: this.observer,
          service: this.meetupService,
        }}
      >
        <div
          ref={this.whisperContaierRef}
          style={{
            display: "none",
          }}
          id="whisper-audio-container"
        />
        <MeetupAudioStreams volume={this.state.volume} />
        {children}
      </MeetupContext.Provider>
    );
  }
}
