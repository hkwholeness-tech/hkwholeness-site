import Clinic0531Image from "./asset/clinic-2025-05-31.webp";
import Clinic0809Image from "./asset/clinic-2026-08-09.webp";
import Clinic0823Image from "./asset/clinic-2026-08-23.webp";
import Clinic1122Image from "./asset/clinic-2026-11-22-1.jpg";
import Clinic1122_2Image from "./asset/clinic-2026-11-22-2.jpg";
import Clinic1122_3Image from "./asset/clinic-2026-11-22-3.jpg";
import Clinic1122_4Image from "./asset/clinic-2026-11-22-4.jpg";
import ClinicMapImage from "./asset/clinic-map.webp";
import ClinicVideo1 from "./asset/clinic-video-1.mp4";
import ClinicVideo2 from "./asset/clinic-video-2.mp4";
import ClinicVideo3 from "./asset/clinic-2026-11-22-1.mp4";
import TeachingCaritasImage from "./asset/teaching-caritas.webp";
import TeachingUnionImage from "./asset/teaching-union.webp";
import TianyiImage from "./asset/tianyi-illustration.webp";
import WaterImage from "./asset/water.webp";
import {CHORUS, VERSE, timed} from "../../component/MusicPlayer/lyrics";
import type {ClinicSession, TeachingCard, TianyiRow} from "./type";

export const WATERMARK_SRC = WaterImage;

export const TEACHING_CARDS: TeachingCard[] = [
    {
        image: TeachingUnionImage,
        alt: "工聯會教學",
        tag: "專業課程",
        title: "香港工會聯合會（工聯會）專題教學",
        desc: ["定期獲邀於工聯會開辦脊椎保健、氣針經絡與痛症預防等實用課程，結合理論與現場示範，推廣自主健康管理概念。"],
    },
    {
        image: TeachingCaritasImage,
        alt: "明愛教學",
        tag: "社區工作坊",
        title: "明愛長者與照顧者保健工作坊",
        desc: [
            "專為長者與照顧者設計，涵蓋",
            {strong: "扶抱不傷腰力學"},
            "、",
            {strong: "穴位按壓（如合谷、足三里）"},
            "及",
            {strong: "椅子/牆壁自助運動"},
            "等實用技巧，並透過情景模擬實習與動作指導，全面提升居家痛症管理與照護安全。",
        ],
    },
];

export const CLINIC_SESSIONS: ClinicSession[] = [
    {
        image: Clinic1122Image, 
        alt: "11月22日義診",
        date: "11月22日 (日)",
        location: "荔枝角長沙灣道匯豐銀行外",
    },
    {   
        image: Clinic1122_2Image, 
        alt: "11月22日義診",
        date: "11月22日 (日)",
        location: "荔枝角長沙灣道匯豐銀行外",
    },
    {   
        image: Clinic1122_3Image, 
        alt: "11月22日義診",
        date: "11月22日 (日)",
        location: "荔枝角長沙灣道匯豐銀行外",
    },
    {   
        image: Clinic1122_4Image, 
        alt: "11月22日義診",
        date: "11月22日 (日)",
        location: "荔枝角長沙灣道匯豐銀行外",
    },
    {
        image: Clinic0823Image,
        alt: "8月23日義診",
        date: "8月23日 (日)",
        location: "荔枝角長沙灣道匯豐銀行外",
    },
    {
        image: Clinic0809Image,
        alt: "8月9日義診",
        date: "8月9日 (日)",
        location: "幸福老人院",
    },
    {
        image: Clinic0531Image,
        alt: "5月31日義診",
        date: "5月31日 (日)",
        location: "荔枝角長沙灣道匯豐銀行外",
    },
];

export const CLINIC_MAP_SRC = ClinicMapImage;

export const CLINIC_VIDEOS = [ClinicVideo3, ClinicVideo2, ClinicVideo1];

export const TIANYI_IMAGE_SRC = TianyiImage;

export const TIANYI_ROWS: TianyiRow[] = [
    {item: "檢查費", fee: "$0", note: "僅提供目測經絡堵塞檢查"},
    {item: "氣針治療", fee: "$500", note: "首針免費，其後每針 $100（基本療程：6 針起）"},
];

// 時間（秒）對應 needle-follows-mind.m4a，換音樂時要重新對時
export const CHARITY_LYRICS = [
    ...timed(VERSE, [12.2, 19.3, 26.5, 32.8]),
    ...timed(CHORUS, [38.4, 41.9, 45.0, 48.7]),
    ...timed(CHORUS, [64.1, 67.4, 70.3, 74.2]),
    ...timed(CHORUS, [83.3, 86.4, 89.4, 94.2]),
];
