import React from "react";
import classNames from "classnames";
import {APPOINTMENT_ACTIVE_SRC, APPOINTMENT_SRC, WHATSAPP_URL} from "../constant";

export const BookingButton = React.memo((props: {variant: "desktop" | "mobile"}) => {
    return (
        <a href={WHATSAPP_URL} className={classNames("home-booking", `home-booking--${props.variant}`)} target="_blank" rel="noreferrer" title="專人預約">
            <div className="home-booking__frame">
                <img src={APPOINTMENT_SRC} className="home-booking__img home-booking__img--idle" alt="專人預約-白字" />
                <img src={APPOINTMENT_ACTIVE_SRC} className="home-booking__img home-booking__img--glow" alt="專人預約-金字" />
            </div>
        </a>
    );
});
