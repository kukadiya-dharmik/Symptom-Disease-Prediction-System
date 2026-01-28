/**
 * ConfidenceBar Component
 * Animated progress bar showing prediction confidence with dynamic colors
 */
import React, { useEffect, useState } from 'react';

const ConfidenceBar = ({ confidence, delay = 0 }) => {
    const [width, setWidth] = useState(0);
    const percentage = Math.round(confidence * 100);

    useEffect(() => {
        // Animate bar fill after delay
        const timer = setTimeout(() => {
            setWidth(percentage);
        }, delay);

        return () => clearTimeout(timer);
    }, [percentage, delay]);

    const getBarStyle = () => {
        if (percentage < 30) {
            return {
                gradient: 'from-red-500 via-orange-500 to-amber-500',
                glow: 'shadow-lg shadow-red-400/30',
                text: 'text-red-600'
            };
        }
        if (percentage < 60) {
            return {
                gradient: 'from-amber-500 via-yellow-500 to-accent-teal',
                glow: 'shadow-lg shadow-amber-400/30',
                text: 'text-amber-600'
            };
        }
        return {
            gradient: 'from-secondary-green via-accent-teal to-primary-blue',
            glow: 'shadow-lg shadow-primary-blue/30',
            text: 'text-primary-blue'
        };
    };

    const barStyle = getBarStyle();

    return (
        <div className="flex items-center gap-4 my-4 group">
            <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden shadow-inner relative">
                <div
                    className={`
            h-full bg-gradient-to-r ${barStyle.gradient}
            bg-size-200 animate-shimmer rounded-full
            transition-all duration-1000 ease-out
            ${barStyle.glow}
            relative
          `}
                    style={{ width: `${width}%`, backgroundSize: '200% 100%' }}
                >
                    {/* Inner glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-t from-white/30 to-transparent rounded-full" />
                </div>
            </div>
            <span className={`
        font-mono font-bold min-w-[60px] text-right text-lg
        ${barStyle.text}
        transition-all duration-300
        group-hover:scale-110
      `}>
                {percentage}%
            </span>
        </div>
    );
};

export default ConfidenceBar;
