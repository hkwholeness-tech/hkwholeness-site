import React from "react";
import classNames from "classnames";
import "./index.css";

const LENGTH = 6;

interface Props {
    onSubmit: (pin: string) => Promise<string | null>;
    onSuccess: () => void;
    compact?: boolean;
    onDismiss?: () => void;
}

export const PinPad = ({onSubmit, onSuccess, compact, onDismiss}: Props) => {
    const [pin, setPin] = React.useState("");
    const [error, setError] = React.useState<string | null>(null);
    const [busy, setBusy] = React.useState(false);

    const onChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value.replace(/\D/g, "").slice(0, LENGTH);
        setError(null);
        setPin(value);
        if (value.length < LENGTH || busy) {
            return;
        }
        setBusy(true);
        const message = await onSubmit(value);
        setBusy(false);
        if (message === null) {
            onSuccess();
        } else {
            setPin("");
            setError(message);
        }
    };

    return (
        <div className={classNames("pin-pad", {"pin-pad--compact": compact, "is-error": error !== null})}>
            {!compact && <p className="pin-pad__label">請輸入 6 位數字密碼</p>}
            <div className="pin-pad__field">
                {Array.from({length: LENGTH}, (_, i) => (
                    <span key={i} className={classNames("pin-pad__box", {"is-active": i === pin.length})}>
                        {i < pin.length ? "●" : ""}
                    </span>
                ))}
                <input className="pin-pad__input" type="password" inputMode="numeric" autoComplete="off" aria-label="6 位數字密碼" autoFocus value={pin} readOnly={busy} onChange={onChange} onBlur={() => !pin && onDismiss?.()} />
            </div>
            <p className="pin-pad__error" role="alert">
                {error}
            </p>
        </div>
    );
};
