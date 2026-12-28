import React from "react";
import PlayActiveImage from "./asset/play-active.webp";
import PlayImage from "./asset/play.webp";
import ShuffleActiveImage from "./asset/label-shuffle-active.webp";
import ShuffleImage from "./asset/label-shuffle.webp";
import "./index.css";

interface Track {
    src: string;
    lines: {time: number; text: string}[];
    // 有給才換掉「聆聽」鍵的圖
    name?: string;
    image?: string;
    activeImage?: string;
}

interface Props {
    src: string;
    lines: Track["lines"];
    // 有給才顯示「隨聽」鍵
    playlist?: Track[];
}

export const MusicPlayer = (props: Props) => {
    const rootRef = React.useRef<HTMLDivElement>(null);
    const audioRef = React.useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = React.useState(false);
    const [currentTime, setCurrentTime] = React.useState<number | null>(null);
    // null 是正常模式；數字是隨聽模式正在播的曲目
    const [trackIndex, setTrackIndex] = React.useState<number | null>(null);
    const queueRef = React.useRef<number[]>([]);
    const removeUnlockRef = React.useRef(() => {});
    // 「隨聽」鍵平時隱藏，滑鼠移到或手指點到石面才發光顯示；啟動後字轉金色
    const [isShuffleShown, setIsShuffleShown] = React.useState(false);
    const shuffleRef = React.useRef<HTMLButtonElement>(null);
    // 觸控時第一下只顯示，第二下才算點選
    const revealOnlyRef = React.useRef(false);
    const hideTimerRef = React.useRef<number | undefined>(undefined);
    const track = trackIndex === null ? undefined : props.playlist?.[trackIndex];
    const lines = track?.lines ?? props.lines;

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

    // 一輪把全部曲目隨機播一次，播完重新洗牌；新一輪第一首不跟上一首重複
    const playNext = (previous: number | null) => {
        const audio = audioRef.current;
        if (!audio || !props.playlist) {
            return;
        }
        if (queueRef.current.length === 0) {
            const queue = props.playlist.map((_, i) => i);
            for (let i = queue.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [queue[i], queue[j]] = [queue[j], queue[i]];
            }
            if (queue.length > 1 && queue[0] === previous) {
                queue.push(queue.shift()!);
            }
            queueRef.current = queue;
        }
        const next = queueRef.current.shift()!;
        // 直接換 src 並在同一個事件內播放，手機才不會攔截下一首
        audio.src = props.playlist[next].src;
        setTrackIndex(next);
        setCurrentTime(0);
        audio.play().catch(() => setIsPlaying(false));
    };

    const toggleShuffle = () => {
        const audio = audioRef.current;
        if (!audio) {
            return;
        }
        removeUnlockRef.current();
        queueRef.current = [];
        if (trackIndex === null) {
            playNext(null);
            return;
        }
        audio.pause();
        audio.src = props.src;
        setTrackIndex(null);
        setIsPlaying(false);
        setCurrentTime(null);
    };

    const onShufflePointerDown = (event: React.PointerEvent) => {
        revealOnlyRef.current = event.pointerType !== "mouse" && !isShuffleShown;
    };

    const onShuffleClick = () => {
        if (revealOnlyRef.current) {
            revealOnlyRef.current = false;
            setIsShuffleShown(true);
            return;
        }
        toggleShuffle();
    };

    // 觸控沒有「移開」：點選後停兩秒讓人看到顏色再收起
    const onShufflePointerUp = (event: React.PointerEvent) => {
        window.clearTimeout(hideTimerRef.current);
        if (event.pointerType !== "mouse" && !revealOnlyRef.current) {
            hideTimerRef.current = window.setTimeout(() => setIsShuffleShown(false), 2000);
        }
    };

    React.useEffect(() => () => window.clearTimeout(hideTimerRef.current), []);

    // 點到別處就收起
    React.useEffect(() => {
        if (!isShuffleShown) {
            return;
        }
        const hide = (event: PointerEvent) => {
            if (!shuffleRef.current?.contains(event.target as Node)) {
                setIsShuffleShown(false);
            }
        };
        document.addEventListener("pointerdown", hide);
        return () => document.removeEventListener("pointerdown", hide);
    }, [isShuffleShown]);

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

        removeUnlockRef.current = removeUnlock;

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
        if (trackIndex !== null) {
            playNext(trackIndex);
            return;
        }
        setIsPlaying(false);
        setCurrentTime(null);
    };

    // 四句一組、分兩行顯示，唱到下一組才跳；未播放和前奏時顯示第一組
    const active = currentTime === null ? null : lines.filter(line => line.time <= currentTime).length - 1;
    const first = active === null ? 0 : Math.max(active - (active % 4), 0);

    return (
        <div ref={rootRef} className="music-player" data-playing={isPlaying}>
            <button type="button" className="music-player__button" title="點擊切換播放/暫停" aria-label={track?.name ?? "聆聽"} aria-pressed={isPlaying} onClick={toggle}>
                <img src={track?.image ?? PlayImage} className="music-player__img music-player__img--idle" alt="" />
                <img src={track?.activeImage ?? PlayActiveImage} className="music-player__img music-player__img--glow" alt="" />
            </button>
            <div className="music-player__lyrics">
                {[first, first + 2]
                    .filter(start => start < lines.length)
                    .map(start => (
                        <div key={start} className="music-player__line">
                            {lines.slice(start, start + 2).map((line, i) => (
                                <span key={start + i}>{line.text}</span>
                            ))}
                        </div>
                    ))}
                {props.playlist && (
                    <button
                        ref={shuffleRef}
                        type="button"
                        className="music-player__shuffle"
                        data-show={isShuffleShown}
                        title="隨機連續播放"
                        aria-label="隨聽"
                        aria-pressed={trackIndex !== null}
                        onPointerEnter={event => event.pointerType === "mouse" && setIsShuffleShown(true)}
                        onPointerLeave={event => event.pointerType === "mouse" && setIsShuffleShown(false)}
                        onPointerDown={onShufflePointerDown}
                        onPointerUp={onShufflePointerUp}
                        onClick={onShuffleClick}
                    >
                        <img src={ShuffleImage} className="music-player__img music-player__shuffle-idle" alt="" />
                        <img src={ShuffleActiveImage} className="music-player__img music-player__shuffle-on" alt="" />
                    </button>
                )}
            </div>
            <audio ref={audioRef} src={props.src} preload="metadata" onPlay={onPlay} onTimeUpdate={event => !event.currentTarget.ended && currentTime !== null && setCurrentTime(event.currentTarget.currentTime)} onPause={() => setIsPlaying(false)} onEnded={onEnded} />
        </div>
    );
};
