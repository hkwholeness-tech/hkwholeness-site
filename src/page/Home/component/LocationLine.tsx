import React from "react";
import {ADDRESS_LINE_1, ADDRESS_LINE_2} from "../constant";

export const LocationLine = React.memo(() => {
    return (
        <address className="home-location" style={{fontStyle: "normal"}}>
            {ADDRESS_LINE_1}
            <br />
            {ADDRESS_LINE_2}
        </address>
    );
});
