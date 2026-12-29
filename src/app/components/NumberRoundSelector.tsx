import React from 'react';
import { NumberRoundSelectorProps } from '../types/types';

const options = [3, 5, 10, null];

const NumberRoundSelector: React.FC<NumberRoundSelectorProps> = ({ value, onSelect }) => (
    <fieldset className="w-full max-w-sm">
        <legend className="mx-auto text-center font-semibold">Vittorie per chiudere la partita</legend>
        <div className="mt-1 grid grid-cols-4 gap-2 sm:gap-3">
            {options.map((round) => {
                const isSelected = value === round;
                return (
                    <button
                        key={round ?? 'infinity'}
                        type="button"
                        aria-pressed={isSelected}
                        aria-label={round === null ? 'Senza limite' : `${round} vittorie`}
                        onClick={() => onSelect(round)}
                        className={`btn min-h-[44px] px-1 py-1 text-xl ${isSelected ? 'btn-selected' : 'btn-secondary'}`}
                    >
                        {round ?? '∞'}
                    </button>
                );
            })}
        </div>
    </fieldset>
);

export default NumberRoundSelector;
