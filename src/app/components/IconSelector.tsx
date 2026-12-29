import React from 'react';
import Image from 'next/image';
import { PropsIconSelector } from '../types/types';

const IconSelector: React.FC<PropsIconSelector> = ({ icons, selectedIcon, onIconSelect }) => (
    <div role="group" aria-label="Scegli il personaggio" className="grid w-full grid-cols-4 gap-2 sm:gap-4">
        {icons.map((icon) => {
            const isSelected = selectedIcon.id === icon.id;
            return (
                <button
                    key={icon.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onIconSelect(icon)}
                    className={`focus-ring relative aspect-square overflow-hidden rounded
                                ${isSelected ? 'border-[5px] border-gold ring-2 ring-ink sm:border-8' : 'border-2 border-ink'}`}
                >
                    <Image src={icon.src} alt={icon.alt} fill className="object-cover" sizes="(min-width: 820px) 180px, 25vw" />
                </button>
            );
        })}
    </div>
);

export default IconSelector;
