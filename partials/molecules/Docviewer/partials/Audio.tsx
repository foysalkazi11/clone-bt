import { TFile } from "@atomic/molecules/Post/partials/File";
import React, { useRef, useState } from "react";
import styles from "../Viewer.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import {
  faBackward,
  faBackwardStep,
  faForward,
  faForwardStep,
  faPause,
  faPlay,
} from "@fortawesome/pro-solid-svg-icons";
import {
  faSlidersUp,
  faVolume,
  faVolumeSlash,
} from "@fortawesome/pro-light-svg-icons";
import formatTime from "../utils/formatTime";
import { ContentFragment } from "@type/graphql";
import { GeneralViewerFooter } from "./ViewerFooter";

const Audio = (content: ContentFragment) => {
  const { name, url } = content;
  const audioRef = useRef<HTMLAudioElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  if (!url || url == null) return;

  const onPlayPause = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  const onBackwardStep = () => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = 0;
  };
  const onBackward = () => {
    if (!audioRef.current) return;
    const backwardTime = 10; // seconds to backward
    audioRef.current.currentTime -= backwardTime;
  };

  const onForward = () => {
    if (!audioRef.current) return;
    const forwardTime = 10; // seconds to forward
    audioRef.current.currentTime += forwardTime;
  };
  const onForwardStep = () => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = audioRef.current?.duration;
  };

  const onMuteToggle = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !audioRef.current.muted;
    setIsMuted(!isMuted);
  };

  return (
    <>
      <section className={styles.audio}>
        <img className={styles.audio__art} src="/background/music.png" alt="" />
        <aside className={styles.audio__main}>
          <header className={styles.audio__header}>
            <h2>{name}</h2>
            <p>Gabriel Braun</p>
          </header>
          <div>
            <audio
              ref={audioRef}
              onLoadedMetadata={() =>
                setDuration(audioRef.current?.duration ?? 0)
              }
              onTimeUpdate={() =>
                setCurrentTime(audioRef.current?.currentTime ?? 0)
              }
            >
              <source src={url} type="audio/ogg" />
              <source src={url} type="audio/mpeg" />
              Your browser does not support the audio element.
            </audio>
            <input
              type="range"
              min={0}
              className={styles.progress}
              max={duration}
              step="1"
              value={currentTime}
              onChange={(e) => {
                if (!audioRef.current) return;

                setCurrentTime(e.target.valueAsNumber);
                audioRef.current.currentTime = e.target.valueAsNumber;
              }}
            />
            <div className={styles.audio__timeline}>
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>
          <div className={styles.audio__menu}>
            <IconButton
              iconSize={25}
              size={45}
              icon={faBackwardStep}
              variant="white"
              onClick={onBackwardStep}
            />
            <IconButton
              iconSize={25}
              size={45}
              icon={faBackward}
              variant="white"
              onClick={onBackward}
            />
            <IconButton
              size={77}
              icon={isPlaying ? faPause : faPlay}
              iconSize={32}
              className={styles.audio__control__play}
              onClick={onPlayPause}
            />
            <IconButton
              iconSize={25}
              size={45}
              icon={faForward}
              variant="white"
              onClick={onForward}
            />
            <IconButton
              iconSize={25}
              size={45}
              icon={faForwardStep}
              variant="white"
              onClick={onForwardStep}
            />
          </div>
          <footer className={styles.audio__settings}>
            <IconButton iconSize={25} size={45} icon={faSlidersUp} />
            <IconButton
              iconSize={25}
              size={45}
              icon={isMuted ? faVolumeSlash : faVolume}
              onClick={onMuteToggle}
            />
          </footer>
        </aside>
      </section>
      <GeneralViewerFooter content={content} />
    </>
  );
};

export default Audio;
