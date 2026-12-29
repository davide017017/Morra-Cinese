import React from 'react';
import { GiRock, GiPaper, GiScissors } from 'react-icons/gi';
import { Choices, PropsButtonGame } from '../types/types';

const moves: { choice: Choices; label: string; Icon: typeof GiRock }[] = [
    { choice: 'pietra', label: 'Pietra', Icon: GiRock },
    { choice: 'carta', label: 'Carta', Icon: GiPaper },
    { choice: 'forbici', label: 'Forbici', Icon: GiScissors },
];

const ButtonsGame: React.FC<PropsButtonGame> = ({ handleChoice, disabled, firstButtonRef }) => (
    <div className="grid grid-cols-3 gap-2 sm:gap-4">
        {moves.map(({ choice, label, Icon }, index) => (
            <button
                key={choice}
                ref={index === 0 ? firstButtonRef : undefined}
                type="button"
                aria-label={label}
                title={label}
                onClick={() => handleChoice(choice)}
                disabled={disabled}
                className="btn btn-primary min-h-[64px] flex-col gap-0 px-1 py-1 sm:flex-row sm:gap-3 sm:text-xl"
            >
                <Icon className="text-4xl" />
                {label}
            </button>
        ))}
    </div>
);

export default ButtonsGame;
