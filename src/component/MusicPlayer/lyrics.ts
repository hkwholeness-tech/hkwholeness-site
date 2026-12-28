export const VERSE = ["山峰修醫道", "採水煉丹心", "指尖凝劍氣", "妙手撫病沉"];

export const CHORUS = ["我手即我心", "我心可落針", "氣針隨心發", "天醫救萬人"];

export function timed(texts: string[], times: number[]) {
    return texts.map((text, i) => ({time: times[i], text}));
}
