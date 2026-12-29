'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FaHome, FaPlayCircle, FaRedo, FaUser } from 'react-icons/fa';
import { GiRock, GiPaper, GiScissors } from 'react-icons/gi';
import { availableIcons } from '../data';
import { Choices, RoundResult } from '../types/types';
import { getComputerChoice, isMatchOver, playRound } from '../utils/gameLogic';
import { saveMatch } from '../utils/scores';
import ButtonsGame from '../components/ButtonsGame';
import ConfirmationDialog from '../components/ConfirmationDialog';
import EndGameMessage from '../components/EndGameMessage';
import IconSelector from '../components/IconSelector';
import InputUserName from '../components/InputUserName';
import NumberRoundSelector from '../components/NumberRoundSelector';
import ResultGame from '../components/ResultGame';
import ResultRound from '../components/ResultRound';

type ConfirmationType = 'mainMenu' | 'reset' | 'character';

const confirmationMessages: Record<ConfirmationType, string> = {
    mainMenu: 'Sei sicuro di voler uscire e tornare al menu principale?',
    reset: 'Sei sicuro di voler ricominciare la partita?',
    character: 'Sei sicuro di voler tornare alla selezione del personaggio?',
};

const Gioca: React.FC = () => {
    const router = useRouter();
    const firstMoveRef = useRef<HTMLButtonElement>(null);
    const restartRef = useRef<HTMLButtonElement>(null);

    const [inGame, setInGame] = useState(false);
    const [userName, setUserName] = useState('');
    const [showNameError, setShowNameError] = useState(false);
    const [selectedIcon, setSelectedIcon] = useState(availableIcons[0]);
    const [numRound, setNumRound] = useState<number | null>(null);

    const [playerChoice, setPlayerChoice] = useState<Choices | null>(null);
    const [computerChoice, setComputerChoice] = useState<Choices | null>(null);
    const [roundResult, setRoundResult] = useState<RoundResult | null>(null);
    const [playerScore, setPlayerScore] = useState(0);
    const [computerScore, setComputerScore] = useState(0);
    const [pareggi, setPareggi] = useState(0);

    const [confirmationType, setConfirmationType] = useState<ConfirmationType | null>(null);
    const [isEndMessageOpen, setIsEndMessageOpen] = useState(false);
    const [matchNumber, setMatchNumber] = useState(0);

    const matchOver = isMatchOver(playerScore, computerScore, numRound);
    const isUnlimitedMatchStarted = numRound === null && playerScore + computerScore + pareggi > 0;

    useEffect(() => {
        if (matchNumber > 0) {
            firstMoveRef.current?.focus();
        }
    }, [matchNumber]);

    const recordMatch = (player: number, computer: number, draws: number) => {
        saveMatch({
            userName,
            iconId: selectedIcon.id,
            playerScore: player,
            computerScore: computer,
            pareggi: draws,
            timestamp: Date.now(),
        });
    };

    const resetGame = () => {
        setPlayerScore(0);
        setComputerScore(0);
        setPareggi(0);
        setPlayerChoice(null);
        setComputerChoice(null);
        setRoundResult(null);
        setIsEndMessageOpen(false);
    };

    const startMatch = () => {
        resetGame();
        setInGame(true);
        setMatchNumber((number) => number + 1);
    };

    const closeEndMessage = () => {
        setIsEndMessageOpen(false);
        requestAnimationFrame(() => restartRef.current?.focus());
    };

    const handleStart = (event: React.FormEvent) => {
        event.preventDefault();
        const trimmedName = userName.trim();
        if (!trimmedName) {
            setShowNameError(true);
            document.getElementById('userName')?.focus();
            return;
        }
        setUserName(trimmedName);
        startMatch();
    };

    const handleChoice = (choice: Choices) => {
        if (matchOver) {
            return;
        }
        const nextComputerChoice = getComputerChoice();
        const result = playRound(choice, nextComputerChoice);
        const nextPlayerScore = playerScore + (result === 'Hai vinto!' ? 1 : 0);
        const nextComputerScore = computerScore + (result === 'Hai perso!' ? 1 : 0);
        const nextPareggi = pareggi + (result === 'Pareggio!' ? 1 : 0);

        setPlayerChoice(choice);
        setComputerChoice(nextComputerChoice);
        setRoundResult(result);
        setPlayerScore(nextPlayerScore);
        setComputerScore(nextComputerScore);
        setPareggi(nextPareggi);

        if (isMatchOver(nextPlayerScore, nextComputerScore, numRound)) {
            recordMatch(nextPlayerScore, nextComputerScore, nextPareggi);
            setIsEndMessageOpen(true);
        }
    };

    const handleConfirm = () => {
        if (isUnlimitedMatchStarted) {
            recordMatch(playerScore, computerScore, pareggi);
        }
        if (confirmationType === 'mainMenu') {
            router.push('/');
        } else if (confirmationType === 'reset') {
            startMatch();
        } else {
            resetGame();
            setInGame(false);
        }
        setConfirmationType(null);
    };

    return (
        <main className="flex flex-col items-center min-h-screen bg-gradient-to-b from-amber-100 to-orange-100 px-4 py-5 md:px-8 md:py-6">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 md:mb-6 text-gray-800 drop-shadow-lg text-center">
                Morra Cinese
            </h1>

            {isEndMessageOpen && (
                <EndGameMessage
                    message={playerScore > computerScore ? 'Hai vinto la partita!' : 'Hai perso la partita!'}
                    isWin={playerScore > computerScore}
                    onReset={startMatch}
                    onReturnToMenu={() => router.push('/')}
                    onClose={closeEndMessage}
                />
            )}

            {!inGame ? (
                <form onSubmit={handleStart} noValidate className="flex flex-col items-center w-full">
                    <InputUserName value={userName} showError={showNameError} onNameChange={setUserName} />
                    <IconSelector icons={availableIcons} selectedIcon={selectedIcon} onIconSelect={setSelectedIcon} />
                    <NumberRoundSelector value={numRound} onSelect={setNumRound} />
                    <button
                        type="submit"
                        className="rounded-full bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold text-xl
                                transition duration-300 ease-in-out transform hover:scale-105 active:scale-95 active:shadow-inner active:shadow-black
                                active:translate-y-1 shadow-2xl shadow-black hover:shadow-xl hover:shadow-black flex flex-col items-center justify-center
                                mt-6 p-2 md:px-8 md:py-3 w-full max-w-xs md:w-auto
                                focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                    >
                        <span className="flex justify-center items-center mb-1">
                            <FaPlayCircle className="text-4xl md:text-5xl" />
                        </span>
                        <span className="flex w-full justify-center gap-2 md:gap-3">
                            <GiRock className="text-2xl md:text-3xl" />
                            <GiPaper className="text-2xl md:text-3xl" />
                            <GiScissors className="text-2xl md:text-3xl" />
                        </span>
                        <span className="text-lg md:text-xl">Inizia partita</span>
                    </button>
                    <Link
                        href="/"
                        className="m-5 bg-gray-400 hover:bg-gray-300 text-gray-800 font-bold py-2 px-3 rounded-md text-sm whitespace-nowrap flex items-center focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                    >
                        <FaHome className="mr-2" /> Menu principale
                    </Link>
                </form>
            ) : (
                <div className="bg-white p-2 sm:p-10 rounded-3xl w-full max-w-md">
                    <ButtonsGame handleChoice={handleChoice} disabled={matchOver} firstButtonRef={firstMoveRef} />
                    <div aria-live="polite">
                        <ResultRound playerChoice={playerChoice} computerChoice={computerChoice} roundResult={roundResult} />
                    </div>
                    <ResultGame
                        playerScore={playerScore}
                        computerScore={computerScore}
                        pareggi={pareggi}
                        selectedIcon={selectedIcon}
                        userName={userName}
                        numRound={numRound}
                    />
                    <div className="mt-4 flex justify-between items-center gap-2">
                        <div className="flex flex-col gap-4">
                            <button
                                type="button"
                                onClick={() => setConfirmationType('character')}
                                className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-3 rounded-md text-sm whitespace-nowrap flex items-center focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                            >
                                <FaUser className="mr-2" /> Selezione personaggio
                            </button>
                            <button
                                type="button"
                                onClick={() => setConfirmationType('mainMenu')}
                                className="bg-gray-400 hover:bg-gray-300 text-gray-800 font-bold py-2 px-3 rounded-md text-sm whitespace-nowrap flex items-center focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                            >
                                <FaHome className="mr-2" /> Menu principale
                            </button>
                        </div>
                        <button
                            type="button"
                            ref={restartRef}
                            onClick={() => (matchOver ? startMatch() : setConfirmationType('reset'))}
                            className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md text-sm flex items-center focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                        >
                            <FaRedo className="mr-2" /> Ricomincia
                        </button>
                    </div>
                </div>
            )}

            {confirmationType && (
                <ConfirmationDialog
                    message={confirmationMessages[confirmationType]}
                    secondaryMessage={
                        isUnlimitedMatchStarted
                            ? 'La partita verrà salvata in classifica.'
                            : 'I progressi di questa partita andranno persi.'
                    }
                    onConfirm={handleConfirm}
                    onCancel={() => setConfirmationType(null)}
                />
            )}
        </main>
    );
};

export default Gioca;
