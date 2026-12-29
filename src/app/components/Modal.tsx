'use client';

import React, { useLayoutEffect, useRef } from 'react';
import { ModalProps } from '../types/types';

const Modal: React.FC<ModalProps> = ({ labelledBy, onClose, className, children }) => {
    const dialogRef = useRef<HTMLDialogElement>(null);

    // La chiusura esplicita prima della rimozione restituisce il focus all'elemento che ha aperto il dialogo.
    useLayoutEffect(() => {
        const dialog = dialogRef.current;
        dialog?.showModal();
        return () => dialog?.close();
    }, []);

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={labelledBy}
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            onClick={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
            className="m-auto w-[calc(100%-2rem)] max-w-md bg-transparent p-0 backdrop:bg-black/50 backdrop:backdrop-blur-md"
        >
            <div className={`flex flex-col items-center text-center ${className}`}>{children}</div>
        </dialog>
    );
};

export default Modal;
