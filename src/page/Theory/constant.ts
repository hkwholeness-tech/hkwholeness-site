const CHORUS = ["我手即我心", "用心可落針", "氣針隨心發", "天醫救萬人"];

const timed = (texts: string[], times: number[]) => texts.map((text, i) => ({time: times[i], text}));

// 時間（秒）對應 fingertip-qi-needle.m4a，換音樂時要重新對時
export const THEORY_LYRICS = [
    ...timed(["山峰修醫道", "煉水化丹心", "指尖凝劍氣", "妙手撫病沉"], [11.3, 19.1, 24.0, 31.8]),
    ...timed(CHORUS, [37.0, 44.2, 48.0, 53.8]),
    ...timed(CHORUS, [63.1, 69.7, 73.8, 79.3]),
    ...timed(CHORUS, [82.8, 89.0, 92.8, 97.6]),
];
