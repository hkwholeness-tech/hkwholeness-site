import React from "react";
import classNames from "classnames";
import "./index.css";

interface Props {
    expected: string;
    onSuccess: () => void;
    compact?: boolean;
    onDismiss?: () => void;
}

export const PinPad = ({expected, onSuccess, compact, onDismiss}: Props) => {
    const [pin, setPin] = React.useState("");
    const [error, setError] = React.useState(false);

    const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value.replace(/\D/g, "").slice(0, expected.length);
        setError(false);
        if (value.length < expected.length) {
            setPin(value);
        } else if (value === expected) {
            onSuccess();
        } else {
            setPin("");
            setError(true);
        }
    };

    return (
        <div className={classNames("pin-pad", {"pin-pad--compact": compact, "is-error": error})}>
            {!compact && <p className="pin-pad__label">請輸入 6 位數字密碼</p>}
            <div className="pin-pad__field">
                {Array.from({length: expected.length}, (_, i) => (
                    <span key={i} className={classNames("pin-pad__box", {"is-active": i === pin.length})}>
                        {i < pin.length ? "●" : ""}
                    </span>
                ))}
                <input className="pin-pad__input" type="password" inputMode="numeric" autoComplete="off" aria-label="6 位數字密碼" autoFocus value={pin} onChange={onChange} onBlur={() => !pin && onDismiss?.()} />
            </div>
            <p className="pin-pad__error" role="alert">
                {error ? (compact ? "錯誤" : "密碼不正確") : ""}
            </p>
        </div>
    );
};
