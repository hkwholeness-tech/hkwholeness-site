import React from "react";
import {DOCTOR_SRC} from "../constant";

export const CenterPortrait = React.memo(() => {
    return (
        <a className="home-portrait" href="https://staff.hkwholeness.com/" aria-label="職員內聯網" title="職員內聯網">
            <img src={DOCTOR_SRC} alt="能量破局師傅樣" className="home-portrait__img" />
        </a>
    );
});
