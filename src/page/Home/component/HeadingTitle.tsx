import React from "react";
import {PAGE_HEADING_LINES} from "../constant";

export const HeadingTitle = React.memo(() => {
    return (
        <h1 className="home-title">
            {PAGE_HEADING_LINES.map(line => (
                <span key={line} className="home-title__line">
                    {line}
                </span>
            ))}
        </h1>
    );
});
