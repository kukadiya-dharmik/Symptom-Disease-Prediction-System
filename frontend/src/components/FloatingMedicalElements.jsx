import React from 'react';
import { Heart, Activity, Stethoscope, Brain, Sparkles, Zap } from 'lucide-react';

const FloatingMedicalElements = () => {
    const elements = [
        { Icon: Heart, delay: 0, duration: 15, startX: '10%', startY: '20%' },
        { Icon: Activity, delay: 2, duration: 18, startX: '80%', startY: '70%' },
        { Icon: Stethoscope, delay: 4, duration: 20, startX: '15%', startY: '80%' },
        { Icon: Brain, delay: 1, duration: 16, startX: '85%', startY: '15%' },
        { Icon: Sparkles, delay: 3, duration: 14, startX: '50%', startY: '50%' },
        { Icon: Zap, delay: 5, duration: 17, startX: '70%', startY: '40%' },
    ];

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {elements.map((item, index) => (
                <div
                    key={index}
                    className="absolute"
                    style={{
                        left: item.startX,
                        top: item.startY,
                        animation: `floatMedical ${item.duration}s ease-in-out infinite`,
                        animationDelay: `${item.delay}s`,
                        opacity: 0.08,
                    }}
                >
                    <item.Icon className="w-16 h-16 md:w-24 md:h-24 text-primary-blue" />
                </div>
            ))}

            <style jsx>{`
        @keyframes floatMedical {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
          }
          25% {
            transform: translate(20px, -30px) rotate(5deg);
          }
          50% {
            transform: translate(-20px, -50px) rotate(-5deg);
          }
          75% {
            transform: translate(15px, -30px) rotate(3deg);
          }
        }
      `}</style>
        </div>
    );
};

export default FloatingMedicalElements;
