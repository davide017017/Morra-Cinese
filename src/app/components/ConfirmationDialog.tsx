import React from 'react';
import { FaCheck, FaTimes } from 'react-icons/fa';
import { ConfirmationDialogProps } from '../types/types';
import Modal from './Modal';

const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({ message, secondaryMessage, onConfirm, onCancel }) => (
    <Modal labelledBy="confirmation-title" onClose={onCancel}>
        <h2 id="confirmation-title" className="mb-3 font-title text-2xl font-black">{message}</h2>
        <p className="mb-5 text-lg">{secondaryMessage}</p>
        <div className="grid w-full grid-cols-2 gap-3">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
                <FaTimes /> No
            </button>
            <button type="button" className="btn btn-primary" onClick={onConfirm}>
                <FaCheck /> Sì
            </button>
        </div>
    </Modal>
);

export default ConfirmationDialog;
