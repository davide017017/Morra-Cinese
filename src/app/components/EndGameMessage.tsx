import React from 'react';
import { FaTrophy, FaSkull } from 'react-icons/fa';
import { PropsEndGameMessage } from '../types/types';
import Modal from './Modal';

const buttonClassName =
    'text-white font-bold py-3 px-5 rounded-lg text-lg focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-black';

const EndGameMessage: React.FC<PropsEndGameMessage> = ({ message, isWin, onReset, onReturnToMenu, onClose }) => (
    <Modal
        labelledBy="end-game-title"
        onClose={onClose}
        className={`p-6 sm:p-10 rounded-lg border-4 border-black bg-gradient-to-r ${isWin ? 'from-green-200 to-green-400' : 'from-red-100 to-red-300'}`}
    >
        {isWin ? (
            <FaTrophy className="text-6xl text-yellow-700 animate-pulse mb-6" />
        ) : (
            <FaSkull className="text-6xl text-gray-700 animate-rotate mb-6" />
        )}
        <h2 id="end-game-title" className={`text-3xl font-bold mb-6 ${isWin ? 'text-green-950' : 'text-red-900'}`}>
            {message}
        </h2>
        <div className="flex gap-4">
            <button type="button" className={`bg-blue-700 hover:bg-blue-800 ${buttonClassName}`} onClick={onReset}>
                Rigioca
            </button>
            <button type="button" className={`bg-gray-600 hover:bg-gray-700 ${buttonClassName}`} onClick={onReturnToMenu}>
                Torna al menu
            </button>
        </div>
    </Modal>
);

export default EndGameMessage;
