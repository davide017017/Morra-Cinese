import React from 'react';
import { FaTrophy, FaSkull } from 'react-icons/fa';
import { PropsEndGameMessage } from '../types/types';
import Modal from './Modal';

const EndGameMessage: React.FC<PropsEndGameMessage> = ({ message, isWin, onReset, onReturnToMenu, onClose }) => (
    <Modal labelledBy="end-game-title" onClose={onClose}>
        {isWin ? (
            <FaTrophy className="my-4 animate-pulse text-6xl text-yellow-700" />
        ) : (
            <FaSkull className="my-4 animate-rotate text-6xl text-ink" />
        )}
        <h2 id="end-game-title" className={`mb-6 font-title text-3xl font-black ${isWin ? 'text-green-900' : 'text-crimson'}`}>
            {message}
        </h2>
        <div className="grid w-full gap-3 sm:grid-cols-2">
            <button type="button" className="btn btn-primary" onClick={onReset}>
                Rigioca
            </button>
            <button type="button" className="btn btn-secondary px-2" onClick={onReturnToMenu}>
                Torna al menu
            </button>
        </div>
    </Modal>
);

export default EndGameMessage;
