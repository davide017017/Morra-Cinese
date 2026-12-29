import React from 'react';

// Valori fissi: con numeri casuali server e browser disegnerebbero petali diversi.
const petals = [
    { left: 2, size: 18, duration: 19, delay: -3, drift: 4, rest: 12 },
    { left: 7, size: 13, duration: 26, delay: -17, drift: 6, rest: 58 },
    { left: 12, size: 21, duration: 22, delay: -9, drift: -4, rest: 34 },
    { left: 17, size: 15, duration: 17, delay: -14, drift: 5, rest: 80 },
    { left: 23, size: 12, duration: 28, delay: -22, drift: 7, rest: 22 },
    { left: 29, size: 19, duration: 24, delay: -6, drift: -5, rest: 68 },
    { left: 35, size: 14, duration: 20, delay: -12, drift: 4, rest: 45 },
    { left: 41, size: 17, duration: 27, delay: -25, drift: -6, rest: 90 },
    { left: 47, size: 12, duration: 18, delay: -8, drift: 5, rest: 30 },
    { left: 53, size: 20, duration: 25, delay: -19, drift: -4, rest: 74 },
    { left: 59, size: 14, duration: 21, delay: -2, drift: 6, rest: 52 },
    { left: 65, size: 16, duration: 16, delay: -10, drift: -5, rest: 85 },
    { left: 71, size: 13, duration: 23, delay: -15, drift: 4, rest: 18 },
    { left: 77, size: 21, duration: 28, delay: -5, drift: -7, rest: 62 },
    { left: 82, size: 15, duration: 19, delay: -16, drift: 5, rest: 38 },
    { left: 87, size: 18, duration: 24, delay: -21, drift: -4, rest: 78 },
    { left: 92, size: 12, duration: 17, delay: -7, drift: -6, rest: 26 },
    { left: 96, size: 19, duration: 26, delay: -13, drift: -5, rest: 50 },
];

const Background: React.FC = () => (
    <div className="scene" aria-hidden="true">
        <div className="sun" />
        {petals.map(({ left, size, duration, delay, drift, rest }) => (
            <span
                key={left}
                className="petal"
                style={{
                    left: `${left}%`,
                    width: size,
                    height: size,
                    animationDuration: `${duration}s`,
                    animationDelay: `${delay}s`,
                    '--drift': `${drift}vw`,
                    '--rest': `${rest}vh`,
                } as React.CSSProperties}
            />
        ))}
    </div>
);

export default Background;
