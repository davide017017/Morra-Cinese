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
        ? 'text-red-800'
        : 'text-gray-800';

const ScorePage: React.FC = () => {
    const [matches, setMatches] = useState<SavedMatch[] | null>(null);

    useEffect(() => {
        setMatches(loadMatches());
    }, []);

    return (
        <main className="flex min-h-screen flex-col items-center bg-gradient-to-b from-amber-100 to-orange-100 px-4 py-8 md:py-12">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 drop-shadow-lg">Classifica</h1>
            <p className="mt-2 mb-8 text-gray-700">Le ultime 10 partite giocate su questo dispositivo</p>

            {matches?.length === 0 && <p className="text-lg text-gray-800">Nessuna partita salvata.</p>}

            {matches !== null && matches.length > 0 && (
                <table className="w-full max-w-2xl table-fixed bg-white rounded-2xl overflow-hidden shadow-md text-sm md:text-base">
                    <thead className="bg-amber-800 text-white">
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
                                <tr key={`${match.timestamp}-${index}`} className="border-t border-amber-200 even:bg-amber-50 text-center">
                                    <td className="px-2 py-2">
                                        <div className="flex items-center gap-2 text-left">
                                            <Image src={icon.src} alt="" width={40} height={40} className="h-10 w-10 shrink-0 rounded-full object-cover" />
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

            <Link href="/" className="mt-8 px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white font-bold rounded-lg focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-blue-700">
                Menu principale
            </Link>
        </main>
    );
};

export default ScorePage;
