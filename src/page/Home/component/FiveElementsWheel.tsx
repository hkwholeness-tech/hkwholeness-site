import React from "react";
import {FIVE_ELEMENTS} from "../constant";
import type {ElementId, FiveElement} from "../type";
import {CenterPortrait} from "./CenterPortrait";
import {ElementButton} from "./ElementButton";

interface Props {
    rotation: number;
    glowingId: ElementId | null;
    onSelect: (element: FiveElement) => void;
    onSpinEnd: (event: React.TransitionEvent<HTMLDivElement>) => void;
    elements?: FiveElement[];
    centerHref?: string;
    centerLabel?: string;
    onCenterClick?: () => void;
    belowCenter?: React.ReactNode;
}

export const FiveElementsWheel = React.memo((props: Props) => {
    return (
        <div className="home-wheel">
            <CenterPortrait href={props.centerHref} label={props.centerLabel} onClick={props.onCenterClick} />
            {props.belowCenter && <div className="home-wheel__below">{props.belowCenter}</div>}
            <div className="home-wheel__spin" style={{transform: `rotate(${props.rotation}deg)`}} onTransitionEnd={props.onSpinEnd}>
                {(props.elements ?? FIVE_ELEMENTS).map(element => (
                    <ElementButton key={element.id} element={element} rotation={props.rotation} isGlowing={props.glowingId === element.id} onSelect={props.onSelect} />
                ))}
            </div>
        </div>
    );
});
