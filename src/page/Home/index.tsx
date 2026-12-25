import React from "react";
import {useNavigate} from "react-router";
import CycloneDesktopImage from "./asset/cyclone-desktop.webp";
import CycloneMobileImage from "./asset/cyclone-mobile.webp";
import MusicAsset from "./asset/music.mp3";
import {BottomInfoBar} from "./component/BottomInfoBar";
import {DesktopLyricsPanel} from "./component/DesktopLyricsPanel";
import {FiveElementsWheel} from "./component/FiveElementsWheel";
import {MobileTopBar} from "./component/MobileTopBar";
import {VerticalTitle} from "./component/VerticalTitle";
import {useBackgroundMusic} from "./hook/useBackgroundMusic";
import {useFiveElementsWheel} from "./hook/useFiveElementsWheel";
import type {CycloneCssVars, FiveElement} from "./type";
import {NavBar} from "../../component/SiteLayout/NavBar";
import {PinDialog} from "../../component/PinPad/PinDialog";
import {DEMO_PIN, PIN_STORAGE_KEY} from "../Intranet/constant";
import "./index.css";

export const HomePage = () => {
    const {audioRef, isPlaying, lyricsActive, toggle, fadeOut} = useBackgroundMusic();
    const {rotation, glowingId, selectElement, handleSpinEnd} = useFiveElementsWheel();
    const [isPinOpen, setIsPinOpen] = React.useState(false);
    const navigate = useNavigate();
    const openPin = React.useCallback(() => setIsPinOpen(true), []);
    const enterIntranet = () => {
        window.sessionStorage.setItem(PIN_STORAGE_KEY, "1");
        navigate("/intranet");
    };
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
            <NavBar />
            <div className="home-page__shell">
                <main className="home-page__main">
                    <div className="home-page__card" style={cycloneStyle}>
                        <DesktopLyricsPanel isPlaying={isPlaying} lyricsActive={lyricsActive} onToggle={toggle} />
                        <VerticalTitle />
                        <MobileTopBar isPlaying={isPlaying} lyricsActive={lyricsActive} onToggle={toggle} />
                        <FiveElementsWheel rotation={rotation} glowingId={glowingId} onSelect={onSelectElement} onSpinEnd={handleSpinEnd} onCenterClick={openPin} />
                        <BottomInfoBar />
                    </div>
                </main>
            </div>
            {isPinOpen && <PinDialog expected={DEMO_PIN} onSuccess={enterIntranet} onClose={() => setIsPinOpen(false)} />}
            <audio ref={audioRef} src={MusicAsset} preload="auto" />
        </div>
    );
};
