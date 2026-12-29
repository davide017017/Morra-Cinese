import React from 'react';
import { FaUser } from 'react-icons/fa';
import { PropsInputUserName } from '../types/types';
import { MAX_NAME_LENGTH } from '../utils/scores';

const InputUserName: React.FC<PropsInputUserName> = ({ value, showError, onNameChange }) => {
    const hasError = showError && value.trim().length === 0;

    return (
        <div className="flex w-full flex-col items-center">
            <h2 className="mb-1.5 text-center font-title text-xl font-black leading-tight sm:text-2xl">
                Benvenuto, avventuriero!{' '}
                <br className="sm:hidden" />
                Scegli il tuo fato!
            </h2>
            <div className="w-full max-w-sm">
                <label htmlFor="userName" className="mb-0.5 block text-center font-semibold">
                    Il tuo nome
                </label>
                <div className="relative">
                    <input
                        id="userName"
                        type="text"
                        autoComplete="nickname"
                        maxLength={MAX_NAME_LENGTH}
                        placeholder="Inserisci il tuo nome"
                        className={`min-h-[44px] w-full rounded border-2 bg-white px-9 py-2 text-center placeholder-gray-600 focus:outline-none focus:ring-2
                                    ${hasError ? 'border-crimson focus:ring-crimson' : 'border-ink focus:ring-blue-700'}`}
                        value={value}
                        onChange={(event) => onNameChange(event.target.value)}
                        aria-invalid={hasError}
                        aria-describedby={hasError ? 'userName-error' : undefined}
                    />
                    <FaUser aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
                {hasError && (
                    <p id="userName-error" role="alert" className="mt-1 text-center font-semibold text-crimson">
                        Inserisci un nome per iniziare.
                    </p>
                )}
            </div>
        </div>
    );
};

export default InputUserName;
