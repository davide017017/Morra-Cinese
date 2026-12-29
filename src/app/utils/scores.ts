import { SavedMatch } from '../types/types';

export const STORAGE_KEY = 'gameScores';
export const MAX_MATCHES = 10;
export const MAX_NAME_LENGTH = 20;

const isCount = (value: unknown): value is number => Number.isSafeInteger(value) && (value as number) >= 0;

function isSavedMatch(value: unknown): value is SavedMatch {
    if (typeof value !== 'object' || value === null) {
        return false;
    }
    const match = value as Record<string, unknown>;
    return (
        typeof match.userName === 'string' &&
        match.userName.trim().length > 0 &&
        match.userName.length <= MAX_NAME_LENGTH &&
        typeof match.iconId === 'string' &&
        isCount(match.playerScore) &&
        isCount(match.computerScore) &&
        isCount(match.pareggi) &&
        isCount(match.timestamp) &&
        !Number.isNaN(new Date(match.timestamp).getTime())
    );
}

export function parseMatches(raw: string | null): SavedMatch[] {
    if (!raw) {
        return [];
    }
    try {
        const data: unknown = JSON.parse(raw);
        if (!Array.isArray(data)) {
            return [];
        }
        return data
            .filter(isSavedMatch)
            .sort((a, b) => b.timestamp - a.timestamp)
            .slice(0, MAX_MATCHES);
    } catch {
        return [];
    }
}

export function addMatch(matches: SavedMatch[], match: SavedMatch): SavedMatch[] {
    return [match, ...matches].slice(0, MAX_MATCHES);
}

// localStorage può essere bloccato o pieno: in quel caso il gioco continua senza salvare.
export function loadMatches(): SavedMatch[] {
    try {
        return parseMatches(localStorage.getItem(STORAGE_KEY));
    } catch {
        return [];
    }
}

export function saveMatch(match: SavedMatch): void {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(addMatch(loadMatches(), match)));
    } catch {
        return;
    }
}
