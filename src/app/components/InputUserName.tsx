import React from 'react';
import { FaUser } from 'react-icons/fa';
import { PropsInputUserName } from '../types/types';
import { MAX_NAME_LENGTH } from '../utils/scores';

const InputUserName: React.FC<PropsInputUserName> = ({ value, showError, onNameChange }) => {
    const isValid = value.trim().length > 0;
    const hasError = showError && !isValid;

    const borderClassName = hasError
        ? 'border-red-600 focus:ring-red-600'
        : isValid
        ? 'border-green-700 focus:ring-green-700'
        : 'border-gray-500 focus:ring-blue-700';

    return (
        <div className="flex flex-col items-center w-full">
            <h2 className="text-xl md:text-2xl font-bold mb-3 text-center">
                Benvenuto, avventuriero!<br />
                Scegli il tuo fato!
            </h2>
            <div className="w-full max-w-xs">
                <label htmlFor="userName" className="block mb-1 text-center font-medium text-gray-800">
                    Il tuo nome
                </label>
                <div className="relative">
                    <input
                        id="userName"
                        type="text"
                        autoComplete="nickname"
                        maxLength={MAX_NAME_LENGTH}
                        placeholder="Inserisci il tuo nome"
                        className={`text-center border ${borderClassName} rounded-lg px-9 py-3 focus:outline-none focus:ring-2 bg-gradient-to-l from-amber-100 to-white placeholder-gray-600 transition duration-300 shadow-sm w-full`}
                        value={value}
                        onChange={(event) => onNameChange(event.target.value)}
                        aria-invalid={hasError}
                        aria-describedby={hasError ? 'userName-error' : undefined}
                    />
                    <FaUser aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600" />
                </div>
                {hasError && (
                    <p id="userName-error" role="alert" className="text-red-700 text-center mt-1">
                        Inserisci un nome per iniziare.
                    </p>
                )}
            </div>
        </div>
    );
};

export default InputUserName;
