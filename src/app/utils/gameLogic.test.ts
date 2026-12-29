import { afterEach, describe, expect, it, vi } from 'vitest';
import { getComputerChoice, isMatchOver, playRound } from './gameLogic';

afterEach(() => {
    vi.restoreAllMocks();
});

describe('playRound', () => {
    it.each([
        ['carta', 'pietra', 'Hai vinto!'],
        ['pietra', 'forbici', 'Hai vinto!'],
        ['forbici', 'carta', 'Hai vinto!'],
        ['pietra', 'carta', 'Hai perso!'],
        ['forbici', 'pietra', 'Hai perso!'],
        ['carta', 'forbici', 'Hai perso!'],
        ['carta', 'carta', 'Pareggio!'],
        ['pietra', 'pietra', 'Pareggio!'],
        ['forbici', 'forbici', 'Pareggio!'],
    ] as const)('%s contro %s: %s', (player, computer, expected) => {
        expect(playRound(player, computer)).toBe(expected);
    });
});

describe('getComputerChoice', () => {
    it.each([
        [0, 'carta'],
        [0.5, 'pietra'],
        [0.999, 'forbici'],
    ])('con valore casuale %s sceglie %s', (random, expected) => {
        vi.spyOn(Math, 'random').mockReturnValue(random);
        expect(getComputerChoice()).toBe(expected);
    });
});

describe('isMatchOver', () => {
    it('termina quando uno dei due raggiunge il limite', () => {
        expect(isMatchOver(3, 1, 3)).toBe(true);
        expect(isMatchOver(0, 3, 3)).toBe(true);
        expect(isMatchOver(2, 2, 3)).toBe(false);
    });

    it('non termina mai senza limite', () => {
        expect(isMatchOver(100, 99, null)).toBe(false);
    });
});
