import { Choices, RoundResult } from '../types/types';

export function getComputerChoice(): Choices {
    const choices: Choices[] = ['carta', 'pietra', 'forbici'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

export function playRound(playerSelection: Choices, computerSelection: Choices): RoundResult {
    if (playerSelection === computerSelection) {
        return 'Pareggio!';
    }
    if (
        (playerSelection === 'carta' && computerSelection === 'pietra') ||
        (playerSelection === 'pietra' && computerSelection === 'forbici') ||
        (playerSelection === 'forbici' && computerSelection === 'carta')
    ) {
        return 'Hai vinto!';
    }
    return 'Hai perso!';
}

// numRound null indica una partita senza limite, che non finisce mai da sola.
export function isMatchOver(playerScore: number, computerScore: number, numRound: number | null): boolean {
    return numRound !== null && (playerScore >= numRound || computerScore >= numRound);
}
