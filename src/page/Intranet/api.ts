import {DEMO_PIN, PIN_STORAGE_KEY, SESSION_STORAGE_KEY} from "./constant";

// 診所系統（staff.hkwholeness.com）核對密碼；工具連結由它即時產生，不寫在網站裡
export const SERVER = "https://staff.hkwholeness.com";

/** 成功回 null，否則回要顯示的錯誤。000000 只進示範版面，拿不到任何資料。 */
export const login = async (pin: string): Promise<string | null> => {
    if (pin === DEMO_PIN) {
        window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
        window.sessionStorage.setItem(PIN_STORAGE_KEY, "1");
        return null;
    }

    try {
        const response = await fetch(`${SERVER}/s/login`, {method: "POST", body: new URLSearchParams({pin})});
        if (!response.ok) {
            return response.status === 429 ? "已鎖定" : "錯誤";
        }
        const data: {session: string} = await response.json();
        window.sessionStorage.setItem(SESSION_STORAGE_KEY, data.session);
        window.sessionStorage.setItem(PIN_STORAGE_KEY, "1");
        return null;
    } catch {
        return "未能連線";
    }
};
