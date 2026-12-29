import React from 'react';
import { NumberRoundSelectorProps } from '../types/types';

const options = [3, 5, 10, null];

const NumberRoundSelector: React.FC<NumberRoundSelectorProps> = ({ value, onSelect }) => (
    <fieldset className="w-full max-w-xs">
        <legend className="mx-auto text-lg font-medium text-gray-700">Vittorie per chiudere la partita</legend>
        <div className="grid grid-cols-4 gap-4 mt-3">
            {options.map((round) => {
                const isSelected = value === round;
                return (
                    <button
                        key={round ?? 'infinity'}
                        type="button"
                        aria-pressed={isSelected}
                        aria-label={round === null ? 'Senza limite' : `${round} vittorie`}
                        onClick={() => onSelect(round)}
                        className={`rounded-full border-2 border-amber-900 p-2 md:p-3 font-bold text-xl transition duration-200 ease-in-out
                                    bg-gradient-to-b focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-700 focus-visible:ring-offset-2
                                    ${isSelected
                                        ? 'from-amber-400 to-amber-500 text-gray-900 shadow-[0_0_30px_rgba(218,119,6,0.9)]'
                                        : 'from-amber-700 to-amber-800 text-white shadow-[0_8px_16px_rgba(0,0,0,0.5)] hover:scale-105 active:scale-95'}`}
                    >
                        {round ?? '∞'}
                    </button>
                );
            })}
        </div>
    </fieldset>
);

export default NumberRoundSelector;
