import React from "react";
import "./index.css";

interface Props {
    src: string;
    idleImage: string;
    activeImage: string;
    lines: {time: number; text: string}[];
}

export const MusicPlayer = (props: Props) => {
    const rootRef = React.useRef<HTMLDivElement>(null);
    const audioRef = React.useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = React.useState(false);
    const [currentTime, setCurrentTime] = React.useState<number | null>(null);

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

    React.useEffect(() => {
        const audio = audioRef.current;
        if (!audio) {
            return;
        }

        const unlock = (event: Event) => {
            removeUnlock();
            // 點在播放鍵上交給 toggle，避免同一下先播後停
            if (!rootRef.current?.contains(event.target as Node)) {
                audio.play().catch(() => setIsPlaying(false));
            }
        };
        const removeUnlock = () => {
            document.removeEventListener("click", unlock);
            document.removeEventListener("touchend", unlock);
        };

        let isMounted = true;
        audio.play().catch(() => {
            if (isMounted) {
                document.addEventListener("click", unlock);
                document.addEventListener("touchend", unlock);
            }
        });

        return () => {
            isMounted = false;
            removeUnlock();
        };
    }, []);

    const onPlay = () => {
        setIsPlaying(true);
        setCurrentTime(audioRef.current?.currentTime ?? 0);
    };

    const onEnded = () => {
        setIsPlaying(false);
        setCurrentTime(null);
    };

    // 開始播放後兩句一組顯示，唱到下一組才跳；前奏時 active 為 -1
    const active = currentTime === null ? null : props.lines.filter(line => line.time <= currentTime).length - 1;
    const first = active === null ? 0 : Math.max(active - (active % 2), 0);

    return (
        <div ref={rootRef} className="music-player" data-playing={isPlaying}>
            <button type="button" className="music-player__button" title="點擊切換播放/暫停" aria-label="聆聽" aria-pressed={isPlaying} onClick={toggle}>
                <img src={props.idleImage} className="music-player__img music-player__img--idle" alt="" />
                <img src={props.activeImage} className="music-player__img music-player__img--glow" alt="" />
            </button>
            <div className="music-player__lyrics">
                {active !== null &&
                    props.lines.slice(first, first + 2).map((line, i) => (
                        <div key={first + i} className="music-player__line" data-current={first + i === active}>
                            {line.text}
                        </div>
                    ))}
            </div>
            <audio ref={audioRef} src={props.src} preload="metadata" onPlay={onPlay} onTimeUpdate={event => !event.currentTarget.ended && currentTime !== null && setCurrentTime(event.currentTarget.currentTime)} onPause={() => setIsPlaying(false)} onEnded={onEnded} />
        </div>
    );
};
