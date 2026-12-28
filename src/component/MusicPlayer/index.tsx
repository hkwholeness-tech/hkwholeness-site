import React from "react";
import PlayActiveImage from "./asset/play-active.webp";
import PlayImage from "./asset/play.webp";
import "./index.css";

interface Props {
    src: string;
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
            // 點在播放鍵上交給 toggle，避免同一下先播後停；點影片則不播音樂
            if (!rootRef.current?.contains(event.target as Node) && !(event.target instanceof HTMLVideoElement)) {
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

        // 點進 YouTube 影片時停音樂，避免兩邊同時有聲
        const pauseForVideo = () => {
            const frame = document.activeElement;
            if (frame instanceof HTMLIFrameElement && frame.src.includes("youtube.com")) {
                removeUnlock();
                audio.pause();
            }
        };
        window.addEventListener("blur", pauseForVideo);

        // 頁內影片開始播放時同樣停音樂（play 事件不冒泡，要用 capture）
        const pauseForLocalVideo = (event: Event) => {
            if (event.target instanceof HTMLVideoElement) {
                removeUnlock();
                audio.pause();
            }
        };
        document.addEventListener("play", pauseForLocalVideo, true);

        return () => {
            isMounted = false;
            window.removeEventListener("blur", pauseForVideo);
            document.removeEventListener("play", pauseForLocalVideo, true);
            removeUnlock();
        };
    }, []);

    const onPlay = () => {
        document.querySelectorAll("video").forEach(video => video.pause());
        setIsPlaying(true);
        setCurrentTime(audioRef.current?.currentTime ?? 0);
    };

    const onEnded = () => {
        setIsPlaying(false);
        setCurrentTime(null);
    };

    // 四句一組顯示，唱到下一組才跳；未播放和前奏時顯示第一組
    const active = currentTime === null ? null : props.lines.filter(line => line.time <= currentTime).length - 1;
    const first = active === null ? 0 : Math.max(active - (active % 4), 0);

    return (
        <div ref={rootRef} className="music-player" data-playing={isPlaying}>
            <button type="button" className="music-player__button" title="點擊切換播放/暫停" aria-label="聆聽" aria-pressed={isPlaying} onClick={toggle}>
                <img src={PlayImage} className="music-player__img music-player__img--idle" alt="" />
                <img src={PlayActiveImage} className="music-player__img music-player__img--glow" alt="" />
            </button>
            <div className="music-player__lyrics">
                {props.lines.slice(first, first + 4).map((line, i) => (
                    <div key={first + i} className="music-player__line">
                        {line.text}
                    </div>
                ))}
            </div>
            <audio ref={audioRef} src={props.src} preload="metadata" onPlay={onPlay} onTimeUpdate={event => !event.currentTarget.ended && currentTime !== null && setCurrentTime(event.currentTarget.currentTime)} onPause={() => setIsPlaying(false)} onEnded={onEnded} />
        </div>
    );
};
