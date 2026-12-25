import React from "react";
import {Link, Outlet, useParams} from "react-router";
import {PinPad} from "../../component/PinPad";
import {NavBar} from "../../component/SiteLayout/NavBar";
import {FiveElementsWheel} from "../Home/component/FiveElementsWheel";
import CycloneDesktopImage from "../Home/asset/cyclone-desktop.webp";
import CycloneMobileImage from "../Home/asset/cyclone-mobile.webp";
import {useFiveElementsWheel} from "../Home/hook/useFiveElementsWheel";
import type {CycloneCssVars, ElementId} from "../Home/type";
import {DEMO_PIN, DOCTOR_SECTION, INTRANET_ELEMENTS, INTRANET_TITLE, PIN_STORAGE_KEY, SECTIONS} from "./constant";
import "../Home/index.css";
import "./index.css";

const IntranetHeader = () => {
    return (
        <div className="intranet-header">
            <NavBar />
            <Link to="/" className="intranet-header__home">
                🏠 返回主頁
            </Link>
        </div>
    );
};

export const IntranetLayout = () => {
    const [unlocked, setUnlocked] = React.useState(() => window.sessionStorage.getItem(PIN_STORAGE_KEY) === "1");

    const unlock = () => {
        window.sessionStorage.setItem(PIN_STORAGE_KEY, "1");
        setUnlocked(true);
    };

    if (unlocked) {
        return <Outlet />;
    }

    return (
        <div className="intranet">
            <IntranetHeader />
            <main className="intranet__main">
                <h1 className="intranet__title">{INTRANET_TITLE}</h1>
                <PinPad expected={DEMO_PIN} onSuccess={unlock} />
            </main>
        </div>
    );
};

export const IntranetHome = () => {
    const {rotation, glowingId, selectElement, handleSpinEnd} = useFiveElementsWheel();
    const cycloneStyle: CycloneCssVars = {
        "--cyclone-desktop": `url("${CycloneDesktopImage}")`,
        "--cyclone-mobile": `url("${CycloneMobileImage}")`,
    };

    return (
        <div className="home-page intranet-home">
            <IntranetHeader />
            <div className="home-page__shell">
                <main className="home-page__main">
                    <div className="home-page__card" style={cycloneStyle}>
                        <h1 className="home-title">{INTRANET_TITLE}</h1>
                        <div className="home-mobile-bar">
                            <div className="home-mobile-bar__title">{INTRANET_TITLE}</div>
                        </div>
                        <FiveElementsWheel
                            rotation={rotation}
                            glowingId={glowingId}
                            onSelect={selectElement}
                            onSpinEnd={handleSpinEnd}
                            elements={INTRANET_ELEMENTS}
                            centerHref="/intranet/doctor"
                            centerLabel="醫師預約戶口"
                        />
                    </div>
                </main>
            </div>
        </div>
    );
};

export const IntranetSection = () => {
    const {section} = useParams();
    const content = section === "doctor" ? DOCTOR_SECTION : SECTIONS[section as ElementId];

    return (
        <div className="intranet">
            <IntranetHeader />
            <main className="intranet__main">
                <h1 className="intranet__title">{content?.title ?? "找不到這一頁"}</h1>
                <ul className="intranet__list">
                    {content?.items.map(item => (
                        <li key={item.name} className="intranet__card">
                            <span className="intranet__name">{item.name}</span>
                            <span className="intranet__note">{item.note}</span>
                            <span className="intranet__status">接駁中</span>
                        </li>
                    ))}
                </ul>
                <Link to="/intranet" className="intranet__back">
                    返回內聯網首頁
                </Link>
            </main>
        </div>
    );
};
