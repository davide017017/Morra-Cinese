'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { availableIcons } from '../data';
import { SavedMatch } from '../types/types';
import { loadMatches } from '../utils/scores';

const dateFormat = new Intl.DateTimeFormat('it-IT', { day: '2-digit', month: '2-digit', year: '2-digit' });
const timeFormat = new Intl.DateTimeFormat('it-IT', { hour: '2-digit', minute: '2-digit' });

const outcomeClassName = (match: SavedMatch) =>
    match.playerScore > match.computerScore
        ? 'text-green-800'
        : match.playerScore < match.computerScore
        ? 'text-crimson'
        : 'text-ink';

const ScorePage: React.FC = () => {
    const [matches, setMatches] = useState<SavedMatch[] | null>(null);

    useEffect(() => {
        setMatches(loadMatches());
    }, []);

    return (
        <main className="page">
            <h1 className="page-title">Classifica</h1>
            <div className="panel flex flex-col items-center gap-5">
                <p className="text-center">Le ultime 10 partite giocate su questo dispositivo</p>

                {matches?.length === 0 && <p className="text-lg font-semibold">Nessuna partita salvata.</p>}

                {matches !== null && matches.length > 0 && (
                    <table className="w-full table-fixed border-2 border-ink text-sm sm:text-base">
                        <thead className="bg-ink text-white">
                            <tr>
                                <th scope="col" className="w-[38%] px-2 py-3 text-left">Giocatore</th>
                                <th scope="col" className="px-1 py-3">Risultato</th>
                                <th scope="col" className="px-1 py-3">Pareggi</th>
                                <th scope="col" className="px-1 py-3">Data</th>
                            </tr>
                        </thead>
                        <tbody>
                            {matches.map((match, index) => {
                                const icon = availableIcons.find(({ id }) => id === match.iconId) ?? availableIcons[0];
                                return (
                                    <tr key={`${match.timestamp}-${index}`} className="border-t border-ink/30 text-center even:bg-cream">
                                        <td className="px-2 py-2">
                                            <div className="flex items-center gap-2 text-left">
                                                <Image src={icon.src} alt="" width={40} height={40} className="h-10 w-10 shrink-0 rounded border border-ink object-cover" />
                                                <span className="min-w-0 break-words font-semibold">{match.userName}</span>
                                            </div>
                                        </td>
                                        <td className={`px-1 py-2 text-lg font-bold ${outcomeClassName(match)}`}>
                                            {match.playerScore} - {match.computerScore}
                                        </td>
                                        <td className="px-1 py-2">{match.pareggi}</td>
                                        <td className="px-1 py-2">
                                            {dateFormat.format(match.timestamp)}
                                            <br />
                                            {timeFormat.format(match.timestamp)}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                )}

                <Link href="/" className="btn btn-secondary">
                    Menu principale
                </Link>
            </div>
        </main>
    );
};

export default ScorePage;
