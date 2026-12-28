import {CHORUS, VERSE, timed} from "../../component/MusicPlayer/lyrics";

// 時間（秒）對應 qi-needle-follows-heart.m4a，換音樂時要重新對時
export const SPIRIT_LYRICS = [
    ...timed(VERSE, [13.4, 20.6, 26.5, 33.0]),
    ...timed(CHORUS, [39.0, 44.7, 51.7, 57.7]),
    ...timed(VERSE, [64.3, 70.9, 77.0, 83.4]),
    ...timed(CHORUS, [89.5, 95.2, 102.1, 108.0]),
    ...timed(VERSE, [127.4, 133.8, 140.1, 146.6]),
    ...timed(CHORUS, [152.3, 158.5, 165.1, 171.2]),
];
