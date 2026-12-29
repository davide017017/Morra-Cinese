import React from 'react';
import { GiRock, GiPaper, GiScissors } from 'react-icons/gi';
import { Choices, PropsButtonGame } from '../types/types';

const moves: { choice: Choices; label: string; Icon: typeof GiRock }[] = [
    { choice: 'pietra', label: 'Pietra', Icon: GiRock },
    { choice: 'carta', label: 'Carta', Icon: GiPaper },
    { choice: 'forbici', label: 'Forbici', Icon: GiScissors },
];

const ButtonsGame: React.FC<PropsButtonGame> = ({ handleChoice, disabled, firstButtonRef }) => (
    <div className="flex gap-4 md:gap-12 mb-6 justify-center">
        {moves.map(({ choice, label, Icon }, index) => (
            <button
                key={choice}
                ref={index === 0 ? firstButtonRef : undefined}
                type="button"
                aria-label={label}
                title={label}
                onClick={() => handleChoice(choice)}
                disabled={disabled}
                className="p-4 rounded-full bg-gradient-to-r from-gray-300 to-gray-200 enabled:hover:from-gray-400 enabled:hover:to-gray-300
                            transition duration-300 ease-in-out enabled:hover:scale-110 enabled:active:scale-95 shadow-md
                            disabled:opacity-50 disabled:cursor-not-allowed
                            focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
            >
                <Icon className="text-4xl md:text-6xl text-gray-700" />
            </button>
        ))}
    </div>
);

export default ButtonsGame;
