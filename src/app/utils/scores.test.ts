import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SavedMatch } from '../types/types';
import { addMatch, loadMatches, MAX_MATCHES, parseMatches, saveMatch, STORAGE_KEY } from './scores';

const match = (overrides: Partial<SavedMatch> = {}): SavedMatch => ({
    userName: 'Anna',
    iconId: 'personaggio1',
    playerScore: 3,
    computerScore: 1,
    pareggi: 2,
    timestamp: 1000,
    ...overrides,
});

describe('parseMatches', () => {
    it.each([null, '', '{rotto', 'null', '42', '{"a":1}', '[null,1,"x",[]]', '[{"userName":"Anna"}]'])(
        'restituisce una lista vuota per %s',
        (raw) => {
            expect(parseMatches(raw)).toEqual([]);
        },
    );

    it.each([
        { userName: '   ' },
        { userName: 'x'.repeat(21) },
        { playerScore: -1 },
        { computerScore: 1.5 },
        { pareggi: '2' as unknown as number },
        { timestamp: 9e15 },
    ])('scarta solo la partita non valida: %o', (overrides) => {
        expect(parseMatches(JSON.stringify([match(overrides), match()]))).toEqual([match()]);
    });

    it('ordina dalla più recente e tiene al massimo 10 partite', () => {
        const saved = Array.from({ length: 13 }, (_, index) => match({ timestamp: index }));
        const result = parseMatches(JSON.stringify(saved));
        expect(result).toHaveLength(MAX_MATCHES);
        expect(result[0].timestamp).toBe(12);
    });
});

describe('addMatch', () => {
    it('aggiunge in testa ed elimina la partita più vecchia', () => {
        const saved = Array.from({ length: MAX_MATCHES }, (_, index) => match({ timestamp: 100 - index }));
        const result = addMatch(saved, match({ timestamp: 200 }));
        expect(result).toHaveLength(MAX_MATCHES);
        expect(result[0].timestamp).toBe(200);
        expect(result).not.toContainEqual(saved[MAX_MATCHES - 1]);
    });
});

describe('salvataggio nel browser', () => {
    let storage: Map<string, string>;

    beforeEach(() => {
        storage = new Map();
        vi.stubGlobal('localStorage', {
            getItem: (key: string) => storage.get(key) ?? null,
            setItem: (key: string, value: string) => storage.set(key, value),
        });
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it('salva e rilegge una partita', () => {
        saveMatch(match());
        expect(loadMatches()).toEqual([match()]);
    });

    it('riparte da una lista pulita se i dati sono corrotti', () => {
        storage.set(STORAGE_KEY, '{rotto');
        saveMatch(match());
        expect(loadMatches()).toEqual([match()]);
    });

    it('non genera errori se il browser blocca il salvataggio', () => {
        const blocked = () => {
            throw new Error('bloccato');
        };
        vi.stubGlobal('localStorage', { getItem: blocked, setItem: blocked });
        expect(() => saveMatch(match())).not.toThrow();
        expect(loadMatches()).toEqual([]);
    });
});
