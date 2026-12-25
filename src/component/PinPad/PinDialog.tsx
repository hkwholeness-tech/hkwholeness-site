import React from "react";
import {PinPad} from ".";

interface Props {
    expected: string;
    onSuccess: () => void;
    onClose: () => void;
}

export const PinDialog = ({expected, onSuccess, onClose}: Props) => {
    const ref = React.useRef<HTMLDialogElement>(null);

    React.useEffect(() => {
        const dialog = ref.current;
        dialog?.showModal();
        dialog?.querySelector("input")?.focus();
        return () => dialog?.close();
    }, []);

    return (
        <dialog ref={ref} className="pin-dialog" onCancel={onClose}>
            <PinPad expected={expected} onSuccess={onSuccess} />
            <button type="button" className="pin-dialog__close" onClick={onClose}>
                取消
            </button>
        </dialog>
    );
};
