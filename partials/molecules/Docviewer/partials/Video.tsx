import React, { useRef, useState } from "react";
import styles from "../Viewer.module.scss";
import { TFile } from "@atomic/molecules/Post/partials/File";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import {
  faBackwardStep,
  faBackward,
  faPause,
  faPlay,
  faForward,
  faForwardStep,
  faSlidersUp,
  faVolume,
  faVolumeXmark,
  faExpand,
} from "@fortawesome/pro-regular-svg-icons";
import formatTime from "../utils/formatTime";
import { ContentFragment } from "@type/graphql";
import { GeneralViewerFooter } from "./ViewerFooter";

const Video = (props: ContentFragment) => {
  const { url } = props;
  const videRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const onPlayPause = () => {
    if (isPlaying) {
      videRef.current?.pause();
    } else {
      videRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  const onBackwardStep = () => {
    if (!videRef.current) return;
    videRef.current.currentTime = 0;
  };
  const onBackward = () => {
    if (!videRef.current) return;
    const backwardTime = 10; // seconds to backward
    videRef.current.currentTime -= backwardTime;
  };

  const onForward = () => {
    if (!videRef.current) return;
    const forwardTime = 10; // seconds to forward
    videRef.current.currentTime += forwardTime;
  };
  const onForwardStep = () => {
    if (!videRef.current) return;
    videRef.current.currentTime = videRef.current?.duration;
  };

  const onMuteToggle = () => {
    if (!videRef.current) return;
    videRef.current.muted = !videRef.current.muted;
    setIsMuted(!isMuted);
  };

  const onFullScreen = () => {
    if (!videRef.current) return;
    videRef.current.requestFullscreen();
  };

  if (!url || url == null) return;
  return (
    <>
      <section className={styles.video} onDoubleClick={onFullScreen}>
        <video
          ref={videRef}
          onClick={onPlayPause}
          className={styles.file__frame}
          autoPlay={false}
          src={url}
          onLoadedMetadata={() => setDuration(videRef.current?.duration ?? 0)}
          onTimeUpdate={() => setCurrentTime(videRef.current?.currentTime ?? 0)}
        />
        <menu className={styles.video__menu}>
          <div className={styles.video__control}>
            <IconButton
              iconSize={32}
              size={45}
              icon={faBackwardStep}
              onClick={onBackwardStep}
            />
            <IconButton
              iconSize={32}
              size={45}
              icon={faBackward}
              onClick={onBackward}
            />
            <IconButton
              variant="white"
              iconSize={32}
              size={45}
              icon={isPlaying ? faPause : faPlay}
              className={styles.video__control__play}
              onClick={onPlayPause}
            />
            <IconButton
              iconSize={32}
              size={45}
              icon={faForward}
              onClick={onForward}
            />
            <IconButton
              iconSize={32}
              size={45}
              icon={faForwardStep}
              onClick={onForwardStep}
            />
          </div>
          <div className={styles.video__progress}>
            <span>{formatTime(currentTime)}</span>
            <input
              type="range"
              min="0"
              max={duration}
              step="1"
              value={currentTime}
              className={styles.progress}
              onChange={(e) => {
                if (!videRef.current) return;

                setCurrentTime(e.target.valueAsNumber);
                videRef.current.currentTime = e.target.valueAsNumber;
              }}
            />
            <span>{formatTime(duration)}</span>
          </div>
          <div>
            <IconButton
              iconSize={25}
              size={45}
              icon={isMuted ? faVolumeXmark : faVolume}
              onClick={onMuteToggle}
            />
            <IconButton
              iconSize={25}
              size={45}
              icon={faExpand}
              onClick={onFullScreen}
            />
          </div>
        </menu>
      </section>
      <GeneralViewerFooter content={props} />
    </>
  );
};

export default Video;
