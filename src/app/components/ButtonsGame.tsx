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
                className="btn btn-primary min-h-[80px] flex-col gap-1 px-1 sm:min-h-[96px] sm:flex-row sm:gap-3 sm:text-xl"
            >
                <Icon className="text-4xl sm:text-5xl" />
                {label}
            </button>
        ))}
    </div>
);

export default ButtonsGame;
