import WoodActiveImage from "../../component/MusicPlayer/asset/label-wood-active.webp";
import WoodImage from "../../component/MusicPlayer/asset/label-wood.webp";
import FireActiveImage from "../../component/MusicPlayer/asset/label-fire-active.webp";
import FireImage from "../../component/MusicPlayer/asset/label-fire.webp";
import EarthActiveImage from "../../component/MusicPlayer/asset/label-earth-active.webp";
import EarthImage from "../../component/MusicPlayer/asset/label-earth.webp";
import MetalActiveImage from "../../component/MusicPlayer/asset/label-metal-active.webp";
import MetalImage from "../../component/MusicPlayer/asset/label-metal.webp";
import WaterActiveImage from "../../component/MusicPlayer/asset/label-water-active.webp";
import WaterImage from "../../component/MusicPlayer/asset/label-water.webp";
import {CHORUS, timed} from "../../component/MusicPlayer/lyrics";
import {CONTACT_LYRICS} from "../Contact/constant";
import EarthSong from "../Contact/asset/my-hand-is-my-heart.m4a";
import HomeSong from "../Home/asset/music.mp3";
import {PRICING_LYRICS} from "../Pricing/constant";
import MetalSong from "../Pricing/asset/fingertip-falling-needle.m4a";
import {SPIRIT_LYRICS} from "../Spirit/constant";
import FireSong from "../Spirit/asset/qi-needle-follows-heart.m4a";
import {THEORY_LYRICS} from "../Theory/constant";
import WoodSong from "../Theory/asset/fingertip-qi-needle.m4a";
import WaterSong from "./asset/needle-follows-mind.m4a";
import {CHARITY_LYRICS} from "./constant";

// 「隨聽」的歌單：五行五首（按鈕顯示該行）加首頁短曲（不屬任何一行，按鈕維持「聆聽」）
export const SHUFFLE_PLAYLIST = [
    {name: "木", src: WoodSong, lines: THEORY_LYRICS, image: WoodImage, activeImage: WoodActiveImage},
    {name: "火", src: FireSong, lines: SPIRIT_LYRICS, image: FireImage, activeImage: FireActiveImage},
    {name: "土", src: EarthSong, lines: CONTACT_LYRICS, image: EarthImage, activeImage: EarthActiveImage},
    {name: "金", src: MetalSong, lines: PRICING_LYRICS, image: MetalImage, activeImage: MetalActiveImage},
    {name: "水", src: WaterSong, lines: CHARITY_LYRICS, image: WaterImage, activeImage: WaterActiveImage},
    // 時間（秒）對應首頁 music.mp3
    {src: HomeSong, lines: timed(CHORUS, [3.8, 9.9, 15.8, 22.6])},
];
