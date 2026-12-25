import React from "react";
import {Link, Outlet, useParams} from "react-router";
import {PinPad} from "../../component/PinPad";
import {NavBar} from "../../component/SiteLayout/NavBar";
import {FiveElementsWheel} from "../Home/component/FiveElementsWheel";
import CycloneDesktopImage from "../Home/asset/cyclone-desktop.webp";
import CycloneMobileImage from "../Home/asset/cyclone-mobile.webp";
import {useFiveElementsWheel} from "../Home/hook/useFiveElementsWheel";
import type {CycloneCssVars, ElementId} from "../Home/type";
import {login, SERVER} from "./api";
import {DOCTOR_SECTION, INTRANET_ELEMENTS, INTRANET_TITLE, PIN_STORAGE_KEY, SECTIONS, SESSION_STORAGE_KEY, type Section} from "./constant";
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

    const unlock = () => setUnlocked(true);

    if (unlocked) {
        return <Outlet />;
    }

    return (
        <div className="intranet">
            <IntranetHeader />
            <main className="intranet__main">
                <h1 className="intranet__title">{INTRANET_TITLE}</h1>
                <PinPad onSubmit={login} onSuccess={unlock} />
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

const ItemCard = ({item}: {item: Section["items"][number]}) => {
    const session = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    const content = (
        <>
            <span className="intranet__name">{item.name}</span>
            <span className="intranet__note">{item.note}</span>
        </>
    );

    if (item.href) {
        return (
            <a className="intranet__card" href={item.href} target="_blank" rel="noreferrer">
                {content}
                <span className="intranet__status">打開 ›</span>
            </a>
        );
    }

    if (item.tool && session) {
        return (
            <form method="post" action={`${SERVER}/s/go/${item.tool}`}>
                <input type="hidden" name="session" value={session} />
                <button type="submit" className="intranet__card">
                    {content}
                    <span className="intranet__status">打開 ›</span>
                </button>
            </form>
        );
    }

    return (
        <div className="intranet__card">
            {content}
            <span className="intranet__status">{item.tool ? "需用個人密碼" : "接駁中"}</span>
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
                        <li key={item.name}>
                            <ItemCard item={item} />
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
