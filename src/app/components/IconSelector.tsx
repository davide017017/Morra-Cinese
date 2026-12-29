import React from 'react';
import Image from 'next/image';
import { PropsIconSelector } from '../types/types';

const IconSelector: React.FC<PropsIconSelector> = ({ icons, selectedIcon, onIconSelect }) => (
    <div role="group" aria-label="Scegli il personaggio" className="grid grid-cols-4 gap-4 sm:gap-6 my-5 px-2">
        {icons.map((icon) => {
            const isSelected = selectedIcon.id === icon.id;
            return (
                <button
                    key={icon.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onIconSelect(icon)}
                    className={`relative h-16 w-16 sm:h-24 sm:w-24 rounded-full overflow-hidden transition duration-300 ease-in-out
                                focus:outline-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-8 focus-visible:outline-blue-700
                                ${isSelected ? 'ring-4 sm:ring-8 ring-green-400 shadow-[0_0_40px_10px_rgba(0,255,0,0.5)] scale-110' : ''}`}
                >
                    <Image src={icon.src} alt={icon.alt} fill className="object-cover" sizes="96px" />
                </button>
            );
        })}
    </div>
);

export default IconSelector;
