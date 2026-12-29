import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import Footer from './components/Footer';
import { availableIcons } from './data';

const Menu: React.FC = () => (
    <>
        <main className="page">
            <h1 className="page-title sm:mt-6">Morra Cinese</h1>
            <div className="panel">
                <p className="text-center font-title text-2xl font-bold sm:text-3xl">Carta, Pietra, Forbici</p>
                <div className="my-5 grid grid-cols-4 gap-2 sm:my-7 sm:gap-4">
                    {availableIcons.slice(0, 4).map((icon) => (
                        <div key={icon.id} className="relative aspect-square overflow-hidden rounded border-2 border-ink">
                            <Image src={icon.src} alt="" fill priority className="object-cover" sizes="(min-width: 820px) 180px, 25vw" />
                        </div>
                    ))}
                </div>
                <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                    <Link href="/gioca" className="btn btn-primary sm:min-h-[60px] sm:text-xl">
                        Gioca
                    </Link>
                    <Link href="/score" className="btn btn-secondary sm:min-h-[60px] sm:text-xl">
                        Classifica
                    </Link>
                </div>
            </div>
        </main>
        <Footer />
    </>
);

export default Menu;
