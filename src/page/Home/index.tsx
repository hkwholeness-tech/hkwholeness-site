import React from "react";
import {flushSync} from "react-dom";
import {useNavigate} from "react-router";
import CycloneDesktopImage from "./asset/cyclone-desktop.webp";
import CycloneMobileImage from "./asset/cyclone-mobile.webp";
import MusicAsset from "./asset/music.mp3";
import {BookingButton} from "./component/BookingButton";
import {DesktopLyricsPanel} from "./component/DesktopLyricsPanel";
import {FiveElementsWheel} from "./component/FiveElementsWheel";
import {LocationLine} from "./component/LocationLine";
import {MobileTopBar} from "./component/MobileTopBar";
import {VerticalTitle} from "./component/VerticalTitle";
import {useBackgroundMusic} from "./hook/useBackgroundMusic";
import {useFiveElementsWheel} from "./hook/useFiveElementsWheel";
import type {CycloneCssVars, FiveElement} from "./type";
import {PHONE_LINE, PHONE_URL} from "./constant";
import {NavBar} from "../../component/SiteLayout/NavBar";
import {PinPad} from "../../component/PinPad";
import {login} from "../Intranet/api";
import "./index.css";

export const HomePage = () => {
    const {audioRef, isPlaying, lyricsActive, toggle, fadeOut} = useBackgroundMusic();
    const {rotation, glowingId, selectElement, handleSpinEnd} = useFiveElementsWheel();
    const [isPinOpen, setIsPinOpen] = React.useState(false);
    const navigate = useNavigate();
    // 在點擊事件內同步聚焦，手機才會直接彈出鍵盤
    const openPin = React.useCallback(() => {
        flushSync(() => setIsPinOpen(true));
        document.querySelector<HTMLInputElement>(".home-wheel__below input")?.focus();
    }, []);
    const enterIntranet = () => navigate("/intranet");
    const cycloneStyle: CycloneCssVars = {
        "--cyclone-desktop": `url("${CycloneDesktopImage}")`,
        "--cyclone-mobile": `url("${CycloneMobileImage}")`,
    };

    const onSelectElement = (element: FiveElement) => {
        fadeOut();
        selectElement(element);
    };

    return (
        <div className="home-page">
            <NavBar
                aside={
                    <a href={PHONE_URL} className="home-phone">
                        {PHONE_LINE}
                    </a>
                }
            />
            <div className="home-page__shell">
                <main className="home-page__main">
                    <div className="home-page__card" style={cycloneStyle}>
                        <DesktopLyricsPanel isPlaying={isPlaying} lyricsActive={lyricsActive} onToggle={toggle} />
                        <VerticalTitle />
                        <MobileTopBar isPlaying={isPlaying} lyricsActive={lyricsActive} onToggle={toggle} />
                        <FiveElementsWheel rotation={rotation} glowingId={glowingId} onSelect={onSelectElement} onSpinEnd={handleSpinEnd} onCenterClick={openPin} belowCenter={isPinOpen && <PinPad compact onSubmit={login} onSuccess={enterIntranet} onDismiss={() => setIsPinOpen(false)} />} />
                        <BookingButton variant="desktop" />
                    </div>
                    <LocationLine />
                </main>
            </div>
            <audio ref={audioRef} src={MusicAsset} preload="auto" />
        </div>
    );
};
