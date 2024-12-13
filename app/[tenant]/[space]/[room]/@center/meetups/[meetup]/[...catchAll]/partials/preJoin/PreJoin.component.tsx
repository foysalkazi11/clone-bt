// components/PreJoin.tsx
import React, { useEffect, useRef, useState } from "react";
import styles from "./PreJoin.module.scss";

const PreJoin: React.FC<{
  onJoin: (selectedMic: string, selectedCam: string) => void;
}> = ({ onJoin }) => {
  const [cameras, setCameras] = useState<MediaDeviceInfo[]>([]);
  const [microphones, setMicrophones] = useState<MediaDeviceInfo[]>([]);
  const [selectedCamera, setSelectedCamera] = useState<string | null>(null);
  const [selectedMic, setSelectedMic] = useState<string | null>(null);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    // Fetch available devices (cameras and microphones)
    const fetchDevices = async () => {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const videoDevices = devices.filter(
        (device) => device.kind === "videoinput",
      );
      const audioDevices = devices.filter(
        (device) => device.kind === "audioinput",
      );

      setCameras(videoDevices);
      setMicrophones(audioDevices);
      setSelectedCamera(videoDevices[0]?.deviceId || null);
      setSelectedMic(audioDevices[0]?.deviceId || null);
    };

    fetchDevices();
  }, []);

  const startVideoPreview = React.useCallback(async () => {
    if (!selectedCamera || !videoRef.current) return;

    stopVideoPreview();

    streamRef.current = await navigator.mediaDevices.getUserMedia({
      video: { deviceId: selectedCamera },
      audio: false,
    });

    videoRef.current.srcObject = streamRef.current;
    videoRef.current.play();
  }, [selectedCamera]);

  useEffect(() => {
    // Update video preview when camera changes
    if (selectedCamera) {
      startVideoPreview();
    }

    return () => {
      stopVideoPreview();
    };
  }, [selectedCamera, startVideoPreview]);

  const stopVideoPreview = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  const toggleVideo = () => {
    if (streamRef.current) {
      streamRef.current.getVideoTracks().forEach((track) => {
        track.enabled = !track.enabled;
      });
      setIsVideoOn((prev) => !prev);
    }
  };

  const toggleAudio = () => {
    if (streamRef.current) {
      streamRef.current.getAudioTracks().forEach((track) => {
        track.enabled = !track.enabled;
      });
      setIsAudioOn((prev) => !prev);
    }
  };

  const handleJoin = () => {
    if (selectedMic && selectedCamera) {
      onJoin(selectedMic, selectedCamera);
    }
  };

  return (
    <div className={styles.preJoin}>
      <div className={styles.videoContainer}>
        <video ref={videoRef} className={styles.video} />
        <div className={styles.controls}>
          <button onClick={toggleAudio}>
            {isAudioOn ? "Mute Audio" : "Unmute Audio"}
          </button>
          <button onClick={toggleVideo}>
            {isVideoOn ? "Turn Off Video" : "Turn On Video"}
          </button>
        </div>
      </div>
      <div className={styles.deviceSelector}>
        <div className={styles.selector}>
          <label htmlFor="camera">Camera</label>
          <select
            id="camera"
            value={selectedCamera || ""}
            onChange={(e) => setSelectedCamera(e.target.value)}
          >
            {cameras.map((camera) => (
              <option key={camera.deviceId} value={camera.deviceId}>
                {camera.label}
              </option>
            ))}
          </select>
        </div>
        <div className={styles.selector}>
          <label htmlFor="microphone">Microphone</label>
          <select
            id="microphone"
            value={selectedMic || ""}
            onChange={(e) => setSelectedMic(e.target.value)}
          >
            {microphones.map((mic) => (
              <option key={mic.deviceId} value={mic.deviceId}>
                {mic.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <button onClick={handleJoin} className={styles.joinButton}>
        Join Meeting
      </button>
    </div>
  );
};

export default PreJoin;
