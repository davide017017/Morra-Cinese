import React from 'react';
import { FaCheck, FaTimes } from 'react-icons/fa';
import { ConfirmationDialogProps } from '../types/types';
import Modal from './Modal';

const buttonClassName =
    'text-white font-bold py-3 px-6 rounded-xl flex items-center transition duration-300 shadow-lg focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-blue-800';

const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({ message, secondaryMessage, onConfirm, onCancel }) => (
    <Modal labelledBy="confirmation-title" onClose={onCancel} className="border border-black bg-orange-200 p-8 rounded-3xl text-black">
        <h2 id="confirmation-title" className="text-2xl font-medium mb-2">{message}</h2>
        <p className="text-lg mb-4">{secondaryMessage}</p>
        <div className="flex justify-center w-full gap-4">
            <button type="button" className={`bg-rose-700 hover:bg-rose-800 ${buttonClassName}`} onClick={onCancel}>
                <FaTimes className="mr-2" /> No
            </button>
            <button type="button" className={`bg-emerald-700 hover:bg-emerald-800 ${buttonClassName}`} onClick={onConfirm}>
                <FaCheck className="mr-2" /> Sì
            </button>
        </div>
    </Modal>
);

export default ConfirmationDialog;
