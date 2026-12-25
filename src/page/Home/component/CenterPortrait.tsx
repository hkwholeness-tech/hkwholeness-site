import React from "react";
import {Link} from "react-router";
import {DOCTOR_SRC} from "../constant";

interface Props {
    href?: string;
    label?: string;
    onClick?: () => void;
}

export const CenterPortrait = React.memo(({href = "/intranet", label = "職員內聯網", onClick}: Props) => {
    if (onClick) {
        return (
            <button type="button" className="home-portrait" aria-label={label} title={label} onClick={onClick}>
                <img src={DOCTOR_SRC} alt="能量破局師傅樣" className="home-portrait__img" />
            </button>
        );
    }

    return (
        <Link className="home-portrait" to={href} aria-label={label} title={label}>
            <img src={DOCTOR_SRC} alt="能量破局師傅樣" className="home-portrait__img" />
        </Link>
    );
});
