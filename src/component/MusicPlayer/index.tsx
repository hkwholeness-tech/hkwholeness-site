import React from "react";
import "./index.css";

interface Props {
    src: string;
    idleImage: string;
    activeImage: string;
    lines: string[];
}

export const MusicPlayer = (props: Props) => {
    const audioRef = React.useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = React.useState(false);
    const [isStarted, setIsStarted] = React.useState(false);
    const [duration, setDuration] = React.useState(0);

    const toggle = () => {
        const audio = audioRef.current;
        if (!audio) {
            return;
        }
        if (audio.paused) {
            audio.play().catch(() => setIsPlaying(false));
        } else {
            audio.pause();
        }
    };

    const onPlay = () => {
        setDuration(audioRef.current?.duration || 0);
        setIsPlaying(true);
        setIsStarted(true);
    };

    const onEnded = () => {
        setIsPlaying(false);
        setIsStarted(false);
    };

    return (
        <div className="music-player" data-active={isStarted && duration > 0} data-playing={isPlaying}>
            <button type="button" className="music-player__button" title="點擊切換播放/暫停" aria-label="聆聽" aria-pressed={isPlaying} onClick={toggle}>
                <img src={props.idleImage} className="music-player__img music-player__img--idle" alt="" />
                <img src={props.activeImage} className="music-player__img music-player__img--glow" alt="" />
            </button>
            <div className="music-player__lyrics">
                {props.lines.map(line => (
                    <div key={line} className="music-player__line" style={{animationDuration: `${duration}s`}}>
                        {line}
                    </div>
                ))}
            </div>
            <audio ref={audioRef} src={props.src} preload="metadata" onPlay={onPlay} onPause={() => setIsPlaying(false)} onEnded={onEnded} />
        </div>
    );
};
