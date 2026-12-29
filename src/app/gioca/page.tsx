'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FaHome, FaRedo, FaUser } from 'react-icons/fa';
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
        <main className="page">
            <h1 className={`page-title ${inGame ? 'mb-3 text-4xl sm:mb-5 sm:text-5xl' : ''}`}>Morra Cinese</h1>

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
                <form onSubmit={handleStart} noValidate className="panel flex flex-col items-center gap-5 sm:gap-6">
                    <InputUserName value={userName} showError={showNameError} onNameChange={setUserName} />
                    <IconSelector icons={availableIcons} selectedIcon={selectedIcon} onIconSelect={setSelectedIcon} />
                    <NumberRoundSelector value={numRound} onSelect={setNumRound} />
                    <div className="flex w-full max-w-sm flex-col gap-3">
                        <button type="submit" className="btn btn-primary min-h-[60px] text-xl">
                            Inizia partita
                        </button>
                        <Link href="/" className="btn btn-secondary">
                            <FaHome /> Menu
                        </Link>
                    </div>
                </form>
            ) : (
                <div className="panel flex flex-col gap-3 sm:gap-5">
                    <ResultGame
                        playerScore={playerScore}
                        computerScore={computerScore}
                        pareggi={pareggi}
                        selectedIcon={selectedIcon}
                        userName={userName}
                        numRound={numRound}
                    />
                    <div aria-live="polite">
                        <ResultRound playerChoice={playerChoice} computerChoice={computerChoice} roundResult={roundResult} />
                    </div>
                    <ButtonsGame handleChoice={handleChoice} disabled={matchOver} firstButtonRef={firstMoveRef} />
                    <div className="flex flex-wrap justify-center gap-2">
                        <button type="button" onClick={() => setConfirmationType('character')} className="btn btn-quiet">
                            <FaUser /> Personaggio
                        </button>
                        <button type="button" onClick={() => setConfirmationType('mainMenu')} className="btn btn-quiet">
                            <FaHome /> Menu
                        </button>
                        <button
                            type="button"
                            ref={restartRef}
                            onClick={() => (matchOver ? startMatch() : setConfirmationType('reset'))}
                            className="btn btn-quiet"
                        >
                            <FaRedo /> Ricomincia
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
