import React from "react";
import {Link} from "react-router";
import {DOCTOR_SRC} from "../constant";

interface Props {
    href?: string;
    label?: string;
}

export const CenterPortrait = React.memo(({href = "/intranet", label = "職員內聯網"}: Props) => {
    return (
        <Link className="home-portrait" to={href} aria-label={label} title={label}>
            <img src={DOCTOR_SRC} alt="能量破局師傅樣" className="home-portrait__img" />
        </Link>
    );
});
