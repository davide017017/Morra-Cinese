import React from 'react';
import { GiRock, GiPaper, GiScissors } from 'react-icons/gi';
import { PropsResultRound } from '../types/types';

const choiceToIcon = { carta: GiPaper, pietra: GiRock, forbici: GiScissors };

const resultClassName = {
    'Hai vinto!': 'bg-green-100 text-green-900',
    'Hai perso!': 'bg-red-100 text-red-900',
    'Pareggio!': 'bg-cream text-ink',
};

const ResultRound: React.FC<PropsResultRound> = ({ playerChoice, computerChoice, roundResult }) => {
    if (!playerChoice || !computerChoice || !roundResult) {
        return (
            <div aria-hidden="true" className="round-box bg-cream text-lg font-semibold">
                Scegli la tua mossa
            </div>
        );
    }

    const PlayerIcon = choiceToIcon[playerChoice];
    const ComputerIcon = choiceToIcon[computerChoice];

    return (
        <div className={`round-box ${resultClassName[roundResult]}`}>
            <div className="grid w-full max-w-md grid-cols-2 gap-3 text-sm text-ink sm:text-base">
                <div className="flex flex-col items-center">
                    <PlayerIcon className="move-icon" />
                    <p>La tua scelta: {playerChoice}</p>
                </div>
                <div className="flex flex-col items-center">
                    <ComputerIcon className="move-icon -scale-x-100" />
                    <p>Computer: {computerChoice}</p>
                </div>
            </div>
            <h2 className="font-title text-2xl font-black sm:text-3xl">
                <span className="sr-only">Round: </span>
                {roundResult}
            </h2>
        </div>
    );
};

export default ResultRound;
