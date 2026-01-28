/**
 * AnimatedBackground Component
 * Provides consistent animated background blobs across all pages
 */
import React from 'react';

const AnimatedBackground = () => {
    return (
        <>
            {/* Main animated blobs - more visible than before */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-primary-blue/20 rounded-full filter blur-3xl animate-float"
                style={{ zIndex: 0 }} />
            <div className="absolute top-1/4 right-0 w-80 h-80 bg-accent-teal/15 rounded-full filter blur-3xl animate-float"
                style={{ animationDelay: '0.5s', zIndex: 0 }} />
            <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-secondary-green/20 rounded-full filter blur-3xl animate-float"
                style={{ animationDelay: '1s', zIndex: 0 }} />
            <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent-purple/15 rounded-full filter blur-3xl animate-float"
                style={{ animationDelay: '1.5s', zIndex: 0 }} />

            {/* Smaller accent blobs for depth */}
            <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-accent-indigo/10 rounded-full filter blur-2xl animate-float"
                style={{ animationDelay: '2s', zIndex: 0 }} />
        </>
    );
};

export default AnimatedBackground;
