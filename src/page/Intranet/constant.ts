import {FIVE_ELEMENTS} from "../Home/constant";
import type {ElementId, FiveElement} from "../Home/type";

export const INTRANET_TITLE = "全治氣針職員內聯網";

// 示範版密碼：寫在公開的前端程式裡，沒有保護作用，接真實資料前必須改為伺服器驗證
export const DEMO_PIN = "000000";
export const PIN_STORAGE_KEY = "intranet-demo-unlocked";

export interface Section {
    title: string;
    items: {name: string; note: string}[];
}

export const DOCTOR_SECTION: Section = {
    title: "醫師預約戶口",
    items: [{name: "醫師預約頁", note: "醫師專用的預約戶口"}],
};

export const SECTIONS: Record<ElementId, Section> = {
    wood: {
        title: "預約",
        items: [
            {name: "代客預約", note: "現有網上預約頁（職員連結）"},
            {name: "查日曆", note: "查看預約日曆"},
            {name: "新客登記", note: "現有登記表頁"},
        ],
    },
    fire: {
        title: "任務",
        items: [
            {name: "今日任務", note: "現有任務清單頁"},
            {name: "到診登記", note: "現有到診頁"},
        ],
    },
    earth: {
        title: "客人",
        items: [
            {name: "客人資料", note: "查客人紀錄"},
            {name: "客人現況校正", note: "現有校正頁"},
        ],
    },
    metal: {
        title: "帳務",
        items: [
            {name: "查帳", note: "查客人帳目與餘額"},
            {name: "查流水", note: "查收款流水"},
            {name: "價錢單", note: "現有價錢單頁"},
            {name: "收款單", note: "現有收款單頁"},
        ],
    },
    water: {
        title: "管理",
        items: [
            {name: "出勤工時", note: "查簽到與工時"},
            {name: "對話紀錄", note: "查客人對話"},
        ],
    },
};

export const INTRANET_ELEMENTS: FiveElement[] = FIVE_ELEMENTS.map(element => ({...element, href: `/intranet/${element.id}`, caption: SECTIONS[element.id].title}));
