import React from 'react';
import { GiRock, GiPaper, GiScissors } from 'react-icons/gi';
import { PropsResultRound } from '../types/types';

const choiceToIcon = { carta: GiPaper, pietra: GiRock, forbici: GiScissors };

const resultClassName = {
    'Hai vinto!': 'bg-green-100 text-green-900',
    'Hai perso!': 'bg-red-100 text-red-900',
    'Pareggio!': 'bg-cream text-ink',
};

// L'altezza minima è la stessa prima e dopo la prima mossa, così i pulsanti sotto non si spostano.
const boxClassName =
    'flex min-h-[172px] flex-col items-center justify-center rounded border-2 border-ink p-2 text-center sm:min-h-[212px]';

const ResultRound: React.FC<PropsResultRound> = ({ playerChoice, computerChoice, roundResult }) => {
    if (!playerChoice || !computerChoice || !roundResult) {
        return (
            <div aria-hidden="true" className={`${boxClassName} bg-cream text-lg font-semibold`}>
                Scegli la tua mossa
            </div>
        );
    }

    const PlayerIcon = choiceToIcon[playerChoice];
    const ComputerIcon = choiceToIcon[computerChoice];

    return (
        <div className={`${boxClassName} ${resultClassName[roundResult]}`}>
            <div className="grid w-full max-w-md grid-cols-2 gap-3 text-sm text-ink sm:text-base">
                <div className="flex flex-col items-center">
                    <PlayerIcon className="text-7xl sm:text-8xl" />
                    <p>La tua scelta: {playerChoice}</p>
                </div>
                <div className="flex flex-col items-center">
                    <ComputerIcon className="-scale-x-100 text-7xl sm:text-8xl" />
                    <p>Computer: {computerChoice}</p>
                </div>
            </div>
            <h2 className="mt-1 font-title text-2xl font-black sm:text-4xl">
                <span className="sr-only">Round: </span>
                {roundResult}
            </h2>
        </div>
    );
};

export default ResultRound;
