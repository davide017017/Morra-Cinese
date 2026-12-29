import React from 'react';
import Image from 'next/image';
import computerIcon from '../userIcon/computer.webp';
import { PropsResultGame } from '../types/types';

const portraitClassName = 'relative aspect-square w-full max-w-[150px] overflow-hidden rounded border-2 border-ink';
const portraitSizes = '(min-width: 640px) 150px, 30vw';

const ResultGame: React.FC<PropsResultGame> = ({
    playerScore,
    computerScore,
    pareggi,
    selectedIcon,
    userName,
    numRound,
}) => (
    <div className="text-center">
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-3 sm:gap-6">
            <div className="flex flex-col items-center">
                <div className={portraitClassName}>
                    <Image src={selectedIcon.src} alt={selectedIcon.alt} fill className="object-cover" sizes={portraitSizes} />
                </div>
                <p className="mt-1 w-full break-words font-bold capitalize sm:text-lg">{userName}</p>
            </div>
            <div className="flex items-center gap-2 self-center font-title text-5xl font-black sm:gap-4 sm:text-7xl">
                <p className={playerScore > computerScore ? 'text-green-900' : undefined}>{playerScore}</p>
                <span>:</span>
                <p className={computerScore > playerScore ? 'text-crimson' : undefined}>{computerScore}</p>
            </div>
            <div className="flex flex-col items-center">
                <div className={portraitClassName}>
                    <Image src={computerIcon} alt="Computer" fill className="object-cover" sizes={portraitSizes} />
                </div>
                <p className="mt-1 w-full break-words font-bold sm:text-lg">Computer</p>
            </div>
        </div>
        <h2 className="mt-2 text-lg font-bold">
            {numRound === null ? 'Partita libera' : `Vince chi arriva a ${numRound}`}
        </h2>
        <p>Pareggi: {pareggi}</p>
    </div>
);

export default ResultGame;
