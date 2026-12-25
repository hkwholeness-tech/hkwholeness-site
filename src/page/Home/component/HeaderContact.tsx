import React from "react";
import {ADDRESS_LINE_1, ADDRESS_LINE_2, PHONE_LINE, PHONE_URL} from "../constant";

export const HeaderContact = React.memo(() => {
    return (
        <div className="home-contact">
            <address className="home-contact__address">
                <span>📍 {ADDRESS_LINE_1.replace("地址：", "")}</span> <span>{ADDRESS_LINE_2}</span>
            </address>
            <a href={PHONE_URL} className="home-contact__phone">
                {PHONE_LINE}
            </a>
        </div>
    );
});
